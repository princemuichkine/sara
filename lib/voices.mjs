/** OpenAI Realtime voices. Marin is the default. */
export const VOICES = [
  { id: "marin", name: "Marin" },
  { id: "cedar", name: "Cedar" },
  { id: "coral", name: "Coral" },
  { id: "sage", name: "Sage" },
  { id: "verse", name: "Verse" },
];

export const DEFAULT_VOICE = "marin";

export function voiceId(value) {
  const id = String(value ?? "").trim().toLowerCase();
  return VOICES.some((voice) => voice.id === id) ? id : DEFAULT_VOICE;
}
