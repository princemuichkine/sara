/** Scripted chats for the homepage demo. Invented questions, public places, no dose. */

const chme = {
  tel: "+22222072943",
  phone: "+222 22 07 29 43",
  lat: 18.097543,
  lng: -15.958353,
  href: "https://www.chme.mr/",
};

const chn = {
  tel: "+22245257261",
  phone: "+222 45 25 72 61",
  lat: 18.087523,
  lng: -15.987188,
  href: "https://www.chn.mr/",
};

const hospital = {
  hassaniya: {
    kicker: "مستشفى عمومي في نواكشوط",
    lead: "للأم والطفل الصغير. المركز ولا باب المستشفى يقرر. سارا ما تختار سرير.",
    route: "الطريق",
    call: "اتصلي",
    places: [
      {
        name: "المركز الاستشفائي للأم والطفل",
        place: "كصر، نواكشوط. كارفر ولد ماحسار.",
        note: "مستشفى عمومي للأم والطفل.",
        ...chme,
      },
      {
        name: "المركز الاستشفائي الوطني",
        place: "شارع جمال عبد الناصر، نواكشوط.",
        note: "المستشفى الوطني العمومي، لكل التخصصات.",
        ...chn,
      },
    ],
  },
  ar: {
    kicker: "مستشفى عمومي في نواكشوط",
    lead: "للأم والطفل الصغير. المركز أو باب المستشفى يقرّر. سارا لا تختار سريراً.",
    route: "الطريق",
    call: "اتصلي",
    places: [
      {
        name: "المركز الاستشفائي للأم والطفل",
        place: "كصر، نواكشوط. كارفر ولد ماحسار.",
        note: "مستشفى عمومي للأم والطفل.",
        ...chme,
      },
      {
        name: "المركز الاستشفائي الوطني",
        place: "شارع جمال عبد الناصر، نواكشوط.",
        note: "المستشفى الوطني العمومي.",
        ...chn,
      },
    ],
  },
  fr: {
    kicker: "Hôpital public à Nouakchott",
    lead: "Pour une mère et un petit enfant. Le poste, ou la porte de l'hôpital, décide. Sara ne choisit pas un lit.",
    route: "Itinéraire",
    call: "Appeler",
    places: [
      {
        name: "Centre hospitalier mère-enfant",
        place: "Ksar, Nouakchott. Carrefour Ould Mah-Kssar.",
        note: "Hôpital public pour la mère et l'enfant.",
        ...chme,
      },
      {
        name: "Centre hospitalier national",
        place: "Avenue Gamal Abdel Nasser, Nouakchott.",
        note: "L'hôpital national public.",
        ...chn,
      },
    ],
  },
  en: {
    kicker: "A public hospital in Nouakchott",
    lead: "For a mother and a small child. The health post, or the hospital door, decides. Sara does not choose a bed.",
    route: "Directions",
    call: "Call",
    places: [
      {
        name: "Mother and Child Hospital",
        place: "Ksar, Nouakchott. Carrefour Ould Mah-Kssar.",
        note: "Public hospital for mothers and children.",
        ...chme,
      },
      {
        name: "National Hospital Centre",
        place: "Avenue Gamal Abdel Nasser, Nouakchott.",
        note: "The public national hospital.",
        ...chn,
      },
    ],
  },
};

