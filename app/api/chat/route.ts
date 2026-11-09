import { reviewedExcerpts } from "@/lib/fetch-sources.mjs";
import { allowed, clientIp, isLang, type Lang } from "@/lib/guard";
import { entries } from "@/lib/knowledge.mjs";
import { systemPrompt } from "@/lib/prompt.mjs";
import { packTurn } from "@/lib/turn.mjs";

export const runtime = "nodejs";

type Incoming = { role?: unknown; content?: unknown };

function cleanMessages(value: unknown) {
  if (!Array.isArray(value)) return null;
  const messages: Array<{ role: "user" | "assistant"; content: string }> = [];
  for (const item of value.slice(-12)) {
    const row = item as Incoming;
    const role = row.role === "assistant" ? "assistant" : row.role === "user" ? "user" : null;
    const content = typeof row.content === "string" ? row.content.trim() : "";
    if (!role || !content || content.length > 2000) return null;
    messages.push({ role, content });
  }
  if (messages.length === 0 || messages[messages.length - 1]?.role !== "user") return null;
  return messages;
}

async function phraseReply(lang: Lang, messages: Array<{ role: "user" | "assistant"; content: string }>) {
  const key = process.env.OPENAI_API_KEY?.trim();
  if (!key) return null;
  const notes = await reviewedExcerpts();
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.HAPPY_MODEL || "gpt-6-luna",
      reasoning_effort: "none",
      store: false,
      messages: [
        { role: "system", content: systemPrompt(lang, entries, notes) },
        ...messages,
      ],
    }),
  });
  if (!response.ok) return null;
  const payload = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const text = payload.choices?.[0]?.message?.content?.trim();
  if (!text) return null;
  return text;
}

export async function POST(request: Request) {
  if (!allowed("chat", clientIp(request), 20)) {
    return Response.json({ error: "slow" }, { status: 429 });
  }
  let body: { lang?: unknown; messages?: unknown };
  try {
    body = (await request.json()) as { lang?: unknown; messages?: unknown };
  } catch {
    return Response.json({ error: "bad" }, { status: 400 });
  }
  const lang = isLang(body.lang) ? body.lang : null;
  const messages = cleanMessages(body.messages);
  if (!lang || !messages) return Response.json({ error: "bad" }, { status: 400 });

  const latest = messages[messages.length - 1]?.content ?? "";
  const grounded = packTurn(latest, lang, entries);
  try {
    const phrased = await phraseReply(lang, messages);
    if (!phrased) {
      return Response.json(grounded);
    }
    return Response.json({
      text: phrased,
      urgent: grounded.urgent,
      source: grounded.source,
      subsidized: true,
      engine: "openai",
    });
  } catch {
    return Response.json(grounded);
  }
}
