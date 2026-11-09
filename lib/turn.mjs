import { happyReply } from "./agent.mjs";

export function packTurn(message, lang, entries) {
  const reply = happyReply(message, lang, entries);
  return {
    text: reply.body,
    urgent: reply.urgent,
    source: reply.source,
    subsidized: false,
    engine: "pack",
  };
}
