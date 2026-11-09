export type DocLang = "hassaniya" | "ar" | "fr" | "en";

export type PublicImage = {
  src: string;
  alt: string;
};

export type PublicLink = {
  href: string;
  label: string;
};

export type PublicPage = {
  slug: string;
  title: string;
  summary: string;
  paragraphs: string[];
  images?: PublicImage[];
  link?: PublicLink;
};

export type PublicSection = {
  id: string;
  slug: string;
  label: string;
  summary: string;
  paragraphs: string[];
  pages: PublicPage[];
  images?: PublicImage[];
  link?: PublicLink;
};

type PageCopy = Omit<PublicPage, "slug">;

const school: Record<DocLang, PageCopy> = {
  en: {
    title: "The school",
    summary: "SARA is also a primary school in Nouakchott.",
    paragraphs: [
      "SARA is the name of a primary school in Nouakchott, and the name of this assistant.",
      "The school is in Nouakchott. Classes are taught in French and Arabic, with about twenty children in a class.",
      "It does not publish class lists, fees, or family records.",
      "Enrolment is by WhatsApp.",
    ],
    images: [
      { src: "/school/mark.png", alt: "École Sara" },
      { src: "/school/kid1.png", alt: "A child at École Sara" },
      { src: "/school/kid2.png", alt: "Learning at École Sara" },
    ],
    link: { href: "https://wa.me/22246413991", label: "Enrol on WhatsApp · +222 46 41 39 91" },
  },
  fr: {
    title: "L'école",
    summary: "SARA est aussi une école primaire à Nouakchott.",
    paragraphs: [
      "SARA est le nom d'une école primaire à Nouakchott, et le nom de cette assistante.",
      "L'école est à Nouakchott. Les classes se font en français et en arabe, avec une vingtaine d'enfants par classe.",
      "Elle ne publie ni listes de classes, ni frais, ni dossiers de familles.",
      "L'inscription se fait par WhatsApp.",
    ],
    images: [
      { src: "/school/mark.png", alt: "École Sara" },
      { src: "/school/kid1.png", alt: "Un enfant de l'École Sara" },
      { src: "/school/kid2.png", alt: "Apprentissage à l'École Sara" },
    ],
    link: { href: "https://wa.me/22246413991", label: "S'inscrire sur WhatsApp · +222 46 41 39 91" },
  },
  ar: {
    title: "المدرسة",
    summary: "سارا أيضاً مدرسة ابتدائية في نواكشوط.",
    paragraphs: [
      "سارا اسم مدرسة ابتدائية في نواكشوط، واسم هذه المساعدة.",
      "المدرسة في نواكشوط. الدروس بالفرنسية والعربية، وحوالي عشرين طفلاً في القسم.",
      "لا تنشر قوائم الأقسام ولا الرسوم ولا ملفات العائلات.",
      "التسجيل عبر واتساب.",
    ],
    images: [
      { src: "/school/mark.png", alt: "مدرسة سارا" },
      { src: "/school/kid1.png", alt: "طفل في مدرسة سارا" },
      { src: "/school/kid2.png", alt: "التعلّم في مدرسة سارا" },
    ],
    link: { href: "https://wa.me/22246413991", label: "التسجيل عبر واتساب · +222 46 41 39 91" },
  },
  hassaniya: {
    title: "المدرسة",
    summary: "سارا بعدا مدرسة ابتدائية في نواكشوط.",
    paragraphs: [
      "سارا اسم مدرسة ابتدائية في نواكشوط، واسم هاذي المساعدة.",
      "المدرسة في نواكشوط. الدروس بالفرنسية والعربية، وحوالي عشرين طفل في القسم.",
      "ما تنشر لوائح الأقسام ولا الرسوم ولا ملفات العائلات.",
      "التسجيل عبر واتساب.",
    ],
    images: [
      { src: "/school/mark.png", alt: "مدرسة سارا" },
      { src: "/school/kid1.png", alt: "طفل في مدرسة سارا" },
      { src: "/school/kid2.png", alt: "التعلّم في مدرسة سارا" },
    ],
    link: { href: "https://wa.me/22246413991", label: "التسجيل عبر واتساب · +222 46 41 39 91" },
  },
};

