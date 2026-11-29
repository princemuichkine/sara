import { createHmac, timingSafeEqual } from "node:crypto";
import { voice } from "./agent.mjs";
import { createKapsoClient } from "./kapso.mjs";
import { answerTurn, cleanMessages } from "./reply.mjs";

/**
 * Kapso WhatsApp webhook.
 * The reply is answerTurn(), the same pack-then-phrase path as POST /api/chat.
 * This process does not call that route: Kapso would share one IP and trip the web limit.
 * History is the last 12 messages for the sender's number. Kapso's message list is the
 * durable copy. This process also keeps that window briefly so the next turn on the
 * same instance sees a reply Kapso has not listed yet.
 *
 * Language: Arabic script defaults to Hassaniya. "ar", "arabic", "عربي", or "العربية"
 * alone switches to Modern Standard Arabic, and later Arabic on that number stays there.
 * Distinctive French or English words select those languages. A short follow-up with no
 * signal keeps the language already used. Ambiguous Latin with no history defaults to French.
 */

const LANGS = new Set(["hassaniya", "ar", "fr", "en"]);
const CLAIM_TTL_MS = 10 * 60 * 1000;
const THREAD_TTL_MS = 30 * 60 * 1000;
const WINDOW_MS = 60_000;
const LIMIT = 20;
export const WHATSAPP_TEXT_LIMIT = 4096;

const FR = new Set([
  "bonjour",
  "bonsoir",
  "salut",
  "merci",
  "grossesse",
  "fievre",
  "fièvre",
  "bebe",
  "bébé",
  "enfant",
  "maman",
  "vaccin",
  "allaitement",
  "pourquoi",
  "fille",
  "garcon",
  "garçon",
]);

const EN = new Set([
  "hello",
  "hey",
  "hi",
  "please",
  "baby",
  "pregnancy",
  "fever",
  "feed",
  "feeding",
  "vaccine",
  "child",
  "mother",
  "where",
  "what",
  "why",
  "how",
  "thanks",
  "milk",
]);

const FALLBACK = {
  hassaniya: "نقرا غير الكتابة. اكتبي سؤالك.",
  ar: "أقرأ النص فقط. اكتبي سؤالك.",
  fr: "Je ne lis qu'un message écrit. Écrivez votre question.",
  en: "I can only read a written message. Write your question.",
};

const SLOW = {
  hassaniya: "ابعثي سؤالك مرة ثانية بعد دقيقة.",
  ar: "أرسلي سؤالك مرة أخرى بعد دقيقة.",
  fr: "Envoyez votre question encore une fois dans une minute.",
  en: "Send your question again in a minute.",
};

const NOTICES = new Set([...Object.values(FALLBACK), ...Object.values(SLOW)]);

export function signKapsoBody(rawBody, secret) {
  return createHmac("sha256", secret).update(rawBody).digest("hex");
}

