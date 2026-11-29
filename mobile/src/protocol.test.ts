import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { chatBody, readReply } from "./protocol";

describe("chatBody", () => {
  it("keeps the last twelve turns and trims each one", () => {
    const messages = Array.from({ length: 14 }, (_, index) => ({
      role: index % 2 === 0 ? ("user" as const) : ("assistant" as const),
      content: `  ${index}  `,
    }));
    const body = chatBody("fr", messages);
    assert.equal(body.lang, "fr");
    assert.equal(body.messages.length, 12);
    assert.equal(body.messages[0]?.content, "2");
    assert.equal(body.messages[11]?.content, "13");
  });

  it("cuts a turn at 2000 characters so the route does not reject the request", () => {
    const body = chatBody("en", [{ role: "user", content: "a".repeat(2400) }]);
    assert.equal(body.messages[0]?.content.length, 2000);
  });
});

describe("readReply", () => {
  it("reads a phrased reply", () => {
    const result = readReply(200, {
      text: " Go to the health post. ",
      urgent: true,
      subsidized: true,
      engine: "openai",
      source: "pack",
    });
    assert.deepEqual(result, {
      ok: true,
      reply: {
        text: "Go to the health post.",
        urgent: true,
        subsidized: true,
        engine: "openai",
      },
    });
  });

  it("treats a rate limit as slow", () => {
    assert.deepEqual(readReply(429, { error: "slow" }), { ok: false, error: "slow" });
  });

  it("rejects an empty reply", () => {
    assert.deepEqual(readReply(200, { text: "  " }), { ok: false, error: "bad" });
  });
});
