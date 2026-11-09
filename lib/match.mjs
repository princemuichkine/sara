/**
 * Picks a reviewed pack entry. It never writes a new medical fact.
 * A future model may only rephrase the chosen entry.
 */

export function normalize(input) {
  return String(input)
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[ً-ْ]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function scoreEntry(question, entry) {
  const haystack = normalize(question);
  if (!haystack) return 0;
  let score = 0;
  for (const keyword of entry.keywords) {
    const needle = normalize(keyword);
    if (needle && haystack.includes(needle)) {
      score += needle.length;
    }
  }
  return score;
}

export function answerQuestion(question, lang, entries) {
  let best = null;
  let bestScore = 0;
  for (const entry of entries) {
    if (entry.id === "unsure") continue;
    const score = scoreEntry(question, entry);
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  }
  const chosen = best ?? entries.find((entry) => entry.id === "unsure");
  return {
    id: chosen.id,
    urgent: chosen.urgent,
    title: chosen.title[lang],
    body: chosen.body[lang],
    source: chosen.source,
    matched: bestScore > 0,
  };
}
