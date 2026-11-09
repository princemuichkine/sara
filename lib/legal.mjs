const updated = {
  hassaniya: "4 نوفمبر 2026",
  ar: "4 نوفمبر 2026",
  fr: "4 novembre 2026",
  en: "4 November 2026",
};

export const legal = {
  en: {
    privacy: {
      title: "Privacy",
      sections: [
        {
          heading: `Notice · ${updated.en}`,
          body: "This notice describes Happy, the assistant for the first thousand days in one commune of Nouakchott. The Mauritanian nonprofit that carries the project is the intended operator. Its confirmed legal name and address are not in this draft, so the notice is not yet adopted and it has not been filed with the Autorité de Protection des Données à caractère Personnel.",
        },
        {
          heading: "The law",
          body: "Personal data in Mauritania is covered by Law No. 2017-020 of 22 July 2017. The authority is the APD (apd.mr). People have rights of information, access, correction, objection, and deletion. This mock-up does not replace a filing with the APD.",
        },
        {
          heading: "What happens to a message",
          body: "When the model is switched on, the words you type, the language, and the short pack Happy is allowed to use go to this project's API and then to OpenAI. We do not put the conversation in a database. We do not keep it after the reply comes back. The language choice and the voice choice stay on your device and nowhere else. When the key is not set, the reply is chosen on the page from the pack and the message is not sent.",
        },
        {
          heading: "You do not pay",
          body: "There is no account, no wallet, and no charge. The project pays OpenAI for each reply and each call. Do not type or say a real name, a phone number, a national identity number, or a real medical story. Happy does not need them.",
        },
        {
          heading: "The model",
          body: "Replies are written by OpenAI models, through the OpenAI API. OpenAI does not use API data to train its models by default, and the request asks it not to store the chat. OpenAI may keep a message for up to 30 days to detect abuse, then deletes it, unless the law requires otherwise. OpenAI processes it in the United States, so the message leaves Mauritania. Before a pilot with real mothers, the nonprofit will ask the APD how this transfer must be declared.",
        },
        {
          heading: "Talking to Happy",
          body: "The microphone opens only when you press it, after your browser asks you. Your voice goes from your browser straight to OpenAI, which listens and answers aloud. Our server only hands your browser a key that expires in ten minutes. It does not receive the audio. The words you said and Happy's answer appear on your screen as text so you can read them again. We do not record or keep the audio or that text. Hanging up, changing language, or closing the page turns the microphone off.",
        },
        {
          heading: "The map",
          body: "The commune page shows Tevragh Zeina on OpenStreetMap. The pin is approximate. It is not the commune's official boundary. The page does not read your location. Your browser loads the map from OpenStreetMap under their terms. We add no tracker.",
        },
        {
          heading: "What is not connected",
          body: "Happy does not connect to Houwiyeti, Khidmaty, or any other national service. No such access has been granted. A request for programmatic access, if one is sent later, will be a separate decision and will be described here before it is used.",
        },
        {
          heading: "Your rights",
          body: "Because this draft does not keep the conversation, there is usually nothing to access or delete after you leave the page. When the nonprofit adopts Happy, it will publish the address for access, correction, and deletion requests under Law No. 2017-020.",
        },
      ],
    },
    terms: {
      title: "Terms",
      sections: [
        {
          heading: `Draft · ${updated.en}`,
          body: "These terms are a draft for the same nonprofit. A lawyer has not adopted them. The English, French, Arabic, and Hassaniya texts are meant to say the same thing. Until a lawyer compares them, do not treat a difference as a change in meaning. The French text is the working text for that comparison.",
        },
        {
          heading: "Happy is not care",
          body: "Happy is an assistant in a mock-up. She does not diagnose, name a medicine, give a dose, book a visit, or choose a hospital. If the mother or the baby is unwell, go to the health post now. A reply can be wrong. Do not delay care because of a screen.",
        },
        {
          heading: "You do not pay",
          body: "Using Happy is free for the person asking, by text and by voice. The project pays OpenAI. There is no purchase on this page.",
        },
        {
          heading: "How a reply is written",
          body: "The model may phrase an answer. Health facts are limited to a short pack. It is instructed not to add a dose, a medicine, a clinic, a phone number, or a vaccination day. If the pack says to go now, the reply must say to go now. If the question is outside the pack, Happy says she does not know. General answers about Nouakchott and Mauritania are marked as general: check them with the office concerned.",
        },
        {
          heading: "Talking to Happy",
          body: "A spoken answer follows the same rules as a written one. Speech can be misheard. If what you said matches a danger sign in the pack, the reviewed warning appears in red on the screen, whatever the voice says. Read it, and go to the health post.",
        },
        {
          heading: "One commune",
          body: "The service is for one commune. The draft partner is the Commune of Tevragh Zeina. The organisation's address confirms the commune. The map is an approximate OpenStreetMap pin, not an official boundary, and not a list of health posts.",
        },
        {
          heading: "No national connection",
          body: "Happy does not sign you into a national service and does not take a national identity number. Connecting to a Mauritanian public API requires written permission from that service. None has been asked or granted through this draft.",
        },
        {
          heading: "The software",
          body: "The software and these documents in the repository are under the Apache License 2.0, for the work made for this project. Pre-existing software and personal data are not included.",
        },
      ],
    },
  },
  fr: {
    privacy: {
      title: "Confidentialité",
      sections: [
        {
          heading: `Notice · ${updated.fr}`,
          body: "Cette notice décrit Happy, l'assistante des mille premiers jours dans une seule commune de Nouakchott. L'association mauritanienne qui porte le projet est l'opératrice prévue. Son nom juridique confirmé et son adresse ne figurent pas dans cette maquette : la notice n'est pas adoptée et elle n'a pas été déposée auprès de l'Autorité de Protection des Données à caractère personnel.",
        },
        {
          heading: "La loi",
          body: "Les données à caractère personnel en Mauritanie relèvent de la loi n° 2017-020 du 22 juillet 2017. L'autorité est l'APD (apd.mr). Les personnes ont des droits d'information, d'accès, de rectification, d'opposition et de suppression. Cette maquette ne remplace pas une formalité auprès de l'APD.",
        },
        {
          heading: "Ce qui arrive à un message",
          body: "Quand le modèle est activé, les mots que vous écrivez, la langue, et le petit dossier que Happy a le droit d'utiliser partent vers l'API de ce projet, puis vers OpenAI. Nous n'écrivons pas la conversation dans une base. Nous ne la gardons pas après le retour de la réponse. Le choix de la langue et celui de la voix restent sur votre appareil. Sans clé, la réponse est choisie sur la page à partir du dossier et le message n'est pas envoyé.",
        },
        {
          heading: "Vous ne payez pas",
          body: "Il n'y a pas de compte, pas de portefeuille et pas de paiement. Le projet paie OpenAI pour chaque réponse et chaque appel. N'écrivez pas et ne dites pas un vrai nom, un numéro de téléphone, un numéro d'identité nationale, ni une vraie histoire médicale. Happy n'en a pas besoin.",
        },
        {
          heading: "Le modèle",
          body: "Les réponses sont écrites par des modèles d'OpenAI, par l'API d'OpenAI. Par défaut, OpenAI n'utilise pas les données de l'API pour entraîner ses modèles, et la demande lui demande de ne pas conserver l'échange. OpenAI peut garder un message jusqu'à 30 jours pour détecter les abus, puis le supprime, sauf obligation légale. OpenAI le traite aux États-Unis : le message sort de Mauritanie. Avant un pilote avec de vraies mères, l'association demandera à l'APD comment déclarer ce transfert.",
        },
        {
          heading: "Parler à Happy",
          body: "Le micro ne s'ouvre que si vous appuyez dessus, après la question de votre navigateur. Votre voix va directement de votre navigateur à OpenAI, qui écoute et répond à voix haute. Notre serveur remet seulement à votre navigateur une clé qui expire en dix minutes. Il ne reçoit pas le son. Ce que vous avez dit et la réponse de Happy s'affichent en texte pour que vous puissiez les relire. Nous n'enregistrons ni le son ni ce texte. Raccrocher, changer de langue ou fermer la page coupe le micro.",
        },
        {
          heading: "La carte",
          body: "La page de la commune montre Tevragh Zeina sur OpenStreetMap. Le repère est approximatif. Ce n'est pas la limite officielle de la commune. La page ne lit pas votre position. Votre navigateur charge la carte depuis OpenStreetMap, selon leurs conditions. Nous n'ajoutons pas de traceur.",
        },
        {
          heading: "Ce qui n'est pas relié",
          body: "Happy ne se connecte ni à Houwiyeti, ni à Khidmaty, ni à un autre service national. Aucun accès de ce type n'a été accordé. Une demande d'accès programmatique, si elle est envoyée plus tard, sera une décision séparée et sera décrite ici avant d'être utilisée.",
        },
        {
          heading: "Vos droits",
          body: "Comme cette maquette ne conserve pas la conversation, il n'y a en général rien à consulter ni à effacer après que vous quittez la page. Quand l'association adoptera Happy, elle publiera l'adresse des demandes d'accès, de rectification et de suppression au titre de la loi n° 2017-020.",
        },
      ],
    },
    terms: {
      title: "Conditions",
      sections: [
        {
          heading: `Maquette · ${updated.fr}`,
          body: "Ces conditions sont une maquette pour la même association. Un juriste ne les a pas adoptées. Les textes anglais, français, arabe et hassaniya sont censés dire la même chose. Tant qu'un juriste ne les a pas comparés, une différence de formulation n'est pas un changement de sens. Le texte français est le texte de travail pour cette comparaison.",
        },
        {
          heading: "Happy n'est pas un soin",
          body: "Happy est une assistante dans une maquette. Elle ne diagnostique pas, ne nomme pas de médicament, ne donne pas de dose, ne prend pas de rendez-vous et ne choisit pas d'hôpital. Si la mère ou le bébé va mal, allez au centre de santé maintenant. Une réponse peut être fausse. Ne retardez pas un soin à cause d'un écran.",
        },
        {
          heading: "Vous ne payez pas",
          body: "L'usage est gratuit pour la personne qui demande, à l'écrit comme à la voix. Le projet paie OpenAI. Il n'y a pas d'achat sur cette page.",
        },
        {
          heading: "Comment une réponse est écrite",
          body: "Le modèle peut formuler une réponse. Les faits de santé sont limités à un petit dossier. Il a pour instruction de ne pas ajouter de dose, de médicament, de centre, de numéro ou de jour de vaccination. Si le dossier dit de partir maintenant, la réponse doit le dire. Si la question est hors du dossier, Happy dit qu'elle ne sait pas. Les réponses générales sur Nouakchott et la Mauritanie sont présentées comme générales : vérifiez-les auprès du service concerné.",
        },
        {
          heading: "Parler à Happy",
          body: "Une réponse parlée suit les mêmes règles qu'une réponse écrite. La parole peut être mal comprise. Si ce que vous avez dit correspond à un signe de danger du dossier, l'avertissement relu s'affiche en rouge à l'écran, quoi que dise la voix. Lisez-le, et allez au centre de santé.",
        },
        {
          heading: "Une commune",
          body: "Le service est pour une commune. Le partenaire prévu est la Commune de Tevragh Zeina. L'adresse de l'organisation confirme la commune. La carte est un repère approximatif OpenStreetMap, pas une limite officielle, et pas une liste de centres.",
        },
        {
          heading: "Pas de connexion nationale",
          body: "Happy ne vous connecte pas à un service national et ne prend pas de numéro d'identité nationale. Relier une API publique mauritanienne demande une autorisation écrite de ce service. Aucune n'a été demandée ni accordée par cette maquette.",
        },
        {
          heading: "Le logiciel",
          body: "Le logiciel et ces documents dans le dépôt sont sous la licence Apache 2.0, pour le travail fait pour ce projet. Un logiciel préexistant et les données personnelles n'y sont pas inclus.",
        },
      ],
    },
  },
  ar: {
    privacy: {
      title: "الخصوصية",
      sections: [
        {
          heading: `إشعار · ${updated.ar}`,
          body: "يصف هذا الإشعار هابي، المساعدة في الألف يوم الأولى في بلدية واحدة في نواكشوط. الجمعية الموريتانية التي تحمل المشروع هي الجهة المشغّلة المقصودة. اسمها القانوني المؤكد وعنوانها ليسا في هذه المسودة، لذلك الإشعار غير معتمد ولم يُودَع لدى السلطة المختصة بحماية البيانات ذات الطابع الشخصي.",
        },
        {
          heading: "القانون",
          body: "تخضع البيانات ذات الطابع الشخصي في موريتانيا للقانون رقم 2017-020 المؤرخ 22 يوليو 2017. السلطة هي سلطة حماية البيانات ذات الطابع الشخصي (apd.mr). للأشخاص حقوق الإعلام والاطلاع والتصحيح والاعتراض والحذف. هذه المسودة لا تغني عن إجراء لدى السلطة.",
        },
        {
          heading: "ماذا يحدث للرسالة",
          body: "عندما يكون النموذج مفعّلاً، تذهب الكلمات التي تكتبينها واللغة والدفتر القصير إلى واجهة هذا المشروع ثم إلى OpenAI. لا نضع الحديث في قاعدة بيانات. لا نحتفظ به بعد عودة الرد. اختيار اللغة واختيار الصوت يبقيان على جهازك. بلا مفتاح، يُختار الرد في الصفحة من الدفتر ولا تُرسل الرسالة.",
        },
        {
          heading: "أنتِ لا تدفعين",
          body: "لا حساب، ولا محفظة، ولا مقابل. المشروع يدفع لـ OpenAI ثمن كل رد وكل مكالمة. لا تكتبي ولا تقولي اسماً حقيقياً ولا رقم هاتف ولا رقماً وطنياً ولا قصة مرض حقيقية. هابي لا تحتاج إليها.",
        },
        {
          heading: "النموذج",
          body: "تكتب الردودَ نماذجُ OpenAI عبر واجهة OpenAI البرمجية. لا تستعمل OpenAI بيانات الواجهة لتدريب نماذجها افتراضياً، والطلب يطلب منها ألا تحفظ المحادثة. قد تحتفظ OpenAI بالرسالة حتى 30 يوماً لكشف إساءة الاستعمال ثم تحذفها، ما لم يفرض القانون غير ذلك. تعالج OpenAI الرسالة في الولايات المتحدة، فهي تخرج من موريتانيا. قبل أي تجربة مع أمهات حقيقيات، ستسأل الجمعية سلطة حماية البيانات عن طريقة التصريح بهذا النقل.",
        },
        {
          heading: "التحدث مع هابي",
          body: "لا يُفتح الميكروفون إلا إذا ضغطتِ عليه، بعد أن يسألك المتصفح. يذهب صوتك من متصفحك مباشرة إلى OpenAI، فتسمعه وتجيب بصوت مسموع. خادمنا يعطي متصفحك مفتاحاً فقط تنتهي صلاحيته بعد عشر دقائق، ولا يستقبل الصوت. يظهر ما قلتِه وجواب هابي نصاً على شاشتك لتعيدي قراءته. لا نسجّل الصوت ولا هذا النص ولا نحتفظ بهما. إنهاء المكالمة أو تغيير اللغة أو إغلاق الصفحة يطفئ الميكروفون.",
        },
        {
          heading: "الخريطة",
          body: "تعرض صفحة البلدية تفرغ زينه على أوبن ستريت ماب. العلامة تقريبية. ليست الحدود الرسمية للبلدية. الصفحة لا تقرأ موقعك. يحمّل المتصفح الخريطة من أوبن ستريت ماب وفق شروطهم. لا نضيف أداة تتبّع.",
        },
        {
          heading: "ما لا يتصل",
          body: "هابي لا تتصل بهويتي ولا بخدماتي ولا بأي خدمة وطنية أخرى. لم يُمنح مثل هذا الوصول. طلب الوصول البرمجي، إن أُرسل لاحقاً، قرار مستقل ويُذكر هنا قبل استخدامه.",
        },
        {
          heading: "حقوقك",
          body: "لأن هذه المسودة لا تحتفظ بالحديث، فلا شيء في العادة للاطلاع عليه أو حذفه بعد مغادرة الصفحة. عندما تعتمد الجمعية هابي، تنشر عنوان طلبات الاطلاع والتصحيح والحذف بموجب القانون رقم 2017-020.",
        },
      ],
    },
    terms: {
      title: "الشروط",
      sections: [
        {
          heading: `مسودة · ${updated.ar}`,
          body: "هذه الشروط مسودة للجمعية نفسها. لم يعتمدها محامٍ. النصوص الإنجليزية والفرنسية والعربية والحسانية يُراد منها المعنى نفسه. إلى أن يقارنها محامٍ، اختلاف الصياغة ليس تغييراً في المعنى. النص الفرنسي هو نص العمل لهذه المقارنة.",
        },
        {
          heading: "هابي ليست رعاية",
          body: "هابي مساعدة في مسودة. لا تشخّص، ولا تسمّي دواء، ولا تعطي جرعة، ولا تحجز موعداً، ولا تختار مستشفى. إذا كانت الأم أو الطفل على غير ما يرام، اذهبي إلى المركز الصحي الآن. قد يكون الرد خاطئاً. لا تؤخري الرعاية بسبب شاشة.",
        },
        {
          heading: "أنتِ لا تدفعين",
          body: "الاستعمال مجاني لمن تسأل، كتابةً وصوتاً. المشروع يدفع لـ OpenAI. لا شراء في هذه الصفحة.",
        },
        {
          heading: "كيف يُكتب الرد",
          body: "يجوز للنموذج أن يصوغ الرد. الوقائع الصحية محصورة في دفتر قصير. التعليمات ألا يضيف جرعة أو دواء أو مركزاً أو رقماً أو يوم تطعيم. إذا قال الدفتر اذهبي الآن، يجب أن يقول الرد ذلك. إذا كان السؤال خارج الدفتر، تقول هابي إنها لا تعرف. الأجوبة العامة عن نواكشوط وموريتانيا تُقدَّم على أنها عامة: تحققي منها لدى الجهة المعنية.",
        },
        {
          heading: "التحدث مع هابي",
          body: "الجواب المنطوق يتبع قواعد الجواب المكتوب نفسها. قد يُساء فهم الكلام. إذا وافق ما قلتِه علامة خطر في الدفتر، يظهر التحذير المراجَع بالأحمر على الشاشة، مهما قال الصوت. اقرئيه واذهبي إلى المركز الصحي.",
        },
        {
          heading: "بلدية واحدة",
          body: "الخدمة لبلدية واحدة. الشريك في المسودة هو بلدية تفرغ زينه. عنوان الجمعية يؤكد البلدية. الخريطة علامة تقريبية على أوبن ستريت ماب، لا حداً رسمياً، ولا قائمة مراكز.",
        },
        {
          heading: "لا ربط وطني",
          body: "هابي لا تدخل بك إلى خدمة وطنية ولا تأخذ رقماً وطنياً. ربط واجهة عمومية موريتانية يحتاج إذناً مكتوباً من تلك الخدمة. لم يُطلب شيء من ذلك ولم يُمنح في هذه المسودة.",
        },
        {
          heading: "البرنامج",
          body: "البرنامج وهذه الوثائق في المستودع تحت رخصة أباتشي 2.0، للعمل المنجز لهذا المشروع. البرنامج السابق والبيانات الشخصية ليسا داخل هذه الرخصة.",
        },
      ],
    },
  },
  hassaniya: {
    privacy: {
      title: "الخصوصية",
      sections: [
        {
          heading: `ملاحظة · ${updated.hassaniya}`,
          body: "هاذ الملاحظة على هابي، المساعدة في الألف يوم في بلدية واحدة في نواكشوط. الجمعية الموريتانية هي اللي مقصودة تشغّل الخدمة. اسمها القانوني وعنوانها ما هم مؤكدين في المسودة، فالملاحظة ما معتمدة وما تودعات عند سلطة حماية البيانات.",
        },
        {
          heading: "القانون",
          body: "البيانات الشخصية في موريتانيا يحكمها القانون رقم 2017-020 بتاريخ 22 يوليو 2017. السلطة هي apd.mr. عند الشخص حق يعرف، ويشوف، ويصحح، ويعترض، ويطلب المسح. المسودة ما تعوض الإجراء عند السلطة.",
        },
        {
          heading: "شنو يصير للرسالة",
          body: "إلى كان النموذج شاعل، الكلام اللي تكتبيه واللغة والدفتر القصير يمشو لواجهة المشروع وبعدها لـ OpenAI. ما نحطو الحديث في قاعدة. ما نخليوه بعد ما يرجع الرد. اختيار اللغة واختيار الصوت يبقاو في جهازك. بلا مفتاح، الرد يتنقى في الصفحة من الدفتر والرسالة ما تتمشي.",
        },
        {
          heading: "أنتي ما تخلّصي",
          body: "ما فيه حساب ولا فلوس. المشروع يخلّص OpenAI على كل رد وكل مكالمة. ما تكتبي وما تقولي اسم حقيقي ولا رقم تلفون ولا رقم وطني ولا حكاية مرض حقيقية. هابي ما تحتاجهم.",
        },
        {
          heading: "النموذج",
          body: "الردود يكتبوهم نماذج OpenAI عبر الواجهة نتاع OpenAI. OpenAI ما تستعمل بيانات الواجهة باش تدرّب نماذجها، والطلب يقول لها ما تخزّنش الحديث. OpenAI تقدر تخلي الرسالة حتى 30 يوم باش تكشف الإساءة، وبعدها تمسحها، إلا إلى فرض القانون غير هاذ. OpenAI تعالج الرسالة في أمريكا، فالرسالة تخرج من موريتانيا. قبل أي تجربة مع أمهات حقيقيات، الجمعية تسأل سلطة حماية البيانات كيفاش تصرّح بهاذ النقل.",
        },
        {
          heading: "الكلام مع هابي",
          body: "المايك ما يتحل إلا إلى ضغطتي عليه، بعد ما يسألك المتصفح. صوتك يمشي من المتصفح نيشان لـ OpenAI، تسمعو وترد بالصوت. الخادم نتاعنا يعطي المتصفح غير مفتاح يتم بعد عشر دقايق، وما يجيه الصوت. اللي قلتيه ورد هابي يظهرو مكتوبين في الشاشة باش تعاودي تقريهم. ما نسجلو الصوت ولا الكتابة وما نخليوهم. إلى وگّفتي المكالمة ولا بدّلتي اللغة ولا سكّرتي الصفحة، المايك يطفى.",
        },
        {
          heading: "الخريطة",
          body: "صفحة البلدية تورّي تفرغ زينه من أوبن ستريت ماب. العلامة تقريب. ما هي الحدود الرسمية. الصفحة ما تقرا موقعك. ما نزيدو أداة تتبّع.",
        },
        {
          heading: "شنو ما مربوط",
          body: "هابي ما تتصل بهويتي ولا بخدماتي ولا بخدمة وطنية أخرى. الوصول البرمجي ما تمنح. إلى طلبناه من بعد، قرار وحدو، وينكتب هنا قبل ما نستعملوه.",
        },
        {
          heading: "حقوقك",
          body: "المسودة ما تخزّن الحديث، فعادة ما كاين شي تتمسحيه بعد ما تسكّري الصفحة. إلى اعتمدت الجمعية هابي، تنشر عنوان طلبات الاطلاع والتصحيح والمسح تحت القانون 2017-020.",
        },
      ],
    },
    terms: {
      title: "الشروط",
      sections: [
        {
          heading: `مسودة · ${updated.hassaniya}`,
          body: "هاذ الشروط مسودة للجمعية. محامي ما اعتمدها. النصوص بالإنجليزية والفرنسية والعربية والحسانية مقصودين بنفس المعنى. حتى يقارنهم محامي، اختلاف الكلام ما هو تغيير في المعنى. النص الفرنسي هو نص العمل للمقارنة.",
        },
        {
          heading: "هابي ما هي رعاية",
          body: "هابي مساعدة في مسودة. ما تشخص، ما تسمي دواء، ما تعطي جرعة، ما تحجز موعد، وما تختار مستشفى. إلى كانت الأم ولا الإشير ما هم لباس، سيري للمركز ذرك. الرد يقدر يغلط. ما تأخري الرعاية بسبب الشاشة.",
        },
        {
          heading: "أنتي ما تخلّصي",
          body: "الاستعمال بلا فلوس على اللي تسأل، بالكتابة ولا بالصوت. المشروع يخلّص OpenAI. ما فيه شراء في الصفحة.",
        },
        {
          heading: "كيفاش ينكتب الرد",
          body: "النموذج يقدر يصوغ الرد. وقائع الصحة غير في الدفتر القصير. التعليمات: ما يزيد جرعة ولا دواء ولا مركز ولا رقم ولا يوم تلقيح. إلى قال الدفتر سيري ذرك، الرد لازم يقولها. إلى كان السؤال خارج الدفتر، هابي تقول ما تعرف. الأجوبة العامة على نواكشوط وموريتانيا تنقال عامة: تأكدي منها عند الإدارة المعنية.",
        },
        {
          heading: "الكلام مع هابي",
          body: "الرد بالصوت يتبع نفس قواعد الرد المكتوب. الكلام يقدر ينفهم غلط. إلى كان اللي قلتيه فيه علامة خطر من الدفتر، التحذير المراجَع يظهر بالأحمر في الشاشة، شنهو ما قال الصوت. اقريه وسيري للمركز.",
        },
        {
          heading: "بلدية واحدة",
          body: "الخدمة لبلدية واحدة. الشريك في المسودة هو بلدية تفرغ زينه. عنوان الجمعية يأكد البلدية. الخريطة علامة تقريبية، ما هي حدود رسمية، وما هي لائحة مراكز.",
        },
        {
          heading: "ما فيه ربط وطني",
          body: "هابي ما تدخلك لخدمة وطنية وما تاخذ رقم وطني. ربط واجهة موريتانية يطلب إذن مكتوب من الخدمة. ما طلبنا وما تمنح في هاذ المسودة.",
        },
        {
          heading: "البرنامج",
          body: "البرنامج وهاذ الوثائق في المستودع تحت رخصة أباتشي 2.0 لعمل هاذ المشروع. البرنامج القديم والبيانات الشخصية ما هم داخل الرخصة.",
        },
      ],
    },
  },
};
