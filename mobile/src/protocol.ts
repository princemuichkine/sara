export const LANGS = ["hassaniya", "ar", "fr", "en"] as const;
export type Lang = (typeof LANGS)[number];
export type Role = "user" | "assistant";

export type ChatMessage = {
  role: Role;
  content: string;
};

export type ChatReply = {
  text: string;
  urgent: boolean;
  subsidized: boolean;
  engine: string;
};

const MAX_TURNS = 12;
const MAX_CHARS = 2000;

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

/** The body POST /api/chat accepts. The route keeps the last 12 turns and rejects anything longer than 2000 characters. */
export function chatBody(lang: Lang, messages: ChatMessage[]) {
  const window = messages
    .map((message) => ({
      role: message.role,
      content: message.content.trim().slice(0, MAX_CHARS),
    }))
    .filter((message) => message.content.length > 0)
    .slice(-MAX_TURNS);
  return { lang, messages: window };
}

export function readReply(
  status: number,
  payload: unknown,
): { ok: true; reply: ChatReply } | { ok: false; error: "slow" | "bad" } {
  if (status === 429) return { ok: false, error: "slow" };
  if (!payload || typeof payload !== "object") return { ok: false, error: "bad" };
  const row = payload as {
    text?: unknown;
    urgent?: unknown;
    subsidized?: unknown;
    engine?: unknown;
    error?: unknown;
  };
  if (row.error === "slow") return { ok: false, error: "slow" };
  if (status !== 200 || typeof row.text !== "string" || row.text.trim().length === 0) {
    return { ok: false, error: "bad" };
  }
  return {
    ok: true,
    reply: {
      text: row.text.trim(),
      urgent: row.urgent === true,
      subsidized: row.subsidized === true,
      engine: typeof row.engine === "string" ? row.engine : "pack",
    },
  };
}
