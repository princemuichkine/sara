import type { Lang } from "./protocol";

export type Copy = {
  dir: "rtl" | "ltr";
  langLabel: string;
  banner: string;
  opening: string;
  placeholder: string;
  send: string;
  working: string;
  examples: string[];
  subsidy: string;
  slow: string;
  fail: string;
  newChat: string;
  privacy: string;
  terms: string;
};

export const copy: Record<Lang, Copy> = {
  hassaniya: {
    dir: "rtl",
    langLabel: "حسانية",
    banner: "مسودة. أسئلة مخترعة. ما هي للاستعمال الطبي.",
    opening: "السلام عليكم. أنا سارا. اسألي على الطفل.",
    placeholder: "اكتبي لسارا",
    send: "ابعثي",
    working: "سارا تكتب",
    examples: ["الطفل سخون وما يرضع", "شنو اللقاح؟", "هويتي"],
    subsidy: "المشروع يخلّص على الرد. أنتي ما تخلّصي.",
    slow: "استني شوي، وعاودي.",
    fail: "سارا ما قدرت تجاوب. عاودي.",
    newChat: "كلام جديد",
    privacy: "الخصوصية",
    terms: "الشروط",
  },
  ar: {
    dir: "rtl",
    langLabel: "العربية",
    banner: "مسودة. أسئلة مخترعة. ليست للاستعمال الطبي.",
    opening: "السلام عليكم. أنا سارا. اسألي عن الطفل.",
    placeholder: "اكتبي لسارا",
    send: "أرسلي",
    working: "سارا تكتب",
    examples: ["الطفل ساخن ولا يرضع", "ما هو اللقاح؟", "هويتي"],
    subsidy: "المشروع يدفع ثمن الرد. أنتِ لا تدفعين.",
    slow: "لحظة، ثم أعيدي المحاولة.",
    fail: "تعذر على سارا أن تجيب. أعيدي المحاولة.",
    newChat: "محادثة جديدة",
    privacy: "الخصوصية",
    terms: "الشروط",
  },
  fr: {
    dir: "ltr",
    langLabel: "FR",
    banner: "Maquette. Questions inventées. Pas un usage clinique.",
    opening: "Bonjour. Je suis Sara. Demandez pour l'enfant.",
    placeholder: "Écrire à Sara",
    send: "Envoyer",
    working: "Sara écrit",
    examples: ["le bébé est chaud et ne tête plus", "le vaccin", "Houwiyeti"],
    subsidy: "Le projet paie la réponse. Vous ne payez pas.",
    slow: "Un instant, puis réessayez.",
    fail: "Sara n'a pas pu répondre. Réessayez.",
    newChat: "Nouveau",
    privacy: "Confidentialité",
    terms: "Conditions",
  },
  en: {
    dir: "ltr",
    langLabel: "EN",
    banner: "Mock-up. Invented questions only. Not for clinical use.",
    opening: "Hello. I'm Sara. Ask about the baby.",
    placeholder: "Write to Sara",
    send: "Send",
    working: "Sara is writing",
    examples: ["the baby is hot and will not feed", "the vaccine", "Houwiyeti"],
    subsidy: "The project pays for the reply. You do not.",
    slow: "One moment, then try again.",
    fail: "Sara could not answer. Try again.",
    newChat: "New",
    privacy: "Privacy",
    terms: "Terms",
  },
};
