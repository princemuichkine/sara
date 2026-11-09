/**
 * The grant asks for generative AI at the core of the service.
 * The safe shape is: the pack chooses the fact, a model may only rephrase it.
 * OpenAI is wired in app/api/chat and app/api/realtime; this file is no longer imported.
 * Nomad's code, keys, and accounts stay out of this repository.
 */

export const model = null;

export function rephraseAllowed(entryBody) {
  return {
    maySay: entryBody,
    mayNotAdd: [
      "a diagnosis",
      "a medicine name or dose",
      "a facility that the commune has not confirmed",
      "a national identity number",
      "a payment",
    ],
  };
}
