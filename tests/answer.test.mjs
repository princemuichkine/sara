import assert from "node:assert/strict";
import test from "node:test";
import { happyReply } from "../lib/agent.mjs";
import { entries } from "../lib/knowledge.mjs";
import { stages } from "../lib/journey.mjs";
import { answerQuestion } from "../lib/match.mjs";
import { personalRecord } from "../lib/fetch-sources.mjs";
import { voiceId } from "../lib/voices.mjs";
import { systemPrompt, voicePrompt } from "../lib/prompt.mjs";
import { packTurn } from "../lib/turn.mjs";

test("a hot baby who will not feed is urgent", () => {
  const answer = answerQuestion(
    "my sister's baby is hot and will not feed",
    "en",
    entries,
  );
  assert.equal(answer.id, "danger-baby");
  assert.equal(answer.urgent, true);
  assert.match(answer.body, /not a diagnosis/i);
});

test("hexavalent maps to the national programme, not a dose calendar", () => {
  const answer = answerQuestion("quand le vaccin hexavalent ?", "fr", entries);
  assert.equal(answer.id, "vaccines");
  assert.match(answer.body, /1er juillet 2025/);
  assert.doesNotMatch(answer.body, /semaine/);
});

test("Houwiyeti is a boundary, not a login", () => {
  const answer = answerQuestion("ربط هويتي", "hassaniya", entries);
  assert.equal(answer.id, "boundaries");
  assert.match(answer.body, /هويتي/);
});

test("an unknown question is refused", () => {
  const answer = answerQuestion("asdf qwerty stock price", "en", entries);
  assert.equal(answer.id, "unsure");
  assert.equal(answer.matched, false);
});

test("Arabic is not the same text as Hassaniya", () => {
  const answer = answerQuestion("حمى الطفل لا يرضع", "ar", entries);
  const hassaniya = answerQuestion("حمى الطفل لا يرضع", "hassaniya", entries);
  assert.equal(answer.id, "danger-baby");
  assert.notEqual(answer.body, hassaniya.body);
  assert.match(answer.body, /هابي/);
});

test("an unknown voice falls back to Marin", () => {
  assert.equal(voiceId("Cedar"), "cedar");
  assert.equal(voiceId("eve"), "marin");
});

test("a vaccination certificate is not kept", () => {
  const sample = "Certificat de vaccination Personne vaccinée Numéro de lot 4121Z015 identifiant 013000790";
  assert.equal(personalRecord(sample), true);
  assert.equal(personalRecord("The ministry coordinates medicine supply."), false);
});

test("the ChatGPT prompt may not invent a dose", () => {
  const prompt = systemPrompt("en", entries);
  assert.match(prompt, /Do not name a medicine or a dose/);
  assert.match(prompt, /The project pays/);
  assert.match(prompt, /go to the health post now/i);
});

test("the voice prompt keeps the same limits and adds the call rules", () => {
  const prompt = voicePrompt("hassaniya", entries);
  assert.match(prompt, /Reply only in Hassaniya Arabic/);
  assert.match(prompt, /Do not name a medicine or a dose/);
  assert.match(prompt, /Never give an address, opening hours, a fee or a phone number from memory/);
  assert.match(prompt, /Do not ask for her name, her national number/);
});

test("without ChatGPT the turn stays on the pack and is free", () => {
  const turn = packTurn("the baby is hot and will not feed", "en", entries);
  assert.equal(turn.engine, "pack");
  assert.equal(turn.subsidized, false);
  assert.equal(turn.urgent, true);
});

test("Happy introduces herself before she searches the pack", () => {
  const reply = happyReply("bonjour", "fr", entries);
  assert.equal(reply.id, "greet");
  assert.match(reply.body, /Happy/);
});

test("every entry and stage has Arabic and Hassaniya", () => {
  for (const entry of entries) {
    for (const lang of ["en", "fr", "ar", "hassaniya"]) {
      assert.ok(entry.title[lang]?.length > 0, `${entry.id} ${lang} title`);
      assert.ok(entry.body[lang]?.length > 0, `${entry.id} ${lang} body`);
    }
    assert.notEqual(entry.body.ar, entry.body.hassaniya, entry.id);
    assert.ok(entry.source.length > 0);
  }
  for (const stage of stages) {
    assert.notEqual(stage.body.ar, stage.body.hassaniya, stage.id);
  }
});
