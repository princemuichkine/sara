import { answerQuestion, normalize } from "./match.mjs";

const greeting =
  /^(hi|hello|hey|salut|bonjour|bonsoir|salam|سلام|السلام عليكم|السلام|مرحبا|مرحبا|اهلا|أهلا|اهلين|شلونك|كيف الحال|كيف حالك|اش حالك|اِش حالك|لبَاس|لباس)$/;

const who =
  /^(who are you|what are you|qui es tu|qui etes vous|c est qui|شنو سارا|من انت|من أنت|وش اسمك|اسمك|sara|سارا)$/;

export const voice = {
  hassaniya: {
    greet: "السلام عليكم. أنا سارا. اسألي على الحمل، ولا على الطفل، ولا على وين تمشي.",
    who: "أنا سارا، مساعدة للألف يوم في بلدية واحدة. نجاوب من دفتر قصير، وما نخمّم من راسي.",
  },
  ar: {
    greet: "السلام عليكم. أنا سارا. اسألي عن الحمل، أو عن الطفل، أو عن إلى أين تذهبين.",
    who: "أنا سارا، مساعدة للألف يوم في بلدية واحدة. أجيب من دفتر قصير، ولا أخمن.",
  },
  fr: {
    greet: "Bonjour. Je suis Sara. Demandez pour la grossesse, pour l'enfant, ou pour savoir où aller.",
    who: "Je suis Sara, l'assistante des mille jours dans une seule commune. Je réponds depuis un petit dossier, et je ne devine pas.",
  },
  en: {
    greet: "Hello. I'm Sara. Ask about the pregnancy, the baby, or where to go.",
    who: "I'm Sara, the assistant for the first thousand days in one commune. I answer from a short pack, and I do not guess.",
  },
};

export function saraReply(message, lang, entries) {
  const text = normalize(message);
  if (!text) {
    return { id: "empty", urgent: false, title: "", body: "", source: "", matched: false };
  }
  if (greeting.test(text)) {
    return {
      id: "greet",
      urgent: false,
      title: "Sara",
      body: voice[lang].greet,
      source: "",
      matched: true,
    };
  }
  if (who.test(text)) {
    return {
      id: "who",
      urgent: false,
      title: "Sara",
      body: voice[lang].who,
      source: "",
      matched: true,
    };
  }
  return answerQuestion(message, lang, entries);
}