const thousand: Record<DocLang, PageCopy> = {
  en: {
    title: "The project",
    summary: "A free guide for mothers in Mauritania, from pregnancy to age two.",
    paragraphs: [
      "The first thousand days run from pregnancy to a child's second birthday.",
      "A mother in Mauritania can ask SARA in Hassaniya, Arabic, French, or English.",
      "SARA says when to go to the health post. She does not diagnose, and she does not give medicine.",
      "The answer is free for the mother.",
    ],
  },
  fr: {
    title: "Le projet",
    summary: "Un guide gratuit pour les mères en Mauritanie, de la grossesse à deux ans.",
    paragraphs: [
      "Les mille premiers jours vont de la grossesse au deuxième anniversaire de l'enfant.",
      "Une mère en Mauritanie peut demander à SARA en hassaniya, en arabe, en français ou en anglais.",
      "SARA dit quand aller au poste de santé. Elle ne diagnostique pas et ne donne pas de médicament.",
      "La réponse est gratuite pour la mère.",
    ],
  },
  ar: {
    title: "المشروع",
    summary: "دليل مجاني للأمهات في موريتانيا، من الحمل حتى عامين.",
    paragraphs: [
      "الأيام الألف الأولى تمتد من الحمل حتى يبلغ الطفل عامين.",
      "الأم في موريتانيا تسأل سارا بالحسانية أو العربية أو الفرنسية أو الإنجليزية.",
      "سارا تقول متى الذهاب إلى المركز الصحي. لا تشخّص ولا تصف دواء.",
      "الجواب مجاني للأم.",
    ],
  },
  hassaniya: {
    title: "المشروع",
    summary: "دليل بلاش فلوس للأمهات في موريتانيا، من الحمل حتى عامين.",
    paragraphs: [
      "الألف يوم اللولين من الحمل حتى يكمل الطفل عامين.",
      "الأم في موريتانيا تسأل سارا بالحسانية ولا بالعربية ولا بالفرنسية ولا بالإنجليزية.",
      "سارا تقول امتى تمشي للمركز. ما تشخّص وما تعطي دواء.",
      "الجواب بلاش فلوس على الأم.",
    ],
  },
};

const data: Record<DocLang, PageCopy> = {
  en: {
    title: "What we keep",
    summary: "This site does not keep a file on the mother.",
    paragraphs: [
      "A question is used to answer. This site does not save it as a record about her.",
      "The microphone opens only when she presses it, and it closes when she stops or leaves the page.",
      "SARA is not a clinic and not a medical record.",
    ],
  },
  fr: {
    title: "Ce que nous gardons",
    summary: "Ce site ne garde pas de dossier sur la mère.",
    paragraphs: [
      "Une question sert à répondre. Ce site ne l'enregistre pas comme un dossier sur elle.",
      "Le micro s'ouvre seulement quand elle appuie, et il se ferme quand elle arrête ou quitte la page.",
      "SARA n'est pas un cabinet et n'est pas un dossier médical.",
    ],
  },
  ar: {
    title: "ما نحتفظ به",
    summary: "هذا الموقع لا يحتفظ بملف عن الأم.",
    paragraphs: [
      "السؤال يُستخدم للجواب. هذا الموقع لا يحفظه كسجل عنها.",
      "الميكروفون يفتح فقط حين تضغط، ويغلق حين تتوقف أو تغادر الصفحة.",
      "سارا ليست عيادة وليست ملفاً طبياً.",
    ],
  },
  hassaniya: {
    title: "شنو نحفظو",
    summary: "هاذ الموقع ما يحفظ ملف على الأم.",
    paragraphs: [
      "السؤال يخدم للجواب. هاذ الموقع ما يسجّلو كدفتر عليها.",
      "المايك يتحل غير كي تضغط، ويتسكّر كي توقف ولا تخرج من الصفحة.",
      "سارا ما هي عيادة وما هي ملف طبي.",
    ],
  },
};

