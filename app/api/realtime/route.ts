import { createHash } from "node:crypto";
import { reviewedExcerpts } from "@/lib/fetch-sources.mjs";
import { allowed, clientIp, isLang, type Lang } from "@/lib/guard";
import { entries } from "@/lib/knowledge.mjs";
import { voicePrompt } from "@/lib/prompt.mjs";
import { voiceId } from "@/lib/voices.mjs";

export const runtime = "nodejs";

const HEARD_AS: Record<Lang, string> = {
  hassaniya: "ar",
  ar: "ar",
  fr: "fr",
  en: "en",
};

function safetyId(ip: string) {
  const salt = process.env.CRON_SECRET || "happy";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!allowed("voice", ip, 8)) {
    return Response.json({ error: "slow" }, { status: 429 });
  }
  const key = process.env.OPENAI_API_KEY?.trim();
  if (!key) return Response.json({ error: "off" }, { status: 503 });

  let body: { lang?: unknown; voice?: unknown };
  try {
    body = (await request.json()) as { lang?: unknown; voice?: unknown };
  } catch {
    return Response.json({ error: "bad" }, { status: 400 });
  }
  if (!isLang(body.lang)) return Response.json({ error: "bad" }, { status: 400 });
  const lang = body.lang;

  const notes = await reviewedExcerpts();
  const response = await fetch("https://api.openai.com/v1/realtime/client_secrets", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      "OpenAI-Safety-Identifier": safetyId(ip),
    },
    body: JSON.stringify({
      expires_after: { anchor: "created_at", seconds: 600 },
      session: {
        type: "realtime",
        model: process.env.HAPPY_VOICE_MODEL || "gpt-realtime-2.1",
        instructions: voicePrompt(lang, entries, notes),
        audio: {
          input: {
            noise_reduction: { type: "near_field" },
            transcription: {
              model: process.env.HAPPY_TRANSCRIBE_MODEL || "whisper-1",
              language: HEARD_AS[lang],
            },
          },
          output: { voice: voiceId(body.voice) },
        },
      },
    }),
  });
  if (!response.ok) return Response.json({ error: "upstream" }, { status: 502 });
  const secret = (await response.json()) as { value?: string; expires_at?: number };
  if (!secret.value) return Response.json({ error: "upstream" }, { status: 502 });
  return Response.json(
    { value: secret.value, expiresAt: secret.expires_at ?? null },
    { headers: { "Cache-Control": "no-store" } },
  );
}
