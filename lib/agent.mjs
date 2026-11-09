import { answerQuestion, normalize } from "./match.mjs";

const greeting =
  /^(hi|hello|hey|salut|bonjour|bonsoir|salam|سلام|السلام عليكم|السلام|مرحبا|مرحبا|اهلا|أهلا|اهلين|شلونك|كيف الحال|كيف حالك|اش حالك|اِش حالك|لبَاس|لباس)$/;

const who =
  /^(who are you|what are you|qui es tu|qui etes vous|c est qui|شنو هابي|من انت|من أنت|وش اسمك|اسمك|happy|هابي)$/;

export const voice = {
  hassaniya: {
    greet: "السلام عليكم. أنا هابي. اسألي على الحمل، ولا على الإشير، ولا على وين تمشي.",
    who: "أنا هابي، مساعدة للألف يوم في بلدية واحدة. إشير هي الكلمة الحسانية للطفل. نجاوب من دفتر قصير، وما نخمّم من راسي.",
  },
  ar: {
    greet: "السلام عليكم. أنا هابي. اسألي عن الحمل، أو عن الطفل، أو عن إلى أين تذهبين.",
    who: "أنا هابي، مساعدة للألف يوم في بلدية واحدة. إشير هي الكلمة الحسانية للطفل. أجيب من دفتر قصير، ولا أخمن.",
  },
  fr: {
    greet: "Bonjour. Je suis Happy. Demandez pour la grossesse, pour l'enfant, ou pour savoir où aller.",
    who: "Je suis Happy, l'assistante des mille jours dans une seule commune. Ishiir est le mot hassaniya pour un enfant. Je réponds depuis un petit dossier, et je ne devine pas.",
  },
  en: {
    greet: "Hello. I'm Happy. Ask about the pregnancy, the baby, or where to go.",
    who: "I'm Happy, the assistant for the first thousand days in one commune. Ishiir is the Hassaniya word for a child. I answer from a short pack, and I do not guess.",
  },
};

export function happyReply(message, lang, entries) {
  const text = normalize(message);
  if (!text) {
    return { id: "empty", urgent: false, title: "", body: "", source: "", matched: false };
  }
  if (greeting.test(text)) {
    return {
      id: "greet",
      urgent: false,
      title: "Happy",
      body: voice[lang].greet,
      source: "",
      matched: true,
    };
  }
  if (who.test(text)) {
    return {
      id: "who",
      urgent: false,
      title: "Happy",
      body: voice[lang].who,
      source: "",
      matched: true,
    };
  }
  return answerQuestion(message, lang, entries);
}
