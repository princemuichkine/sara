import { saraReply } from "./agent.mjs";

export function packTurn(message, lang, entries) {
  const reply = saraReply(message, lang, entries);
  return {
    text: reply.body,
    urgent: reply.urgent,
    source: reply.source,
    subsidized: false,
    engine: "pack",
  };
}
