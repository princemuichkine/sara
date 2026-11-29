import { reviewedExcerpts } from "./fetch-sources.mjs";
import { entries } from "./knowledge.mjs";
import { systemPrompt } from "./prompt.mjs";
import { packTurn } from "./turn.mjs";

/**
 * The typed reply for POST /api/chat and for WhatsApp.
 * The pack chooses the fact. The model may only phrase it.
 */
export function cleanMessages(value) {
  if (!Array.isArray(value)) return null;
  const messages = [];
  for (const item of value.slice(-12)) {
    const row = item ?? {};
    const role = row.role === "assistant" ? "assistant" : row.role === "user" ? "user" : null;
    const content = typeof row.content === "string" ? row.content.trim() : "";
    if (!role || !content || content.length > 2000) return null;
    messages.push({ role, content });
  }
  if (messages.length === 0 || messages[messages.length - 1]?.role !== "user") return null;
  return messages;
}

async function phraseReply(lang, messages) {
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
      messages: [{ role: "system", content: systemPrompt(lang, entries, notes) }, ...messages],
    }),
  });
  if (!response.ok) return null;
  const payload = await response.json();
  const text = payload.choices?.[0]?.message?.content?.trim();
  if (!text) return null;
  return text;
}

export async function answerTurn(lang, messages) {
  const latest = messages[messages.length - 1]?.content ?? "";
  const grounded = packTurn(latest, lang, entries);
  try {
    const phrased = await phraseReply(lang, messages);
    if (!phrased) return grounded;
    return {
      text: phrased,
      urgent: grounded.urgent,
      source: grounded.source,
      subsidized: true,
      engine: "openai",
    };
  } catch {
    return grounded;
  }
}