const vaccine = {
  hassaniya: {
    kicker: "اللقاح المذكور",
    name: "السداسي",
    plain: "حقنة واحدة تغطي ستة أمراض، باش الطفل ياخذ وخزات أقل.",
    covers: [
      ["الدفتيريا", "مرض في الحلق يقدر يسكّر النفس."],
      ["الكزاز", "يشدّ العضلات."],
      ["السعال الديكي", "سعال يطول."],
      ["التهاب الكبد ب", "مرض في الكبد."],
      ["المستدمية", "مرض في الصدر ولا الدماغ عند الرضّع."],
      ["شلل الأطفال", "يقدر يوقف المشي."],
    ],
    earlierKicker: "اللي عادة مكتوب من الولادة",
    earlier: [
      ["بي سي جي", "يعاون ضد الشكل الخطير من السل."],
      ["قطرات الشلل", "تعاون ضد شلل الأطفال."],
    ],
    foot: "المركز يأكد التواريخ على الكارنيه. سارا ما تعطي جرعة.",
  },
  ar: {
    kicker: "اللقاح المذكور",
    name: "اللقاح السداسي",
    plain: "حقنة واحدة تغطي ستة أمراض، فيأخذ الطفل وخزات أقل.",
    covers: [
      ["الخناق", "مرض في الحلق قد يضيّق النفس."],
      ["الكزاز", "يشدّ العضلات."],
      ["السعال الديكي", "سعال يطول."],
      ["التهاب الكبد ب", "مرض في الكبد."],
      ["المستدمية النزلية", "مرض في الصدر أو الدماغ عند الرضّع."],
      ["شلل الأطفال", "قد يوقف المشي."],
    ],
    earlierKicker: "ما يُكتب عادة منذ الولادة",
    earlier: [
      ["بي سي جي", "يساعد ضد الشكل الخطير من السل."],
      ["قطرات شلل الأطفال", "تساعد ضد الشلل."],
    ],
    foot: "المركز يؤكّد التواريخ في الدفتر. سارا لا تعطي جرعة.",
  },
  fr: {
    kicker: "Le vaccin nommé",
    name: "Hexavalent",
    plain: "Une seule piqûre couvre six maladies, pour que l'enfant ait moins d'injections.",
    covers: [
      ["Diphtérie", "Une maladie de la gorge qui peut fermer le souffle."],
      ["Tétanos", "Il raidit les muscles."],
      ["Coqueluche", "Une toux qui dure."],
      ["Hépatite B", "Une maladie du foie."],
      ["Hib", "Une maladie du poumon ou du cerveau chez le nourrisson."],
      ["Polio", "Elle peut empêcher un enfant de marcher."],
    ],
    earlierKicker: "Déjà sur le carnet, d'habitude, depuis la naissance",
    earlier: [
      ["BCG", "Aide contre la forme grave de la tuberculose."],
      ["Gouttes contre la polio", "Aident contre la polio."],
    ],
    foot: "Le centre confirme les dates sur le carnet. Sara ne donne pas de dose.",
  },
  en: {
    kicker: "The vaccine she named",
    name: "Hexavalent",
    plain: "One injection covers six illnesses, so the child has fewer shots.",
    covers: [
      ["Diphtheria", "A throat illness that can close the breath."],
      ["Tetanus", "It locks the muscles."],
      ["Whooping cough", "A cough that goes on."],
      ["Hepatitis B", "A liver illness."],
      ["Hib", "A chest or brain illness in babies."],
      ["Polio", "It can stop a child from walking."],
    ],
    earlierKicker: "Usually already on the card, from birth",
    earlier: [
      ["BCG", "Helps against the serious form of tuberculosis."],
      ["Polio drops", "Help against polio."],
    ],
    foot: "The health post confirms the dates on the card. Sara does not give a dose.",
  },
};

const chrome = {
  hassaniya: { chats: "المحادثات", mute: "سكّتي الصوت", unmute: "رجّعي الصوت", open: "الموقع" },
  ar: { chats: "المحادثات", mute: "اكتمي الصوت", unmute: "أعيدي الصوت", open: "الموقع" },
  fr: { chats: "Discussions", mute: "Couper le son", unmute: "Remettre le son", open: "Le site" },
  en: { chats: "Chats", mute: "Mute", unmute: "Unmute", open: "Website" },
};