export function verifyKapsoSignature(rawBody, signature, secret) {
  if (typeof signature !== "string" || typeof secret !== "string" || !secret) return false;
  const expected = signKapsoBody(rawBody, secret);
  const provided = signature.trim();
  const left = Buffer.from(expected, "utf8");
  const right = Buffer.from(provided, "utf8");
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export function phoneDigits(value) {
  if (typeof value !== "string") return "";
  if (/[A-Za-z]/.test(value)) return "";
  const number = value.replace(/\D/g, "");
  if (number.length < 8 || number.length > 15) return "";
  return number;
}

export function languageChoice(text) {
  const lower = String(text ?? "").trim().toLowerCase();
  if (/^(en|english)$/.test(lower)) return "en";
  if (/^(fr|french|francais|français)$/.test(lower)) return "fr";
  if (/^(ar|arabic|العربية|عربي)$/.test(lower)) return "ar";
  if (/^(hassaniya|حسانية|حسانيه)$/.test(lower)) return "hassaniya";
  return null;
}

export function detectLang(text, previous) {
  const choice = languageChoice(text);
  if (choice) return choice;
  const trimmed = String(text ?? "").trim();
  const hasArabic = /[\u0600-\u06FF]/.test(trimmed);
  const hasLatin = /[A-Za-z]/.test(trimmed);
  const words = trimmed.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  let french = 0;
  let english = 0;
  for (const word of words) {
    if (FR.has(word)) french += 1;
    if (EN.has(word)) english += 1;
  }
  if (french > english) return "fr";
  if (english > french) return "en";
  if (hasArabic && !hasLatin) {
    if (words.length <= 2 && (previous === "ar" || previous === "hassaniya")) return previous;
    return previous === "ar" ? "ar" : "hassaniya";
  }
  if (words.length <= 2 && previous && LANGS.has(previous)) return previous;
  if (/[éèêëàâùûüôîïç]/i.test(trimmed)) return "fr";
  if (hasLatin) return LANGS.has(previous) ? previous : "fr";
  return LANGS.has(previous) ? previous : "hassaniya";
}

export function markdownToWhatsApp(input) {
  let text = String(input ?? "").replace(/\r\n/g, "\n").trim();
  if (!text) return "";
  const saved = [];
  const keep = (value) => {
    const token = `\u0000S${saved.length}\u0000`;
    saved.push(value);
    return token;
  };
  text = text.replace(/```([\s\S]*?)```/g, (_, code) => keep("```" + String(code).trim() + "```"));
  text = text.replace(/`([^`\n]+)`/g, (_, code) => keep("```" + code + "```"));
  text = text.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g, "$1 ($2)");
  const bolds = [];
  const holdBold = (value) => {
    const token = `\u0001B${bolds.length}\u0001`;
    bolds.push(value);
    return token;
  };
  text = text.replace(/^#{1,6}\s+(.+)$/gm, (_, title) => holdBold(String(title).trim()));
  text = text.replace(/\*\*([^*\n]+)\*\*/g, (_, value) => holdBold(value));
  text = text.replace(/__([^_\n]+)__/g, (_, value) => holdBold(value));
  text = text.replace(/~~([^~\n]+)~~/g, "~$1~");
  text = text.replace(/^>\s?/gm, "");
  text = text.replace(/(^|[^\w*])\*([^*\n]+)\*(?!\*)/g, "$1_$2_");
  text = text.replace(/\u0001B(\d+)\u0001/g, (_, index) => `*${bolds[Number(index)]}*`);
  text = text.replace(/\u0000S(\d+)\u0000/g, (_, index) => saved[Number(index)]);
  return text.trim();
}

export function splitWhatsAppText(text, limit = WHATSAPP_TEXT_LIMIT) {
  const clean = String(text ?? "").trim();
  if (!clean) return [];
  if (limit < 1 || clean.length <= limit) return [clean];
  const parts = [];
  let rest = clean;
  while (rest.length > limit) {
    let cut = rest.lastIndexOf("\n\n", limit);
    if (cut < limit * 0.5) cut = rest.lastIndexOf("\n", limit);
    if (cut < limit * 0.5) cut = rest.lastIndexOf(" ", limit);
    if (cut < limit * 0.5) cut = limit;
    if (cut > 0 && cut < rest.length) {
      const code = rest.charCodeAt(cut - 1);
      if (code >= 0xd800 && code <= 0xdbff) cut -= 1;
    }
    if (cut <= 0) cut = Math.min(limit, rest.length);
    const part = rest.slice(0, cut).trim();
    if (part) parts.push(part);
    const next = rest.slice(cut).trim();
    if (!next || next === rest) break;
    rest = next;
  }
  if (rest) parts.push(rest);
  return parts;
}

export function senderIdentity(event) {
  const message = event?.message ?? {};
  const conversation = event?.conversation ?? {};
  const phone =
    phoneDigits(typeof conversation.phone_number === "string" ? conversation.phone_number : "") ||
    phoneDigits(typeof message.from === "string" ? message.from : "") ||
    phoneDigits(typeof message.kapso?.phone_number === "string" ? message.kapso.phone_number : "");
  const bsuid = firstString(conversation.business_scoped_user_id, message.from_user_id);
  const conversationId = typeof conversation.id === "string" ? conversation.id : "";
  const key = phone ? `phone:${phone}` : bsuid ? `bsuid:${bsuid}` : "";
  return { key, phone: phone || null, bsuid: bsuid || null, conversationId };
}

export function inboundKind(message) {
  if (!message || typeof message !== "object") return { kind: "ignore" };
  if (message.kapso?.direction === "outbound") return { kind: "ignore" };
  if (message.kapso?.passive === true) return { kind: "ignore" };
  if (message.type === "reaction") return { kind: "ignore" };
  if (message.type === "text") {
    const body = message.text?.body ?? message.kapso?.content ?? "";
    const text = typeof body === "string" ? body.trim() : "";
    if (!text) return { kind: "ignore" };
    return { kind: "text", text: text.slice(0, 2000) };
  }
  return { kind: "fallback" };
}

export function kapsoPayloads(body, request) {
  const header = request?.headers?.get?.("x-webhook-batch");
  const batch = header === "true" || body?.batch === true;
  if (batch) return Array.isArray(body?.data) ? body.data : [];
  if (body?.message) return [body];
  return [];
}

export function alreadyReplied(rows, messageId) {
  if (!messageId || !Array.isArray(rows)) return false;
  return rows.some((row) => {
    if (row?.kapso?.direction !== "outbound") return false;
    const contextId = row?.context?.message_id || row?.context?.id;
    if (contextId === messageId) return true;
    if (row?.biz_opaque_callback_data === messageId) return true;
    if (row?.kapso?.biz_opaque_callback_data === messageId) return true;
    return false;
  });
}

export function messagesFromRows(rows, skipId) {
  if (!Array.isArray(rows)) return [];
  const messages = [];
  for (const row of [...rows].reverse()) {
    if (!row || row.id === skipId) continue;
    const text = textBody(row);
    if (!text || NOTICES.has(text)) continue;
    const direction = row.kapso?.direction;
    if (direction === "inbound") messages.push({ role: "user", content: text.slice(0, 2000) });
    else if (direction === "outbound") messages.push({ role: "assistant", content: text.slice(0, 2000) });
  }
  return messages.slice(-24);
}

export function createThreadStore(options = {}) {
  const now = options.now ?? Date.now;
  const claimTtlMs = options.claimTtlMs ?? CLAIM_TTL_MS;
  const threadTtlMs = options.threadTtlMs ?? THREAD_TTL_MS;
  const limit = options.limit ?? LIMIT;
  const claims = new Map();
  const threads = new Map();
  const hits = new Map();

  function prune(map, ttl, max) {
    const time = now();
    for (const [key, row] of map) {
      if (time - row.at > ttl) map.delete(key);
    }
    while (map.size > max) {
      const oldest = map.keys().next().value;
      map.delete(oldest);
    }
  }

  return {
    claim(id) {
      prune(claims, claimTtlMs, 2000);
      const time = now();
      const row = claims.get(id);
      if (row && time - row.at <= claimTtlMs) return row.state;
      claims.set(id, { state: "inflight", at: time });
      return "new";
    },
    finish(id) {
      claims.set(id, { state: "done", at: now() });
    },
    release(id) {
      const row = claims.get(id);
      if (row?.state === "inflight") claims.delete(id);
    },
    read(key) {
      prune(threads, threadTtlMs, 500);
      const row = threads.get(key);
      if (!row || now() - row.at > threadTtlMs) return null;
      return {
        lang: row.lang,
        messages: row.messages.map((message) => ({ role: message.role, content: message.content })),
      };
    },
    write(key, thread) {
      threads.delete(key);
      threads.set(key, {
        lang: thread.lang,
        messages: thread.messages.map((message) => ({ role: message.role, content: message.content })),
        at: now(),
      });
      prune(threads, threadTtlMs, 500);
    },
    allow(key) {
      const time = now();
      if (hits.size > 500) {
        for (const [hitKey, hit] of hits) {
          if (time - hit.since > WINDOW_MS) hits.delete(hitKey);
        }
      }
      const row = hits.get(key);
      if (!row || time - row.since > WINDOW_MS) {
        hits.set(key, { count: 1, since: time });
        return "ok";
      }
      row.count += 1;
      if (row.count <= limit) return "ok";
      if (row.count === limit + 1) return "slow";
      return "drop";
    },
  };
}

const defaultStore = createThreadStore();

function firstString(...values) {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return "";
}

function textBody(row) {
  if (row.type !== "text") return "";
  const body = row.text?.body ?? row.kapso?.content ?? "";
  return typeof body === "string" ? body.trim() : "";
}

function eventPhoneNumberId(event) {
  const value = event?.phone_number_id || event?.conversation?.phone_number_id || event?.message?.kapso?.phone_number_id;
  return value == null ? "" : String(value);
}

function acceptsEvent(request, body) {
  const header = request.headers.get("x-webhook-event");
  const named = header || (typeof body?.type === "string" && body.type.startsWith("whatsapp.") ? body.type : "");
  if (!named) return true;
  return named === "whatsapp.message.received";
}

function chooseHistory(cached, remote) {
  if (!cached?.length) return remote ?? [];
  if (!remote?.length) return cached;
  if (remote.length >= cached.length) return remote;
  return cached;
}

async function deliver(kapso, identity, messageId, text) {
  const parts = splitWhatsAppText(markdownToWhatsApp(text));
  let sent = 0;
  try {
    for (let index = 0; index < parts.length; index += 1) {
      await kapso.sendText({
        to: identity.phone,
        recipient: identity.phone ? undefined : identity.bsuid,
        body: parts[index],
        contextMessageId: index === 0 ? messageId : undefined,
      });
      sent += 1;
    }
  } catch (error) {
    if (sent > 0) {
      console.error("whatsapp partial send", messageId);
      return;
    }
    throw error;
  }
}

async function handleEvent(event, ctx) {
  const message = event?.message ?? {};
  const incomingId = eventPhoneNumberId(event);
  if (incomingId && incomingId !== ctx.phoneNumberId) return;
  const kind = inboundKind(message);
  if (kind.kind === "ignore") return;
  const identity = senderIdentity(event);
  if (!identity.key || (!identity.phone && !identity.bsuid)) return;

  let rows = [];
  try {
    rows = await ctx.kapso.listRecent(identity);
  } catch {
    console.error("kapso history unavailable", message.id);
  }
  if (alreadyReplied(rows, message.id)) return;

  const cached = ctx.store.read(identity.key);
  const remote = messagesFromRows(rows, message.id);
  const priorFull = chooseHistory(cached?.messages, remote);
  const prior = priorFull.slice(-11);
  const langHint = priorFull === cached?.messages ? cached?.lang ?? inferLang(prior) : inferLang(prior);
  const gate = ctx.store.allow(identity.key);
  const lang = kind.kind === "text" ? languageChoice(kind.text) || detectLang(kind.text, langHint) : langHint || "hassaniya";
  if (gate === "drop") return;
  if (gate === "slow") {
    await deliver(ctx.kapso, identity, message.id, SLOW[lang] ?? SLOW.hassaniya);
    return;
  }
  if (kind.kind === "fallback") {
    await deliver(ctx.kapso, identity, message.id, FALLBACK[lang] ?? FALLBACK.hassaniya);
    return;
  }

  const choice = languageChoice(kind.text);
  if (choice) {
    const reply = voice[choice].greet;
    await deliver(ctx.kapso, identity, message.id, reply);
    ctx.store.write(identity.key, {
      lang: choice,
      messages: [...prior, { role: "user", content: kind.text }, { role: "assistant", content: reply }].slice(-12),
    });
    return;
  }

  const history = cleanMessages([...prior, { role: "user", content: kind.text }]);
  if (!history) return;
  const reply = await ctx.answerTurn(lang, history);
  const text = typeof reply?.text === "string" ? reply.text.trim() : "";
  if (!text) return;
  await deliver(ctx.kapso, identity, message.id, text);
  ctx.store.write(identity.key, {
    lang,
    messages: [...history, { role: "assistant", content: text.slice(0, 2000) }].slice(-12),
  });
}

function inferLang(messages) {
  let lang = null;
  for (const message of messages ?? []) {
    if (message.role !== "user") continue;
    lang = detectLang(message.content, lang);
  }
  return lang;
}

async function processInbound(events, ctx) {
  for (const event of events) {
    const id = event?.message?.id;
    try {
      await handleEvent(event, ctx);
      if (id) ctx.store.finish(id);
    } catch (error) {
      if (id) ctx.store.release(id);
      const detail = error instanceof Error && /^kapso /.test(error.message) ? error.message : "error";
      console.error("whatsapp reply failed", id, detail);
    }
  }
}

export async function handleKapsoWebhook(request, options = {}) {
  const env = options.env ?? process.env;
  const secret = env.KAPSO_WEBHOOK_SECRET?.trim() || "";
  const apiKey = env.KAPSO_API_KEY?.trim() || "";
  const phoneNumberId = env.KAPSO_PHONE_NUMBER_ID?.trim() || "";
  const raw = Buffer.from(await request.arrayBuffer());
  const signature = request.headers.get("x-webhook-signature");
  if (!verifyKapsoSignature(raw, signature, secret)) {
    return new Response("Invalid signature", { status: 401 });
  }
  if (!apiKey || !phoneNumberId) {
    return new Response("Kapso is not configured", { status: 500 });
  }
  let body;
  try {
    body = JSON.parse(raw.toString("utf8"));
  } catch {
    return new Response("Bad payload", { status: 400 });
  }
  if (!acceptsEvent(request, body)) {
    return new Response("OK", { status: 200 });
  }
  const store = options.store ?? defaultStore;
  const accepted = [];
  for (const event of kapsoPayloads(body, request)) {
    const id = event?.message?.id;
    if (typeof id !== "string" || !id) continue;
    if (store.claim(id) !== "new") continue;
    accepted.push(event);
  }
  if (accepted.length) {
    const defer = options.defer ?? ((work) => work());
    const ctx = {
      store,
      phoneNumberId,
      kapso: options.kapso ?? createKapsoClient({ apiKey, phoneNumberId, fetchImpl: options.fetchImpl }),
      answerTurn: options.answerTurn ?? answerTurn,
    };
    try {
      defer(() => processInbound(accepted, ctx));
    } catch (error) {
      for (const event of accepted) store.release(event.message.id);
      throw error;
    }
  }
  return new Response("OK", { status: 200 });
}
