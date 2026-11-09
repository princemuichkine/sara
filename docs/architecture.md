# Architecture

```
question
  → normalize (Arabic and Latin)
  → score pack entries by keyword
  → one entry, or the refusal
  → (later) a model may rephrase that entry only
  → screen, in Hassaniya, French, or English
```

The scorer is `lib/match.mjs`. The pack is `lib/knowledge.mjs`. Everything that talks to a model goes to OpenAI and nowhere else.

- `POST /api/chat` phrases the pack with `HAPPY_MODEL` (default `gpt-6-luna`) when `OPENAI_API_KEY` is set, and otherwise returns the pack sentence.
- `POST /api/realtime` mints a ten-minute client secret for `HAPPY_VOICE_MODEL` (default `gpt-realtime-2.1`) with the same prompt plus voice rules (`voicePrompt` in `lib/prompt.mjs`). The browser opens a WebRTC call to `https://api.openai.com/v1/realtime/calls` with that secret. Audio never passes through this server.
- While a call is live, the mother's words are transcribed (`HAPPY_TRANSCRIBE_MODEL`, default `whisper-1`) and run through the same pack matcher in the browser. If they match an URGENT entry, the reviewed warning is shown in red whatever the voice says.

`npm run sources` fetches the public allowlist into `content/inbox/`. Only notes marked reviewed are added to either prompt.

There is no database, no account, and no log of questions. The browser holds the language choice in `localStorage` under `ishiir-lang`. Closing the tab does not send anything to a server. The Next.js server only renders the pages.

## Why the model only phrases

A free-running model will invent a dose or a clinic. For this service the pack is the fact, and the model is a voice. The call's FAQ says using one lab's model gives no advantage, so OpenAI is a build choice, not a claim in the application. The key belongs to the nonprofit and goes in an environment variable that is not committed. `.env.example` shows the names and nothing else.

## What not to import

Do not import Nomad, the lomi. monorepo, or a private package. If a pattern from those codebases is useful, rewrite it here so the grant-funded work stands on its own.