const guide: Record<DocLang, PageCopy> = {
  en: {
    title: "Guide",
    summary: "How to ask SARA.",
    paragraphs: [
      "Write in the box on the home page, or press the microphone and speak.",
      "Ask in Hassaniya, Arabic, French, or English. She answers in the language you chose.",
      "She helps with pregnancy, feeding, and vaccines, and she says when to go to the health post.",
      "She can point you to Houwiyeti for civil papers and to Khidmaty for public procedures. She does not sign in to either.",
      "She does not diagnose and she does not give medicine. If the baby is unwell, go to the health post.",
    ],
  },
  fr: {
    title: "Guide",
    summary: "Comment demander à SARA.",
    paragraphs: [
      "Écrivez dans le champ de la page d'accueil, ou appuyez sur le micro et parlez.",
      "Demandez en hassaniya, en arabe, en français ou en anglais. Elle répond dans la langue choisie.",
      "Elle aide pour la grossesse, l'alimentation et les vaccins, et elle dit quand aller au poste de santé.",
      "Elle peut indiquer Houwiyeti pour les papiers d'état civil et Khidmaty pour les démarches. Elle ne s'y connecte pas.",
      "Elle ne diagnostique pas et ne donne pas de médicament. Si l'enfant va mal, allez au poste de santé.",
    ],
  },
  ar: {
    title: "الدليل",
    summary: "كيف تسألين سارا.",
    paragraphs: [
      "اكتبي في مربع الصفحة الأولى، أو اضغطي الميكروفون وتكلمي.",
      "اسألي بالحسانية أو العربية أو الفرنسية أو الإنجليزية. تجيب باللغة التي اخترتها.",
      "تساعد في الحمل والرضاعة واللقاحات، وتقول متى الذهاب إلى المركز الصحي.",
      "يمكنها أن تدلّ على هويتي للأوراق المدنية وعلى خدماتي للإجراءات. لا تسجّل الدخول إليهما.",
      "لا تشخّص ولا تصف دواء. إذا كان الطفل معتلاً، اذهبي إلى المركز الصحي.",
    ],
  },
  hassaniya: {
    title: "الدليل",
    summary: "كيف تسألي سارا.",
    paragraphs: [
      "اكتبي في مربع الصفحة الأولى، ولا اضغطي المايك وهدرّي.",
      "اسألي بالحسانية ولا بالعربية ولا بالفرنسية ولا بالإنجليزية. تجاوب باللغة اللي اخترتي.",
      "تعاون في الحمل والرضاعة والتلقيح، وتقول امتى تمشي للمركز.",
      "تقدر تورّيك هويتي للأوراق المدنية وخدماتي للإجراءات. ما تدخل فيهم.",
      "ما تشخّص وما تعطي دواء. إلى كان الطفل مريض، سيري للمركز.",
    ],
  },
};

const privacy: Record<DocLang, PageCopy> = {
  en: {
    title: "Privacy",
    summary: "What happens to a question.",
    paragraphs: [
      "SARA does not keep a file on you. The question is used to answer, and this site does not save the conversation.",
      "The language you pick stays on this device.",
      "The microphone opens only when you press it, and it closes when you stop or leave the page.",
      "Do not type a real name, a phone number, or a national identity number. SARA does not need them.",
    ],
  },
  fr: {
    title: "Confidentialité",
    summary: "Ce qui arrive à une question.",
    paragraphs: [
      "SARA ne garde pas de dossier sur vous. La question sert à répondre, et ce site n'enregistre pas la conversation.",
      "La langue choisie reste sur cet appareil.",
      "Le micro s'ouvre seulement quand vous appuyez, et il se ferme quand vous arrêtez ou quittez la page.",
      "N'écrivez pas un vrai nom, un numéro de téléphone, ni un numéro d'identité nationale. SARA n'en a pas besoin.",
    ],
  },
  ar: {
    title: "الخصوصية",
    summary: "ماذا يحدث للسؤال.",
    paragraphs: [
      "سارا لا تحتفظ بملف عنك. السؤال يُستخدم للجواب، وهذا الموقع لا يحفظ المحادثة.",
      "اللغة التي تختارينها تبقى على هذا الجهاز.",
      "الميكروفون يفتح فقط حين تضغطين، ويغلق حين تتوقفين أو تغادرين الصفحة.",
      "لا تكتبي اسماً حقيقياً ولا رقم هاتف ولا رقماً وطنياً. سارا لا تحتاجها.",
    ],
  },
  hassaniya: {
    title: "الخصوصية",
    summary: "شنو يصير للسؤال.",
    paragraphs: [
      "سارا ما تحفظ ملف عليك. السؤال يخدم للجواب، وهاذ الموقع ما يسجّل الهدرة.",
      "اللغة اللي تختارينها تبقى في هاذ الجهاز.",
      "المايك يتحل غير كي تضغطي، ويتسكّر كي توقفي ولا تخرجي من الصفحة.",
      "ما تكتبي اسم صحيح ولا رقم تلفون ولا رقم وطني. سارا ما تحتاجهم.",
    ],
  },
};

