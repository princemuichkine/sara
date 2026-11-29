import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import { createKapsoClient } from "../lib/kapso.mjs";
import { entries } from "../lib/knowledge.mjs";
import { systemPrompt } from "../lib/prompt.mjs";
import { reviewedExcerpts } from "../lib/fetch-sources.mjs";
import { answerTurn, cleanMessages } from "../lib/reply.mjs";
import {
  alreadyReplied,
  createThreadStore,
  detectLang,
  handleKapsoWebhook,
  markdownToWhatsApp,
  phoneDigits,
  signKapsoBody,
  splitWhatsAppText,
  verifyKapsoSignature,
} from "../lib/whatsapp.mjs";

const SECRET = "test-secret";
const ENV = {
  KAPSO_API_KEY: "key",
  KAPSO_WEBHOOK_SECRET: SECRET,
  KAPSO_PHONE_NUMBER_ID: "647015955153740",
};

function sample(text = "Hello", id = "wamid.123") {
  return {
    message: {
      id,
      timestamp: "1730092800",
      type: "text",
      from: "22247477447",
      text: { body: text },
      kapso: {
        direction: "inbound",
        status: "received",
        processing_status: "pending",
        origin: "cloud_api",
        has_media: false,
        content: text,
      },
    },
    conversation: {
      id: "c63ced48-1283-4d55-8c8d-930f525aa0e5",
      phone_number: "+222 47 47 74 47",
      phone_number_id: "647015955153740",
      status: "active",
    },
    is_new_conversation: false,
    phone_number_id: "647015955153740",
  };
}

function signedRequest(payload, secret = SECRET, headers = {}) {
  const raw = JSON.stringify(payload);
  return new Request("https://sara.mr/api/whatsapp", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-webhook-event": "whatsapp.message.received",
      "x-webhook-signature": signKapsoBody(raw, secret),
      "x-webhook-payload-version": "v2",
      ...headers,
    },
    body: raw,
  });
}

async function deliver(payload, options = {}) {
  const sent = [];
  const answers = [];
  const jobs = [];
  const env = options.env ?? ENV;
  const response = await handleKapsoWebhook(signedRequest(payload, env.KAPSO_WEBHOOK_SECRET, options.headers), {
    env,
    store: options.store ?? createThreadStore(),
    defer(work) {
      jobs.push(work);
    },
    kapso: {
      listRecent: options.listRecent ?? (async () => []),
      async sendText(input) {
        sent.push(input);
      },
    },
    ...(options.real
      ? {}
      : {
          answerTurn:
            options.answerTurn ??
            (async (lang, messages) => {
              answers.push({ lang, messages });
              return {
                text: `echo:${messages.at(-1).content}`,
                urgent: false,
                source: "",
                subsidized: false,
                engine: "pack",
              };
            }),
        }),
  });
  for (const job of jobs) await job();
  return { response, sent, answers, jobs };
}