const threads = {
  hassaniya: [
    {
      id: "fever",
      title: "سخانة",
      blurb: "ما يرضع من امبارح",
      lines: [
        { from: "mother", text: "السلام عليكم. الطفل سخون من امبارح، وما يرضع، وبدنه رخو." },
        {
          from: "sara",
          text: "طفل سخون وما يرضع يحتاج المركز دابا. إذا المركز مسكّر، امشي للمستشفى. هاذي ما هي تشخيص.",
          urgent: true,
        },
        { from: "mother", text: "شنو المستشفى في نواكشوط اللي ياخذ طفل صغير؟" },
        {
          from: "sara",
          text: "للأم والطفل الصغير، المستشفى العمومي هو المركز الاستشفائي للأم والطفل، في كصر. المستشفى الوطني هو الباب العمومي الثاني. المركز ولا باب المستشفى يقرر. سارا ما تختار سرير.",
          card: "hospital",
        },
      ],
    },
    {
      id: "vaccine",
      title: "اللقاح",
      blurb: "حقنة السداسي",
      lines: [
        { from: "mother", text: "الممرضة قالت الحقنة الجاية هي السداسي. شنو يدير؟ الطفل عندو عشرة أسابيع." },
        {
          from: "sara",
          text: "حقنة واحدة تغطي ستة أمراض، باش الوخزات يكونو أقل. سارا ما تعطي الجرعة. المركز يكتبها على الكارنيه.",
          card: "vaccine",
        },
        { from: "mother", text: "بكى كثير بعد الحقنة اللي فاتت." },
        {
          from: "sara",
          text: "البكا بعد الحقنة معروف. إذا سخّن، ولا بدنو رخو، ولا ما يرضع، امشي للمركز في نفس اليوم. ما تبطلي الزيارة الجاية بسبب هاذ الشاشة.",
        },
      ],
    },
    {
      id: "feed",
      title: "الرضاعة",
      blurb: "يرضع أقل",
      lines: [
        { from: "mother", text: "عندو خمسة شهور. يرضع أقل من الجمعة اللي فاتت، والحليب نحسو قلّ." },
        {
          from: "sara",
          text: "الحليب باقي أكلو في خمسة شهور. طفل يرضع أقل بكثير من العادة يحتاج المركز في نفس اليوم. سارا ما تعطي وصفة حليب ثاني.",
        },
        { from: "mother", text: "نقدر نبدا العصيدة؟" },
        {
          from: "sara",
          text: "ما من هاذ الشاشة. اسألي المركز شنو تبداي ومتى. جيبي الكارنيه.",
        },
      ],
    },
  ],
  ar: [
    {
      id: "fever",
      title: "حرارة",
      blurb: "لا يرضع منذ أمس",
      lines: [
        { from: "mother", text: "السلام عليكم. الطفل ساخن منذ أمس، ولا يرضع، وجسمه رخو." },
        {
          from: "sara",
          text: "طفل ساخن لا يرضع يحتاج المركز الآن. إذا كان المركز مغلقاً، اذهبي إلى المستشفى. هذا ليس تشخيصاً.",
          urgent: true,
        },
        { from: "mother", text: "أي مستشفى في نواكشوط يستقبل طفلاً صغيراً؟" },
        {
          from: "sara",
          text: "للأم والطفل الصغير، المستشفى العمومي هو المركز الاستشفائي للأم والطفل في كصر. المستشفى الوطني باب عمومي آخر. المركز أو باب المستشفى يقرّر. سارا لا تختار سريراً.",
          card: "hospital",
        },
      ],
    },
    {
      id: "vaccine",
      title: "اللقاح",
      blurb: "الحقنة السداسية",
      lines: [
        { from: "mother", text: "قالت الممرضة إن الحقنة القادمة سداسية. ماذا تفعل؟ عمره عشرة أسابيع." },
        {
          from: "sara",
          text: "حقنة واحدة تغطي ستة أمراض، فيأخذ وخزات أقل. سارا لا تعطي الجرعة. المركز يكتبها في الدفتر.",
          card: "vaccine",
        },
        { from: "mother", text: "بكى كثيراً بعد الحقنة السابقة." },
        {
          from: "sara",
          text: "البكاء بعد الحقنة معروف. إذا سخن، أو ارتخى جسمه، أو توقف عن الرضاعة، اذهبي إلى المركز في اليوم نفسه. لا تلغي الزيارة القادمة بسبب هذه الشاشة.",
        },
      ],
    },
    {
      id: "feed",
      title: "الرضاعة",
      blurb: "يرضع أقل",
      lines: [
        { from: "mother", text: "عمره خمسة أشهر. يرضع أقل من الأسبوع الماضي، وأحس أن الحليب قلّ." },
        {
          from: "sara",
          text: "الحليب ما زال طعامه في خمسة أشهر. طفل يرضع أقل بكثير من عادته يحتاج المركز في اليوم نفسه. سارا لا تعطي وصفة لحليب آخر.",
        },
        { from: "mother", text: "هل أبدأ العصيدة؟" },
        {
          from: "sara",
          text: "ليس من هذه الشاشة. اسألي المركز ماذا تبدأين ومتى. أحضري الدفتر.",
        },
      ],
    },
  ],
  fr: [
    {
      id: "fever",
      title: "Fièvre",
      blurb: "Il ne tête plus",
      lines: [
        { from: "mother", text: "Bonjour. Il est chaud depuis hier, il ne tête plus, et son corps est mou." },
        {
          from: "sara",
          text: "Un bébé chaud qui ne tête plus a besoin du poste maintenant. Si le poste est fermé, allez à l'hôpital. Ce n'est pas un diagnostic.",
          urgent: true,
        },
        { from: "mother", text: "Quel hôpital à Nouakchott prend un petit enfant ?" },
        {
          from: "sara",
          text: "Pour une mère et un petit enfant, l'hôpital public est le Centre hospitalier mère-enfant, à Ksar. L'hôpital national est l'autre porte publique. Le poste, ou la porte de l'hôpital, décide. Je ne choisis pas un lit.",
          card: "hospital",
        },
      ],
    },
    {
      id: "vaccine",
      title: "Vaccin",
      blurb: "L'hexavalent",
      lines: [
        { from: "mother", text: "L'infirmière a dit que la prochaine piqûre est l'hexavalent. À quoi ça sert ? Il a dix semaines." },
        {
          from: "sara",
          text: "C'est une seule piqûre qui couvre six maladies, pour moins d'injections. Je ne donne pas la dose. Le centre l'écrit sur le carnet.",
          card: "vaccine",
        },
        { from: "mother", text: "Il a beaucoup pleuré après la dernière." },
        {
          from: "sara",
          text: "Pleurer après une piqûre est courant. S'il est chaud, mou, ou s'il ne tête plus, allez au poste le jour même. Ne sautez pas la prochaine visite à cause de cet écran.",
        },
      ],
    },
    {
      id: "feed",
      title: "Tétée",
      blurb: "Il tête moins",
      lines: [
        { from: "mother", text: "Il a cinq mois. Il tête moins que la semaine dernière, et j'ai l'impression d'avoir moins de lait." },
        {
          from: "sara",
          text: "Le lait est encore son aliment à cinq mois. Un bébé qui tête beaucoup moins que d'habitude a besoin du poste le jour même. Je ne donne pas de recette d'un autre lait.",
        },
        { from: "mother", text: "Je peux commencer la bouillie ?" },
        {
          from: "sara",
          text: "Pas depuis cet écran. Demandez au poste quoi commencer, et quand. Apportez le carnet.",
        },
      ],
    },
  ],
  en: [
    {
      id: "fever",
      title: "Fever",
      blurb: "He will not feed",
      lines: [
        { from: "mother", text: "Hello. He has been hot since yesterday, he will not feed, and his body is limp." },
        {
          from: "sara",
          text: "A hot baby who will not feed needs the health post now. If the post is closed, go to the hospital. This is not a diagnosis.",
          urgent: true,
        },
        { from: "mother", text: "Which hospital in Nouakchott takes a small child?" },
        {
          from: "sara",
          text: "For a mother and a small child, the public hospital is the Mother and Child Hospital, in Ksar. The national hospital is the other public door. The health post, or the hospital door, decides. I do not choose a bed.",
          card: "hospital",
        },
      ],
    },
    {
      id: "vaccine",
      title: "Vaccine",
      blurb: "The hexavalent",
      lines: [
        { from: "mother", text: "The nurse said the next injection is the hexavalent. What does it do? He is ten weeks old." },
        {
          from: "sara",
          text: "It is one injection that covers six illnesses, so he has fewer shots. I do not give the dose. The health post writes it on the card.",
          card: "vaccine",
        },
        { from: "mother", text: "He cried a lot after the last one." },
        {
          from: "sara",
          text: "Crying after an injection is common. If he is hot, limp, or will not feed, go to the post the same day. Do not skip the next visit because of this screen.",
        },
      ],
    },
    {
      id: "feed",
      title: "Feeding",
      blurb: "He feeds less",
      lines: [
        { from: "mother", text: "He is five months. He feeds less than last week, and my milk feels like less." },
        {
          from: "sara",
          text: "Milk is still his food at five months. A baby who feeds much less than usual needs the health post the same day. I do not give a recipe for other milk.",
        },
        { from: "mother", text: "Can I start porridge?" },
        {
          from: "sara",
          text: "Not from this screen. Ask the post what to start, and when. Bring the card.",
        },
      ],
    },
  ],
};

export function demoThreads(lang) {
  return threads[lang] ?? threads.en;
}

export function demoChrome(lang) {
  return chrome[lang] ?? chrome.en;
}

export function hospitalCopy(lang) {
  return hospital[lang] ?? hospital.en;
}

export function vaccineCopy(lang) {
  return vaccine[lang] ?? vaccine.en;
}
