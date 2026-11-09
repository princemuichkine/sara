# Mauritanian services

Checked 4 November 2026. Nothing below is connected. No request has been sent.

Happy answers from a pack and, when a key is set, through OpenAI by text or voice. A national service is a different decision: it needs a written yes from the body that runs it, and it has to stay inside one commune. This draft does not log a person into a national account and does not ask for a national identity number.

## What exists

| Service | Who runs it | Programmatic access |
| --- | --- | --- |
| Houwiyeti | ANRPTS, built with Ibtikar | A citizen app for passports, cards, and extracts. Sign-in is the national number. A public page verifies a document ANRPTS has signed: [anrpts.gov.mr/fr/verify](https://anrpts.gov.mr/fr/verify). No public third-party API was found. |
| Khidmaty | Ministry of Digital Transformation, AN-ETAT, launched 2025 with Ibtikar | The citizen portal is [khidmaty.gov.mr](https://khidmaty.gov.mr/). A 2024 state terms-of-reference describes an internal API gateway (REST/SOAP, OAuth2). That is not a developer program. Sign-in is Houwiyeti. |
| Vaccination programme | Ministry of Health, EPI | No public API found. The calendar belongs on the card at the health post. Since 1 July 2025 the programme uses a six-in-one injection (Gavi, VaccinesWork, 28 November 2025). |
| Commune of Tevragh Zeina | The commune | No digital API found. The map on the commune page is an OpenStreetMap pin, not their boundary and not a list of health posts. |
| OpenStreetMap | The OSM community | Public map. The page embeds it and links to it. No key and no account. |
| .mr names | NIC Mauritanie | Domain registration through an accredited registrar, not a health API. |

## What to ask, when the nonprofit decides to ask

These are drafts. They are not sent. The full letters, with the addresses each service publishes, are in [outreach.md](outreach.md).

**ANRPTS.** Ask whether a commune health guide may call a documented verification API for a document the resident already holds, with the resident present, and with no storage of the national number. Do not ask to sign in as the resident. Do not ask for a database of people.

**AN-ETAT / the team on Khidmaty.** Ask whether a read-only catalogue of procedures that belong to one commune can be published for a local assistant. Do not ask for the citizen token, the biometric check, or the payment rail.

**The commune.** Ask for the list of health posts, the vaccination day, and a map they accept. That list is what the screen is missing. It does not require an API.

**The Ministry of Health.** Ask for the current vaccination calendar as a file the pack can cite. A file is enough. An API is not required for the pilot.

Until a written yes comes back, the chat keeps saying that Happy is not connected to those services.

## Reading public pages

`npm run sources` fetches the short allowlist in `content/allowlist.json` and writes excerpts to `content/inbox/`. A page that looks like a personal vaccination record is rejected and the text is not kept. Nothing in the inbox is shown to a mother until `reviewed` is set to true.

A scheduler can POST `/api/sources` with `Authorization: Bearer $CRON_SECRET`. Trigger.dev can run that request on a weekly cron. The same job is the body of the task. No Trigger.dev project is connected in this draft, and no request to a Mauritanian office has been sent.