const terms: Record<DocLang, PageCopy> = {
  en: {
    title: "Terms",
    summary: "What you can expect from SARA.",
    paragraphs: [
      "SARA is a free AI assistant for mothers in Mauritania. Using it costs nothing.",
      "She helps with pregnancy, feeding, and vaccines through the first thousand days. She is not a clinic.",
      "She does not diagnose and she does not give medicine. If someone is unwell, go to the health post. Do not wait because of a screen.",
      "She can point you to Houwiyeti and Khidmaty. She does not open those accounts for you.",
    ],
  },
  fr: {
    title: "Conditions",
    summary: "Ce que vous pouvez attendre de SARA.",
    paragraphs: [
      "SARA est une assistante d'intelligence artificielle, gratuite pour les mères en Mauritanie. L'utiliser ne coûte rien.",
      "Elle aide pour la grossesse, l'alimentation et les vaccins pendant les mille premiers jours. Ce n'est pas un cabinet.",
      "Elle ne diagnostique pas et ne donne pas de médicament. Si quelqu'un va mal, allez au poste de santé. N'attendez pas à cause d'un écran.",
      "Elle peut indiquer Houwiyeti et Khidmaty. Elle n'ouvre pas ces comptes à votre place.",
    ],
  },
  ar: {
    title: "الشروط",
    summary: "ماذا تنتظرين من سارا.",
    paragraphs: [
      "سارا مساعدة ذكاء اصطناعي مجانية للأمهات في موريتانيا. استخدامها لا يكلّف شيئاً.",
      "تساعد في الحمل والرضاعة واللقاحات خلال الأيام الألف الأولى. ليست عيادة.",
      "لا تشخّص ولا تصف دواء. إذا كان أحد معتلاً، اذهبي إلى المركز الصحي. لا تنتظري بسبب شاشة.",
      "يمكنها أن تدلّ على هويتي وخدماتي. لا تفتح هذه الحسابات عنك.",
    ],
  },
  hassaniya: {
    title: "الشروط",
    summary: "شنو تستني من سارا.",
    paragraphs: [
      "سارا مساعدة ذكاء اصطناعي بلاش فلوس للأمهات في موريتانيا. استخدامها ما يكلّف.",
      "تعاون في الحمل والرضاعة والتلقيح في الألف يوم اللولين. ما هي عيادة.",
      "ما تشخّص وما تعطي دواء. إلى كان واحد مريض، سيري للمركز. ما تستني بسبب شاشة.",
      "تقدر تورّيك هويتي وخدماتي. ما تحل الحسابات بدالك.",
    ],
  },
};

const labels: Record<DocLang, Record<"school" | "thousand" | "policy", string>> = {
  en: {
    school: "School",
    thousand: "First thousand days",
    policy: "Data",
  },
  fr: {
    school: "École",
    thousand: "Mille premiers jours",
    policy: "Données",
  },
  ar: {
    school: "المدرسة",
    thousand: "الأيام الألف الأولى",
    policy: "البيانات",
  },
  hassaniya: {
    school: "المدرسة",
    thousand: "الألف يوم اللولين",
    policy: "البيانات",
  },
};

const menu: Record<DocLang, string> = {
  en: "Menu",
  fr: "Menu",
  ar: "القائمة",
  hassaniya: "القائمة",
};

function page(slug: string, copy: PageCopy): PublicPage {
  return { slug, ...copy };
}

function section(
  id: string,
  slug: string,
  label: string,
  body: PageCopy,
  pages: PublicPage[],
): PublicSection {
  return {
    id,
    slug,
    label,
    summary: body.summary,
    paragraphs: body.paragraphs,
    pages,
    images: body.images,
    link: body.link,
  };
}

export function publicDocs(lang: DocLang): PublicSection[] {
  const name = labels[lang];
  return [
    section("school", "school", name.school, school[lang], []),
    section("thousand", "thousand-days", name.thousand, thousand[lang], [page("guide", guide[lang])]),
    section("policy", "data", name.policy, data[lang], [
      page("privacy", privacy[lang]),
      page("terms", terms[lang]),
    ]),
  ];
}

export function publicPages(lang: DocLang): PublicPage[] {
  return publicDocs(lang).flatMap((item) => [
    page(item.slug, {
      title: item.label,
      summary: item.summary,
      paragraphs: item.paragraphs,
      images: item.images,
      link: item.link,
    }),
    ...item.pages,
  ]);
}

export function publicPage(lang: DocLang, slug: string): PublicPage | undefined {
  return publicPages(lang).find((item) => item.slug === slug);
}

export function neighborPublic(lang: DocLang, slug: string): { previous?: PublicPage; next?: PublicPage } {
  const pages = publicPages(lang);
  const index = pages.findIndex((item) => item.slug === slug);
  return {
    previous: index > 0 ? pages[index - 1] : undefined,
    next: index >= 0 && index < pages.length - 1 ? pages[index + 1] : undefined,
  };
}

export const publicSlugs = ["school", "thousand-days", "guide", "data", "privacy", "terms"] as const;

export function docsMenuLabel(lang: DocLang): string {
  return menu[lang];
}

export function policyLinks(lang: DocLang): { privacy: string; terms: string } {
  if (lang === "fr") return { privacy: "Confidentialité", terms: "Conditions" };
  if (lang === "ar" || lang === "hassaniya") return { privacy: "الخصوصية", terms: "الشروط" };
  return { privacy: "Privacy", terms: "Terms" };
}
