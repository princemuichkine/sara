# Happy

A draft assistant for the first thousand days of a child's life, in one commune of Nouakchott.

Happy is the assistant. *Ishiir* (إشير) is the Hassaniya word for the child she talks about. Hassaniya and Arabic are separate languages on the page, with French and English beside them. The proposed domain is [happy.mr](docs/domain.md), registered by the Mauritanian nonprofit. The ownership line is in [docs/ownership.md](docs/ownership.md).

Health answers come from a short pack. If the pack has no entry, Happy says so. Happy uses OpenAI only: typed replies are phrased by an OpenAI model, and the microphone opens a live OpenAI Realtime call. The Hassaniya is a draft until a speaker in Nouakchott corrects it, and the pack is unsigned until a midwife reads it.

## Run

```bash
npm install
npm test
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Happy is the home page. The chat API is `POST /api/chat`. The voice API is `POST /api/realtime`, which returns a ten-minute OpenAI client secret; the browser then talks to OpenAI over WebRTC. Set `OPENAI_API_KEY` in `.env.local` to turn both on; without it, Happy answers from the pack and voice says it is unavailable. The mother does not pay either way. Privacy is `/privacy`. Terms are `/terms`. Mauritanian services are in [docs/services.md](docs/services.md), and the unsent access requests are in [docs/outreach.md](docs/outreach.md).

## Docs

| File | What it decides |
| --- | --- |
| [docs/name.md](docs/name.md) | Happy, and the Hassaniya word Ishiir |
| [docs/domain.md](docs/domain.md) | How to register `.mr` |
| [docs/ownership.md](docs/ownership.md) | Why this is not Nomad, and what "same technology" means |
| [docs/product.md](docs/product.md) | What the screen does and what it refuses |
| [docs/architecture.md](docs/architecture.md) | Pack first, model later, no shared code |
| [docs/privacy.md](docs/privacy.md) | Nothing is stored in this draft |
| [docs/open-source.md](docs/open-source.md) | Apache-2.0 for grant-funded work |
| [docs/clinical-review.md](docs/clinical-review.md) | The signature block |
| [docs/language.md](docs/language.md) | What a Hassaniya speaker still has to fix |
| [docs/demo.md](docs/demo.md) | The five-minute video |
| [docs/q52-and-screener.md](docs/q52-and-screener.md) | Draft sentences for the application |

Nothing here has been submitted, sent, or registered.
