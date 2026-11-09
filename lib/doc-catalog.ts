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
  pin?: PublicLink;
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
  pin?: PublicLink;
};

type PageCopy = Omit<PublicPage, "slug">;

const school: Record<DocLang, PageCopy> = {
  en: {
    title: "The nursery",
    summary: "École Maternelle Sara is a nursery in Cité Plage, Nouakchott.",
    paragraphs: [
      "Sara is the name of this assistant, and the name of a nursery the association runs.",
      "École Maternelle Sara is in Cité Plage, Nouakchott, across from Épicerie Malika. It takes children from six months to one year, and a family can enrol all year.",
      "The nursery's TikTok is @ecole.sara2.",
      "This page does not give a phone number. The numbers written on the TikTok do not match each other.",
      "It does not publish class lists, fees, or family records.",
    ],
    images: [
      { src: "/school/kid1.png", alt: "A child at École Maternelle Sara" },
      { src: "/school/tiktok/02.jpg", alt: "Children at École Maternelle Sara" },
      { src: "/school/tiktok/03.jpg", alt: "The nursery playground" },
      { src: "/school/tiktok/04.jpg", alt: "A class at École Maternelle Sara" },
      { src: "/school/tiktok/05.jpg", alt: "Children playing at the nursery" },
      { src: "/school/tiktok/07.jpg", alt: "Learning at École Maternelle Sara" },
      { src: "/school/tiktok/08.jpg", alt: "The nursery day" },
    ],
    link: { href: "https://www.tiktok.com/@ecole.sara2", label: "TikTok · @ecole.sara2" },
    pin: {
      href: "https://www.google.com/maps/search/?api=1&query=Cit%C3%A9%20Plage%20%C3%89picerie%20Malika%20Nouakchott",
      label: "Cité Plage, across from Épicerie Malika",
    },
  },
  fr: {
    title: "La crèche",
    summary: "L'École Maternelle Sara est une crèche à Cité Plage, Nouakchott.",
    paragraphs: [
      "Sara est le nom de cette assistante, et le nom d'une crèche que l'association tient.",
      "L'École Maternelle Sara est à Cité Plage, Nouakchott, en face de l'Épicerie Malika. Elle accueille les enfants de six mois à un an, et l'inscription est ouverte toute l'année.",
      "Le TikTok de la crèche est @ecole.sara2.",
      "Cette page ne donne pas de numéro. Les numéros écrits sur le TikTok ne sont pas les mêmes.",
      "Elle ne publie ni listes de classes, ni frais, ni dossiers de familles.",
    ],
    images: [
      { src: "/school/kid1.png", alt: "Un enfant de l'École Maternelle Sara" },
      { src: "/school/tiktok/02.jpg", alt: "Les enfants de l'École Maternelle Sara" },
      { src: "/school/tiktok/03.jpg", alt: "La cour de la crèche" },
      { src: "/school/tiktok/04.jpg", alt: "Une classe de l'École Maternelle Sara" },
      { src: "/school/tiktok/05.jpg", alt: "Les enfants jouent à la crèche" },
      { src: "/school/tiktok/07.jpg", alt: "Apprentissage à l'École Maternelle Sara" },
      { src: "/school/tiktok/08.jpg", alt: "La journée à la crèche" },
    ],
    link: { href: "https://www.tiktok.com/@ecole.sara2", label: "TikTok · @ecole.sara2" },
    pin: {
      href: "https://www.google.com/maps/search/?api=1&query=Cit%C3%A9%20Plage%20%C3%89picerie%20Malika%20Nouakchott",
      label: "Cité Plage, en face de l'Épicerie Malika",
    },
  },
  ar: {
    title: "الحضانة",
    summary: "حضانة سارا في سيتي بلاج، نواكشوط.",
    paragraphs: [
      "سارا اسم هذه المساعدة، واسم حضانة تديرها الجمعية.",
      "حضانة سارا في سيتي بلاج بنواكشوط، مقابل إبيسري ماليكا. تستقبل الأطفال من ستة أشهر إلى سنة، والتسجيل مفتوح طوال السنة.",
      "حساب الحضانة على تيك توك هو @ecole.sara2.",
      "هذه الصفحة لا تعطي رقم هاتف. الأرقام المكتوبة على تيك توك لا تتفق.",
      "لا تنشر قوائم الأقسام ولا الرسوم ولا ملفات العائلات.",
    ],
    images: [
      { src: "/school/kid1.png", alt: "طفل في حضانة سارا" },
      { src: "/school/tiktok/02.jpg", alt: "أطفال حضانة سارا" },
      { src: "/school/tiktok/03.jpg", alt: "ساحة الحضانة" },
      { src: "/school/tiktok/04.jpg", alt: "قسم في حضانة سارا" },
      { src: "/school/tiktok/05.jpg", alt: "الأطفال يلعبون في الحضانة" },
      { src: "/school/tiktok/07.jpg", alt: "التعلّم في حضانة سارا" },
      { src: "/school/tiktok/08.jpg", alt: "يوم في الحضانة" },
    ],
    link: { href: "https://www.tiktok.com/@ecole.sara2", label: "تيك توك · @ecole.sara2" },
    pin: {
      href: "https://www.google.com/maps/search/?api=1&query=Cit%C3%A9%20Plage%20%C3%89picerie%20Malika%20Nouakchott",
      label: "سيتي بلاج، مقابل إبيسري ماليكا",
    },
  },
  hassaniya: {
    title: "الحضانة",
    summary: "سارا بعدا حضانة في سيتي بلاج، نواكشوط.",
    paragraphs: [
      "سارا اسم هاذي المساعدة، واسم حضانة عند الجمعية.",
      "حضانة سارا في سيتي بلاج، قدام إبيسري ماليكا. تقبل الأطفال من ستة شهور حتى عام، والتسجيل طول العام.",
      "التيك توك تاع الحضانة هو @ecole.sara2.",
      "هاذ الصفحة ما تعطي رقم. الأرقام في التيك توك ما هي متطابقة.",
      "ما تنشر لوائح الأقسام ولا الرسوم ولا ملفات العائلات.",
    ],
    images: [
      { src: "/school/kid1.png", alt: "طفل في حضانة سارا" },
      { src: "/school/tiktok/02.jpg", alt: "أطفال حضانة سارا" },
      { src: "/school/tiktok/03.jpg", alt: "ساحة الحضانة" },
      { src: "/school/tiktok/04.jpg", alt: "قسم في حضانة سارا" },
      { src: "/school/tiktok/05.jpg", alt: "الأطفال يلعبون في الحضانة" },
      { src: "/school/tiktok/07.jpg", alt: "التعلّم في حضانة سارا" },
      { src: "/school/tiktok/08.jpg", alt: "يوم في الحضانة" },
    ],
    link: { href: "https://www.tiktok.com/@ecole.sara2", label: "تيك توك · @ecole.sara2" },
    pin: {
      href: "https://www.google.com/maps/search/?api=1&query=Cit%C3%A9%20Plage%20%C3%89picerie%20Malika%20Nouakchott",
      label: "سيتي بلاج، قدام إبيسري ماليكا",
    },
  },
};

