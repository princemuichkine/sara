import { allowed, clientIp, isLang } from "@/lib/guard";
import { answerTurn, cleanMessages } from "@/lib/reply.mjs";

export const runtime = "nodejs";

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
  return Response.json(await answerTurn(lang, messages));
}