describe("whatsapp", { concurrency: false }, () => {
  test("the signature matches Kapso's hex HMAC of the raw body", () => {
    const raw = Buffer.from('{"message":{"id":"wamid.123"}}');
    const signature = signKapsoBody(raw, SECRET);
    const flipped = (signature[0] === "0" ? "1" : "0") + signature.slice(1);
    assert.equal(verifyKapsoSignature(raw, signature, SECRET), true);
    assert.equal(verifyKapsoSignature(raw, "sha256=" + signature, SECRET), false);
    assert.equal(verifyKapsoSignature(raw, signature.slice(0, 8), SECRET), false);
    assert.equal(verifyKapsoSignature(raw, flipped, SECRET), false);
    assert.equal(verifyKapsoSignature(raw, "", SECRET), false);
    assert.equal(verifyKapsoSignature(Buffer.from(raw.toString() + " "), signature, SECRET), false);
  });

  test("a bad signature is rejected before any reply", async () => {
    const store = createThreadStore();
    const { response, sent } = await deliver(sample(), {
      store,
      headers: { "x-webhook-signature": "deadbeef" },
    });
    assert.equal(response.status, 401);
    assert.equal(sent.length, 0);
    assert.equal(store.claim("wamid.123"), "new");
  });

  test("missing Kapso credentials fail closed after a valid signature", async () => {
    const { response, sent } = await deliver(sample(), {
      env: { KAPSO_WEBHOOK_SECRET: SECRET, KAPSO_API_KEY: "", KAPSO_PHONE_NUMBER_ID: "" },
    });
    assert.equal(response.status, 500);
    assert.equal(sent.length, 0);
  });

  test("other Kapso events are acknowledged and ignored", async () => {
    const { response, sent, jobs } = await deliver(sample("hello", "wamid.sent"), {
      headers: { "x-webhook-event": "whatsapp.message.sent" },
    });
    assert.equal(response.status, 200);
    assert.equal(jobs.length, 0);
    assert.equal(sent.length, 0);
  });

  test("a text message is answered once and quotes the Kapso message id", async () => {
    const store = createThreadStore();
    const first = await deliver(sample("the baby is hot", "wamid.1"), { store });
    const second = await deliver(sample("the baby is hot", "wamid.1"), { store });
    assert.equal(first.response.status, 200);
    assert.equal(first.sent.length, 1);
    assert.equal(first.sent[0].to, "22247477447");
    assert.equal(first.sent[0].contextMessageId, "wamid.1");
    assert.equal(first.sent[0].body, "echo:the baby is hot");
    assert.equal(first.answers[0].lang, "en");
    assert.equal(second.jobs.length, 0);
    assert.equal(second.sent.length, 0);
  });

  test("the same number keeps the last messages and a second number does not", async () => {
    const store = createThreadStore();
    await deliver(sample("the baby is hot", "wamid.1"), { store });
    const follow = await deliver(sample("yes", "wamid.2"), { store });
    assert.equal(follow.answers[0].lang, "en");
    assert.deepEqual(
      follow.answers[0].messages.map((message) => message.role),
      ["user", "assistant", "user"],
    );
    assert.equal(follow.answers[0].messages[0].content, "the baby is hot");
    assert.equal(follow.answers[0].messages[2].content, "yes");

    const other = sample("bonjour", "wamid.3");
    other.message.from = "22236112233";
    other.conversation.phone_number = "22236112233";
    const separate = await deliver(other, { store });
    assert.equal(separate.answers[0].lang, "fr");
    assert.equal(separate.answers[0].messages.length, 1);
  });

  test("a cold instance rebuilds history from Kapso, newest first", async () => {
    const { answers } = await deliver(sample("and now", "wamid.new"), {
      listRecent: async () => [
        {
          id: "wamid.a2",
          type: "text",
          text: { body: "pack answer" },
          kapso: { direction: "outbound" },
        },
        {
          id: "wamid.a1",
          type: "text",
          text: { body: "first question" },
          kapso: { direction: "inbound" },
        },
      ],
    });
    assert.deepEqual(
      answers[0].messages.map((message) => message.content),
      ["first question", "pack answer", "and now"],
    );
  });

  test("an outbound quote of the same message id does not send again", async () => {
    const { sent, answers } = await deliver(sample("hello", "wamid.1"), {
      listRecent: async () => [
        {
          id: "wamid.out",
          type: "text",
          text: { body: "done" },
          context: { id: "wamid.1" },
          kapso: { direction: "outbound" },
        },
      ],
    });
    assert.equal(sent.length, 0);
    assert.equal(answers.length, 0);
    assert.equal(alreadyReplied([{ kapso: { direction: "inbound" }, context: { id: "wamid.1" } }], "wamid.1"), false);
  });

  test("Kapso history longer than the memory cache wins", async () => {
    const store = createThreadStore();
    await deliver(sample("hello", "wamid.1"), { store });
    const { answers } = await deliver(sample("next", "wamid.2"), {
      store,
      listRecent: async () => [
        { id: "wamid.k4", type: "text", text: { body: "fourth" }, kapso: { direction: "outbound" } },
        { id: "wamid.k3", type: "text", text: { body: "third" }, kapso: { direction: "inbound" } },
        { id: "wamid.k2", type: "text", text: { body: "echo:hello" }, kapso: { direction: "outbound" } },
        { id: "wamid.k1", type: "text", text: { body: "hello" }, kapso: { direction: "inbound" } },
      ],
    });
    assert.ok(answers[0].messages.some((message) => message.content === "third"));
  });

  test("a batch is answered in order for one thread", async () => {
    const body = {
      type: "whatsapp.message.received",
      batch: true,
      data: [sample("hello", "wamid.b1"), sample("where", "wamid.b2")],
      batch_info: { size: 2, conversation_id: "c63ced48-1283-4d55-8c8d-930f525aa0e5" },
    };
    const { sent, answers } = await deliver(body);
    assert.equal(sent.length, 2);
    assert.equal(answers[1].messages[0].content, "hello");
    assert.equal(answers[1].messages.at(-1).content, "where");
  });

  test("images get a written-message fallback and reactions get silence", async () => {
    const image = sample("", "wamid.img");
    image.message.type = "image";
    delete image.message.text;
    image.message.kapso.content = "Photo description";
    const photo = await deliver(image);
    assert.equal(photo.answers.length, 0);
    assert.match(photo.sent[0].body, /نقرا/);

    const reaction = sample("", "wamid.react");
    reaction.message.type = "reaction";
    reaction.message.reaction = { message_id: "wamid.1", emoji: "👍" };
    delete reaction.message.text;
    const react = await deliver(reaction);
    assert.equal(react.sent.length, 0);

    const passive = sample("hello", "wamid.passive");
    passive.message.kapso.passive = true;
    const ignored = await deliver(passive);
    assert.equal(ignored.sent.length, 0);
  });

  test("a different phone number id is not answered", async () => {
    const payload = sample("hello", "wamid.other");
    payload.phone_number_id = "999";
    payload.conversation.phone_number_id = "999";
    const { sent } = await deliver(payload);
    assert.equal(sent.length, 0);
  });

  test("each number has its own limit and the model is not called past it", async () => {
    const store = createThreadStore({ limit: 2 });
    const first = await deliver(sample("hello", "wamid.r1"), { store });
    const second = await deliver(sample("hello", "wamid.r2"), { store });
    const third = await deliver(sample("hello", "wamid.r3"), { store });
    const fourth = await deliver(sample("hello", "wamid.r4"), { store });
    assert.equal(first.answers.length, 1);
    assert.equal(second.answers.length, 1);
    assert.equal(third.answers.length, 0);
    assert.match(third.sent[0].body, /minute/);
    assert.equal(fourth.sent.length, 0);
  });

  test("a BSUID with no phone is the recipient", async () => {
    const payload = sample("hello", "wamid.bsuid");
    delete payload.message.from;
    payload.conversation.phone_number = "";
    payload.conversation.business_scoped_user_id = "US.13491208655302741918";
    const { sent } = await deliver(payload);
    assert.equal(sent[0].to, null);
    assert.equal(sent[0].recipient, "US.13491208655302741918");
    assert.equal(phoneDigits("US.13491208655302741918"), "");
    assert.equal(phoneDigits("+222 47 47 74 47"), "22247477447");
  });

  test("long replies are split under the WhatsApp limit and markdown is flattened", async () => {
    const { sent } = await deliver(sample("hello", "wamid.long"), {
      answerTurn: async () => ({
        text: `**Go**\n\n${"word ".repeat(2000)}`,
        urgent: false,
        source: "",
        subsidized: false,
        engine: "pack",
      }),
    });
    assert.ok(sent.length > 1);
    assert.ok(sent.every((message) => message.body.length <= 4096));
    assert.equal(sent[0].contextMessageId, "wamid.long");
    assert.equal(sent[1].contextMessageId, undefined);
    assert.match(sent[0].body, /^\*Go\*/);
    assert.equal(markdownToWhatsApp("**bold** and *em*"), "*bold* and _em_");
    assert.equal(markdownToWhatsApp("# Title"), "*Title*");
    assert.equal(markdownToWhatsApp("[pack](https://example.com/a)"), "pack (https://example.com/a)");
    assert.equal(markdownToWhatsApp("~~no~~"), "~no~");
    assert.equal(markdownToWhatsApp("`code`"), "```code```");
    assert.deepEqual(splitWhatsAppText("hello world", 8), ["hello", "world"]);
    const exact = "a".repeat(4096);
    assert.deepEqual(splitWhatsAppText(exact), [exact]);
  });

  test("language follows the message, then the thread", () => {
    assert.equal(detectLang("bonjour"), "fr");
    assert.equal(detectLang("the baby is hot"), "en");
    assert.equal(detectLang("الطفل سخون"), "hassaniya");
    assert.equal(detectLang("yes", "en"), "en");
    assert.equal(detectLang("نعم", "ar"), "ar");
    assert.equal(detectLang("نعم", "hassaniya"), "hassaniya");
    assert.equal(detectLang("english"), "en");
    assert.equal(detectLang("عربي"), "ar");
  });

  test("an explicit language name sets the thread language", async () => {
    const store = createThreadStore();
    const { sent, answers } = await deliver(sample("english", "wamid.lang"), { store });
    assert.equal(answers.length, 0);
    assert.match(sent[0].body, /I'm Sara/);
    const follow = await deliver(sample("yes", "wamid.lang2"), { store });
    assert.equal(follow.answers[0].lang, "en");
  });

  test("the webhook uses the shared prompt and does not call the chat route", async () => {
    const savedKey = process.env.OPENAI_API_KEY;
    const savedModel = process.env.HAPPY_MODEL;
    process.env.OPENAI_API_KEY = "sk-test";
    process.env.HAPPY_MODEL = "gpt-6-luna";
    const original = globalThis.fetch;
    let chatBody;
    globalThis.fetch = async (url, init) => {
      if (String(url).includes("api.openai.com")) {
        chatBody = JSON.parse(init.body);
        return Response.json({ choices: [{ message: { content: "Bonjour." } }] });
      }
      throw new Error(`unexpected fetch ${url}`);
    };
    try {
      const { sent } = await deliver(sample("bonjour", "wamid.prompt"), { real: true });
      const notes = await reviewedExcerpts();
      assert.equal(chatBody.model, "gpt-6-luna");
      assert.equal(chatBody.store, false);
      assert.equal(chatBody.reasoning_effort, "none");
      assert.equal(chatBody.messages[0].role, "system");
      assert.equal(chatBody.messages[0].content, systemPrompt("fr", entries, notes));
      assert.deepEqual(chatBody.messages.slice(1), [{ role: "user", content: "bonjour" }]);
      assert.equal(sent[0].body, "Bonjour.");
    } finally {
      globalThis.fetch = original;
      if (savedKey === undefined) delete process.env.OPENAI_API_KEY;
      else process.env.OPENAI_API_KEY = savedKey;
      if (savedModel === undefined) delete process.env.HAPPY_MODEL;
      else process.env.HAPPY_MODEL = savedModel;
    }

    const chat = readFileSync(new URL("../app/api/chat/route.ts", import.meta.url), "utf8");
    const hook = readFileSync(new URL("../app/api/whatsapp/route.ts", import.meta.url), "utf8");
    const source = readFileSync(new URL("../lib/whatsapp.mjs", import.meta.url), "utf8");
    assert.match(chat, /answerTurn/);
    assert.doesNotMatch(chat, /api\.openai\.com/);
    assert.match(hook, /after\(/);
    assert.match(source, /answerTurn/);
    assert.doesNotMatch(hook, /["'`]\/api\/chat/);
    assert.doesNotMatch(source, /["'`]\/api\/chat/);
    assert.doesNotMatch(source, /allowed\(/);
  });

  test("without an OpenAI key the webhook stays on the pack", async () => {
    const savedKey = process.env.OPENAI_API_KEY;
    delete process.env.OPENAI_API_KEY;
    try {
      const direct = await answerTurn("fr", [{ role: "user", content: "bonjour" }]);
      assert.equal(direct.engine, "pack");
      const { sent } = await deliver(sample("bonjour", "wamid.pack"), { real: true });
      assert.match(sent[0].body, /Sara/);
      assert.equal(sent[0].body, direct.text);
    } finally {
      if (savedKey === undefined) delete process.env.OPENAI_API_KEY;
      else process.env.OPENAI_API_KEY = savedKey;
    }
  });

  test("cleanMessages keeps the web chat limits", () => {
    assert.equal(cleanMessages([{ role: "user", content: "x".repeat(2001) }]), null);
    assert.equal(cleanMessages([{ role: "assistant", content: "hi" }]), null);
    const messages = [];
    for (let index = 0; index < 20; index += 1) {
      messages.push({ role: index % 2 === 0 ? "user" : "assistant", content: `m${index}` });
    }
    messages.push({ role: "user", content: "last" });
    const cleaned = cleanMessages(messages);
    assert.equal(cleaned.length, 12);
    assert.equal(cleaned.at(-1).content, "last");
    assert.equal(cleaned.at(-1).role, "user");
  });

  test("the Kapso client uses the documented send and list endpoints", async () => {
    const calls = [];
    const client = createKapsoClient({
      apiKey: "key",
      phoneNumberId: "647015955153740",
      fetchImpl: async (url, init) => {
        calls.push({ url: String(url), init });
        if (init?.method === "POST") return new Response("{}", { status: 200 });
        return Response.json({ data: [] });
      },
    });
    await client.listRecent({
      conversationId: "c63ced48-1283-4d55-8c8d-930f525aa0e5",
      phone: "22247477447",
      bsuid: null,
    });
    assert.match(calls[0].url, /^https:\/\/api\.kapso\.ai\/platform\/v1\/whatsapp\/messages\?/);
    assert.match(calls[0].url, /phone_number_id=647015955153740/);
    assert.match(calls[0].url, /conversation_id=c63ced48-1283-4d55-8c8d-930f525aa0e5/);
    assert.equal(calls[0].init.headers["X-API-Key"], "key");

    await client.sendText({ to: "22247477447", body: "Hello", contextMessageId: "wamid.123" });
    assert.equal(calls[1].url, "https://api.kapso.ai/meta/whatsapp/v24.0/647015955153740/messages");
    const body = JSON.parse(calls[1].init.body);
    assert.equal(body.messaging_product, "whatsapp");
    assert.equal(body.to, "22247477447");
    assert.equal(body.type, "text");
    assert.equal(body.text.body, "Hello");
    assert.equal(body.text.preview_url, false);
    assert.equal(body.context.message_id, "wamid.123");
    assert.equal(calls[1].init.headers["X-API-Key"], "key");

    const failing = createKapsoClient({
      apiKey: "key",
      phoneNumberId: "647015955153740",
      fetchImpl: async () => new Response("phone 22247477447", { status: 401 }),
    });
    await assert.rejects(
      () => failing.sendText({ to: "22247477447", body: "Hello" }),
      (error) => error.message === "kapso send 401",
    );
  });

  test("the sample script signs a payload without printing the secret", () => {
    const result = spawnSync(process.execPath, ["scripts/kapso-webhook.mjs"], {
      cwd: fileURLToPath(new URL("..", import.meta.url)),
      env: { ...process.env, KAPSO_WEBHOOK_SECRET: SECRET },
      encoding: "utf8",
    });
    assert.equal(result.status, 0, result.stderr);
    const printed = JSON.parse(result.stdout);
    assert.equal(printed.headers["X-Webhook-Event"], "whatsapp.message.received");
    assert.equal(printed.signature, signKapsoBody(printed.raw, SECRET));
    assert.equal(result.stdout.includes(SECRET), false);
  });
});