const thousand: Record<DocLang, PageCopy> = {
  en: {
    title: "The project",
    summary: "A free guide, from pregnancy to age two.",
    paragraphs: [
      "The first thousand days run from pregnancy to a child's second birthday.",
      "A mother in Mauritania can ask Sara in Hassaniya, Arabic, French, or English.",
      "Sara says when to go to the health post. She does not diagnose, and she does not give medicine.",
      "The answer is free.",
    ],
  },
  fr: {
    title: "Le projet",
    summary: "Un guide gratuit, de la grossesse à deux ans.",
    paragraphs: [
      "Les mille premiers jours vont de la grossesse au deuxième anniversaire de l'enfant.",
      "Une mère en Mauritanie peut demander à Sara en hassaniya, en arabe, en français ou en anglais.",
      "Sara dit quand aller au poste de santé. Elle ne diagnostique pas et ne donne pas de médicament.",
      "La réponse est gratuite.",
    ],
  },
  ar: {
    title: "المشروع",
    summary: "دليل مجاني، من الحمل حتى عامين.",
    paragraphs: [
      "الأيام الألف الأولى تمتد من الحمل حتى يبلغ الطفل عامين.",
      "الأم في موريتانيا تسأل سارا بالحسانية أو العربية أو الفرنسية أو الإنجليزية.",
      "سارا تقول متى الذهاب إلى المركز الصحي. لا تشخّص ولا تصف دواء.",
      "الجواب مجاني.",
    ],
  },
  hassaniya: {
    title: "المشروع",
    summary: "دليل بلاش فلوس، من الحمل حتى عامين.",
    paragraphs: [
      "الألف يوم اللولين من الحمل حتى يكمل الطفل عامين.",
      "الأم في موريتانيا تسأل سارا بالحسانية ولا بالعربية ولا بالفرنسية ولا بالإنجليزية.",
      "سارا تقول امتى تمشي للمركز. ما تشخّص وما تعطي دواء.",
      "الجواب بلاش فلوس.",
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
      "Sara is not a clinic and not a medical record.",
    ],
  },
  fr: {
    title: "Ce que nous gardons",
    summary: "Ce site ne garde pas de dossier sur la mère.",
    paragraphs: [
      "Une question sert à répondre. Ce site ne l'enregistre pas comme un dossier sur elle.",
      "Le micro s'ouvre seulement quand elle appuie, et il se ferme quand elle arrête ou quitte la page.",
      "Sara n'est pas un cabinet et n'est pas un dossier médical.",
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
    summary: "How to ask Sara.",
    paragraphs: [
      "Write in the box on the home page, or press the microphone and speak.",
      "Ask for help in Hassaniya, Arabic, French, or English. She answers in the language you chose.",
      "She helps with pregnancy, feeding, and vaccines through the first thousand days of a child's life, and she says when to go to the health post.",
      "She is built to rest on Mauritania's public services: civil registration, procedures, and the health post. She does not sign in yet.",
      "She does not diagnose and she does not give medicine. If the baby is unwell, go to the health post.",
    ],
  },
  fr: {
    title: "Guide",
    summary: "Comment demander à Sara.",
    paragraphs: [
      "Écrivez dans le champ de la page d'accueil, ou appuyez sur le micro et parlez.",
      "Demandez de l'aide en hassaniya, en arabe, en français ou en anglais. Elle répond dans la langue choisie.",
      "Elle aide pour la grossesse, l'alimentation et les vaccins pendant les mille premiers jours de l'enfant, et elle dit quand aller au poste de santé.",
      "Elle est faite pour s'appuyer sur les services publics de Mauritanie : l'état civil, les démarches et le poste de santé. Elle ne s'y connecte pas encore.",
      "Elle ne diagnostique pas et ne donne pas de médicament. Si l'enfant va mal, allez au poste de santé.",
    ],
  },
  ar: {
    title: "الدليل",
    summary: "كيف تسألين سارا.",
    paragraphs: [
      "اكتبي في مربع الصفحة الأولى، أو اضغطي الميكروفون وتكلمي.",
      "اطلبي المساعدة بالحسانية أو العربية أو الفرنسية أو الإنجليزية. تجيب باللغة التي اخترتها.",
      "تساعد في الحمل والرضاعة واللقاحات خلال الأيام الألف الأولى من عمر الطفل، وتقول متى الذهاب إلى المركز الصحي.",
      "هي مبنية لتعتمد على الخدمات العمومية في موريتانيا: الحالة المدنية، والإجراءات، والمركز الصحي. لا تسجّل الدخول بعد.",
      "لا تشخّص ولا تصف دواء. إذا كان الطفل معتلاً، اذهبي إلى المركز الصحي.",
    ],
  },
  hassaniya: {
    title: "الدليل",
    summary: "كيف تسألي سارا.",
    paragraphs: [
      "اكتبي في مربع الصفحة الأولى، ولا اضغطي المايك وهدرّي.",
      "اسألي عون بالحسانية ولا بالعربية ولا بالفرنسية ولا بالإنجليزية. تجاوب باللغة اللي اخترتي.",
      "تعاون في الحمل والرضاعة والتلقيح في الألف يوم اللولين تاع الطفل، وتقول امتى تمشي للمركز.",
      "مبنية على الخدمات العمومية في موريتانيا: الأوراق المدنية، والإجراءات، والمركز. ما تدخل فيهم بعد.",
      "ما تشخّص وما تعطي دواء. إلى كان الطفل مريض، سيري للمركز.",
    ],
  },
};

const privacy: Record<DocLang, PageCopy> = {
  en: {
    title: "Privacy",
    summary: "What happens to a question.",
    paragraphs: [
      "Sara does not keep a file on you. The question is used to answer, and this site does not save the conversation.",
      "The language you pick stays on this device.",
      "The microphone opens only when you press it, and it closes when you stop or leave the page.",
      "Do not type a real name, a phone number, or a national identity number. Sara does not need them.",
    ],
  },
  fr: {
    title: "Confidentialité",
    summary: "Ce qui arrive à une question.",
    paragraphs: [
      "Sara ne garde pas de dossier sur vous. La question sert à répondre, et ce site n'enregistre pas la conversation.",
      "La langue choisie reste sur cet appareil.",
      "Le micro s'ouvre seulement quand vous appuyez, et il se ferme quand vous arrêtez ou quittez la page.",
      "N'écrivez pas un vrai nom, un numéro de téléphone, ni un numéro d'identité nationale. Sara n'en a pas besoin.",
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
    summary: "What you can expect from Sara.",
    paragraphs: [
      "Sara is a free AI assistant. Using it costs nothing.",
      "She helps with pregnancy, feeding, and vaccines through the first thousand days. She is not a clinic.",
      "She does not diagnose and she does not give medicine. If someone is unwell, go to the health post. Do not wait because of a screen.",
      "She is built to rest on Mauritania's public services: civil registration, procedures, and the health post. She does not open those accounts for you.",
    ],
  },
  fr: {
    title: "Conditions",
    summary: "Ce que vous pouvez attendre de Sara.",
    paragraphs: [
      "Sara est une assistante d'intelligence artificielle, gratuite. L'utiliser ne coûte rien.",
      "Elle aide pour la grossesse, l'alimentation et les vaccins pendant les mille premiers jours. Ce n'est pas un cabinet.",
      "Elle ne diagnostique pas et ne donne pas de médicament. Si quelqu'un va mal, allez au poste de santé. N'attendez pas à cause d'un écran.",
      "Elle est faite pour s'appuyer sur les services publics de Mauritanie : l'état civil, les démarches et le poste de santé. Elle n'ouvre pas ces comptes à votre place.",
    ],
  },
  ar: {
    title: "الشروط",
    summary: "ماذا تنتظرين من سارا.",
    paragraphs: [
      "سارا مساعدة ذكاء اصطناعي مجانية. استخدامها لا يكلّف شيئاً.",
      "تساعد في الحمل والرضاعة واللقاحات خلال الأيام الألف الأولى. ليست عيادة.",
      "لا تشخّص ولا تصف دواء. إذا كان أحد معتلاً، اذهبي إلى المركز الصحي. لا تنتظري بسبب شاشة.",
      "هي مبنية لتعتمد على الخدمات العمومية في موريتانيا: الحالة المدنية، والإجراءات، والمركز الصحي. لا تفتح هذه الحسابات عنك.",
    ],
  },
  hassaniya: {
    title: "الشروط",
    summary: "شنو تستني من سارا.",
    paragraphs: [
      "سارا مساعدة ذكاء اصطناعي بلاش فلوس. استخدامها ما يكلّف.",
      "تعاون في الحمل والرضاعة والتلقيح في الألف يوم اللولين. ما هي عيادة.",
      "ما تشخّص وما تعطي دواء. إلى كان واحد مريض، سيري للمركز. ما تستني بسبب شاشة.",
      "مبنية على الخدمات العمومية في موريتانيا: الأوراق المدنية، والإجراءات، والمركز. ما تحل الحسابات بدالك.",
    ],
  },
};

const labels: Record<DocLang, Record<"school" | "thousand" | "policy", string>> = {
  en: {
    school: "Nursery",
    thousand: "First thousand days",
    policy: "Data",
  },
  fr: {
    school: "Crèche",
    thousand: "Mille premiers jours",
    policy: "Données",
  },
  ar: {
    school: "الحضانة",
    thousand: "الأيام الألف الأولى",
    policy: "البيانات",
  },
  hassaniya: {
    school: "الحضانة",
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
    pin: body.pin,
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
      pin: item.pin,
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
