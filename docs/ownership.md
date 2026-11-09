# Ownership

SARA is not Nomad. It cannot be Nomad. It can use the same kind of technology, in a new codebase, under the nonprofit's name.

## Why it cannot be Nomad

Nomad is a commercial assistant for work: a team of agents, a phone app, a console, its own users and subprocessors. The Cities Deliver application is a different thing.

- The applicant is the Mauritanian nonprofit. Governments cannot apply. A company cannot be the lead.
- The call funds a charitable public service. A for-profit may receive only an incidental benefit. Shipping this inside Nomad would make the for-profit the product.
- Grant-funded software has to be open source. Nomad is not that codebase, and this pilot must not grant Nomad the new intellectual property.
- The application says the company receives no grant money, no contract, and no branding in this round. Engineering is chosen later by open tender.
- Mothers' questions about fever and bleeding do not belong in a work assistant, and they do not belong on a merchant account.

Babacar can remain a named, unpaid volunteer adviser. That disclosure stays in the application. It does not make Nomad the product.

## What "the same technology" means

The shape is the same: a person asks in her own language, a system answers, a model may help phrase the answer, the screen fits a phone.

The pieces are not shared:

| | Nomad | SARA |
| --- | --- | --- |
| Owner of the new work | the company | the nonprofit, once it accepts the repo |
| Code | Nomad's private app | this repository, Apache-2.0 |
| What the model may say | Nomad's tools and data | only a sentence already in the reviewed pack |
| Provider | Nomad's current vendors | OpenAI only, on the nonprofit's own account |
| Accounts and keys | Nomad | none in this repo; the nonprofit's key goes in `.env.local` |
| Brand on the screen | Nomad | SARA |

The model may rephrase the chosen pack entry and may not add a health fact. The rules are in `lib/prompt.mjs`. The nonprofit can keep OpenAI or replace it before the pilot; only `app/api/chat` and `app/api/realtime` call a provider.

## What Sara owns

Sara owns the assistant: sara.mr, this repository, and the answers a mother gets there.

The association also runs the nursery. The nursery owns its TikTok, [@ecole.sara2](https://www.tiktok.com/@ecole.sara2). Sara does not take that account. The public page links to it and does not invent a phone number for it.

Done, for this pass, is a public nursery page that matches the place, a written record of the phone conflict, and the two bad addresses marked in the unsent letters. The letters stay unsent. Pi Shift still needs a yes or no on whether SARA is a registered Mauritanian entity. Moosyl still needs a NIF and a local bank account before any payment goes live.

## What this draft is

A working seed mock-up so the product exists before the letter of intent and before the video. The legal name of the nonprofit, the récépissé, the board, and the address are not in this repo, because they are not confirmed here. Nothing in this repo has been sent to the fund, the mayor, or a partner.
