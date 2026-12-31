import type { RoutePageContent } from "@/lib/content/riyadh/types";

/**
 * Taif → Jeddah.
 *
 * ## Why this is not `/jeddah-to-taif/` read backwards
 *
 * Going up, a journey is planned forwards: you are somewhere in Jeddah at
 * some hour and you arrive when you arrive. Coming down, almost nobody is
 * doing that. They are leaving the mountain to catch something at the other
 * end — a flight out of King Abdulaziz above all — and the only question
 * that matters is what hour the car has to leave Taif. That inverts the
 * whole page: the fare and the distance stay where they were, but the
 * organising idea becomes arithmetic the reader has to do for themselves,
 * which is why this page carries a tool and the uphill page carries a board.
 *
 * The rate card prices the journey the same in both directions (`⇄`), so
 * both pages read one fare record. Everything else here is written for the
 * descent.
 *
 * ## What it is allowed to own, and what it must not
 *
 * It owns the descent, the departure arithmetic, and the Jeddah arrival.
 * The two roads up the escarpment belong to `/makkah-to-taif/` and are
 * linked, not repeated. The four places a journey can *start* in Jeddah
 * belong to `/jeddah-to-taif/`; the mirror of that — the several places a
 * journey can *end* in Jeddah — is covered in the drop-off block in prose,
 * deliberately, because a second board would make the pair look templated.
 *
 * **It must not publish check-in advice.** Not an airline's, not an
 * airport's, not a rule of thumb. No operator source for King Abdulaziz has
 * ever been readable on this project — that is the Jeddah cluster's standing
 * limitation — and a transport company inventing how early anyone should be
 * for a flight is the one thing on this page that could get somebody to a
 * closed gate. The planner subtracts the drive and says, where the reader
 * cannot miss it, that the rest is between them and their airline.
 *
 * It must also not describe the Makkah bypass or any checkpoint procedure.
 * Same standing decision as the other three pages on this escarpment:
 * state the restriction, say the route is planned around it, stop.
 *
 * ## Facts, and where each came from
 *
 * - Distance, driving time and every fare: the owner's December 2026 rate
 *   card, sheet "Route prices" row 5 — Jeddah ⇄ Taif, 165–175 km, 2–2½ h,
 *   sedan 500, mid-size SUV 600, full-size SUV "Ask us", van 500. The card's
 *   rule 2 makes an airport drop-off cost the same as the city. Its rule 6
 *   charges 90 SAR airport parking only when *collecting* Umrah travellers
 *   at Jeddah airport, so it does not arise on a journey in this direction.
 * - Jeddah about 12 m above sea level (English Wikipedia, "Jeddah").
 * - Taif about 1,800 m, the Al Hada peak about 2,177 m, the Makkah valley
 *   about 277 m — the same published figures the rest of the escarpment
 *   cluster uses, sourced on `/makkah-to-taif/`.
 * - Climate normals, 1991–2020, English Wikipedia for both cities, rounded
 *   to the bands `/jeddah-to-taif/` already publishes so the pair cannot
 *   contradict each other. Taif July humidity about 27 %, Jeddah about 53 %.
 * - Taif International Airport about 27 km north-east of central Taif
 *   (Saudipedia), which matters here because it is on the wrong side of the
 *   city for this road.
 * - Al Hada bans trucks and large buses all year and closes in fog and heavy
 *   rain; Al Sail is the alternative. Sourced on the Taif hub.
 *
 * ## Deliberately absent
 *
 * Check-in times, terminal names or numbers, security or baggage advice,
 * the Makkah bypass, checkpoint procedure, any promise about traffic, any
 * guarantee of catching anything, miqat locations or rulings, hotel names.
 */
export const taifToJeddah: RoutePageContent = {
  routeKey: "taifToJeddah",
  imageKey: "dest-jeddah",

  seo: {
    // 46 characters English, 39 Arabic, against the site's 60 ceiling.
    title: {
      en: "Taif to Jeddah Private Transfer | From 500 SAR",
      ar: "نقل خاص من الطائف إلى جدة | من 500 ريال",
    },
    description: {
      // 153 characters English, 152 Arabic, against the 155 ceiling, price first.
      en: "From 500 SAR per vehicle, one way: Taif to Jeddah by private car, 165–175 km in 2–2½ hours. Work out what time the car has to leave for your flight.",
      ar: "من 500 ريال للمركبة ذهابًا: سيارة خاصة من الطائف إلى جدة، 165–175 كم في ساعتين إلى ساعتين ونصف. واحسب متى تنطلق السيارة لرحلتك أو لمطار الملك عبدالعزيز.",
    },
  },

  crumbLabel: { en: "Taif to Jeddah", ar: "الطائف إلى جدة" },

  hero: {
    eyebrow: { en: "Intercity · Makkah Region", ar: "بين المدن · منطقة مكة المكرمة" },
    h1: {
      en: "Taif to Jeddah private transfer",
      ar: "نقل خاص من الطائف إلى جدة",
    },
    lead: {
      en: "Down from 1,800 metres to the sea in a little over two hours. Almost nobody makes this drive just to make it — there is a flight, a train or an hour at the other end — so this page is built backwards, from the time you have to be there.",
      ar: "نزول من 1,800 متر إلى البحر في ما يزيد قليلًا على ساعتين. ولا يكاد أحد يقطع هذا الطريق لذاته — فثمّ رحلة طيران أو قطار أو موعد في الطرف الآخر — ولذلك بُنيت هذه الصفحة عكسيًا، من الساعة التي يجب أن تكون فيها هناك.",
    },
  },

  stats: [
    {
      label: { en: "Distance", ar: "المسافة" },
      value: { en: "165–175 km", ar: "165–175 كم" },
      note: {
        en: "The same road and the same rate-card range as the climb — a one-price-both-ways row, so nothing about the fare changes because you are going downhill.",
        ar: "الطريق نفسه ومدى قائمة الأسعار نفسه كالصعود — فهو صف بسعر واحد في الاتجاهين، ولا يتغير من الأجرة شيء لأنك نازل.",
      },
    },
    {
      label: { en: "Typical driving time", ar: "زمن القيادة المعتاد" },
      value: { en: "2–2½ hours", ar: "ساعتان إلى ساعتين ونصف" },
      note: {
        en: "Driving only, on the direct route. Plan on the slower end of it: this page's own planner subtracts two and a half hours rather than two, because nobody has ever regretted arriving early for a flight.",
        ar: "للقيادة وحدها على الطريق المباشر. واعتمد الطرف الأبطأ منه، فحاسبة هذه الصفحة تطرح ساعتين ونصفًا لا ساعتين، إذ لم يندم أحد قط على بلوغ رحلته مبكرًا.",
      },
    },
    {
      label: { en: "Descent", ar: "الهبوط" },
      value: { en: "~2,165 m", ar: "~2,165 مترًا" },
      note: {
        en: "From the Al Hada pass at roughly 2,177 m to Jeddah at about 12 m. The steep part is over inside the first half hour, and the rest is flat.",
        ar: "من ممر الهدا على نحو 2,177 مترًا إلى جدة على نحو 12 مترًا. وينتهي الجزء الحاد في أول نصف ساعة، وما بعده مستوٍ.",
      },
    },
    {
      label: { en: "Airport drop-off", ar: "التوصيل إلى المطار" },
      value: { en: "Same price", ar: "السعر نفسه" },
      note: {
        en: "A drop-off at King Abdulaziz costs the same as one in the city — the rate card's own rule. The 90 SAR airport-parking note applies to collecting Umrah travellers there, so it does not arise on a journey in this direction.",
        ar: "التوصيل إلى مطار الملك عبدالعزيز بسعر التوصيل داخل المدينة نفسه — وتلك قاعدة قائمة الأسعار. وأما ملاحظة الـ90 ريالًا لمواقف المطار فتخص استقبال المعتمرين هناك، فلا ترد في رحلة بهذا الاتجاه.",
      },
    },
  ],

  statsChecked: {
    en: "Distance, driving time and prices are the owner's December 2026 rate card; the elevation and climate figures were last checked against published sources in December 2026.",
    ar: "المسافة وزمن القيادة والأسعار من قائمة أسعار المالك لديسمبر 2026، وروجعت أرقام الارتفاعات والمناخ على المصادر المنشورة في ديسمبر 2026.",
  },

  overview: {
    heading: { en: "Why this direction is a different journey", ar: "لماذا هذا الاتجاه رحلة أخرى" },
    paragraphs: [
      {
        en: "It is the same road, the same distance and the same price as the climb. It is not the same journey, because the thing that organises it is at the far end rather than the near one. Going up, people arrive when they arrive. Coming down, there is almost always a flight out of King Abdulaziz, a Haramain departure, or an hour somebody is expected at — and the whole plan has to be worked backwards from it.",
        ar: "هو الطريق نفسه والمسافة نفسها والسعر نفسه كالصعود. وليس هو الرحلة نفسها، لأن الذي ينظمه في الطرف البعيد لا القريب. فالصاعدون يصلون متى وصلوا. وأما النازلون فثمّ غالبًا رحلة مغادرة من مطار الملك عبدالعزيز، أو قطار حرمين، أو ساعة يُنتظر فيها أحد — والخطة كلها تُحسب عكسيًا منها.",
      },
      {
        en: "That changes what is worth knowing. The distance matters less than the margin. The two roads up the escarpment matter less than the fact that the steep part is over in the first half hour, so a delay at the top costs you the whole thing and a delay on the plain costs you very little. And the hour you set off matters more than anything else on the page, which is why there is a calculator on it rather than a table.",
        ar: "وذلك يغيّر ما يستحق أن يُعرف. فالمسافة أقل شأنًا من الهامش. وطريقا الصعود أقل شأنًا من كون الجزء الحاد ينقضي في أول نصف ساعة، فتأخّرٌ في الأعلى يكلفك الأمر كله، وتأخّرٌ في السهل لا يكلفك إلا القليل. وساعة الانطلاق أهم من كل ما في الصفحة، ولذلك كانت فيها حاسبة لا جدول.",
      },
      {
        en: "Most of the people we move this way are ending a summer. A family that came up in June and is flying home in September, a couple who spent a week in Al Shafa, a group who finished Umrah, went up for three days of cool air and now have a flight. The luggage reflects that, and so does the hour: a good share of these journeys leave Taif before dawn.",
        ar: "ومعظم من ننقلهم في هذا الاتجاه يختمون مصيفًا. أسرة صعدت في يونيو وتسافر في سبتمبر، أو زوجان أمضيا أسبوعًا في الشفا، أو مجموعة فرغت من العمرة ثم صعدت ثلاثة أيام لهواء بارد ولها الآن رحلة. والحقائب تشهد بذلك، وكذلك الساعة: فقسم وافر من هذه الرحلات يغادر الطائف قبل الفجر.",
      },
      {
        en: "A private transfer means the vehicle is yours alone from your address to your terminal door, with the price agreed in writing beforehand. On a journey being timed against something that will not wait, that is most of the value: no shared pickup adding a stop you did not plan, no change of vehicle, and one driver who knows what hour the whole thing is pointed at.",
        ar: "والنقل الخاص يعني أن المركبة لك وحدك من عنوانك إلى باب صالتك، وأن السعر متفق عليه كتابةً من قبل. وفي رحلة تُقاس على شيء لا ينتظر يكون ذلك جلّ القيمة: فلا راكب يُقلّ في الطريق فيضيف توقفًا لم تخطط له، ولا تبديل مركبة، وسائق واحد يعرف إلى أي ساعة يتجه هذا كله.",
      },
    ],
  },

  /*
    The signature element. A tool rather than a statement, because the sum
    is different for every reader and a table would have to guess their
    hour. The hard boundary — we subtract the drive and nothing else — is in
    `boundary`, which the page renders beside the answer rather than under it.
  */
  reversePlan: {
    heading: { en: "Work it backwards", ar: "احسبها عكسيًا" },
    lead: {
      en: "Tell it the hour you want to be standing at the other end, and it tells you the hour the car leaves Taif. It subtracts the drive and nothing else — which is exactly as far as our knowledge goes, and the point at which yours takes over.",
      ar: "أخبرها بالساعة التي تريد أن تكون فيها واقفًا في الطرف الآخر، تخبرك بالساعة التي تنطلق فيها السيارة من الطائف. فهي تطرح زمن القيادة لا غير — وذاك منتهى علمنا، وعنده يبدأ علمك أنت.",
    },
    arriveLabel: {
      en: "I want to be at the airport by",
      ar: "أريد أن أكون في المطار قبل",
    },
    departLabel: { en: "The car leaves Taif at", ar: "تنطلق السيارة من الطائف في" },
    driveLabel: {
      en: "less 2½ hours of driving, the slower end of the published range",
      ar: "ناقص ساعتين ونصف من القيادة، وهو الطرف الأبطأ من المدى المنشور",
    },
    driveHours: 2.5,
    previousDayLabel: { en: "— the evening before", ar: "— مساء اليوم السابق" },
    boundary: {
      en: "How early you want to be at the airport is between you and your airline. We do not publish check-in times, and we will not guess at them: we are a transport company, not an operator, and no figure we invented could be worth the gate you missed because of it. Check your airline's own advice, then come back and put that hour in the box.",
      ar: "وأما كم تبكّر إلى المطار فأمر بينك وبين شركة طيرانك. فنحن لا ننشر أوقات إنهاء الإجراءات ولن نخمّنها: نحن شركة نقل لا مشغّل، ولا يساوي رقمٌ نخترعه البوابةَ التي فاتتك بسببه. فراجع إرشادات شركتك، ثم عد وضع تلك الساعة في الخانة.",
    },
    footnote: {
      en: "Driving time only, on the direct route and in normal conditions. It makes no allowance for a stop, for a journey planned around Makkah, for a morning when Al Hada is shut and the road goes by Al Sail, or for traffic in Jeddah at the bottom — all of which add. If the margin looks tight when you have done the sum, send us the flight time instead of the departure time and we will plan it with you.",
      ar: "زمن القيادة وحده، على الطريق المباشر وفي الأحوال المعتادة. ولا حساب فيه لتوقف، ولا لرحلة مخططة حول مكة، ولا لصباح يكون فيه طريق الهدا مغلقًا فتمضي عبر السيل، ولا لازدحام جدة في الأسفل — وكل ذلك يزيد. فإن بدا لك الهامش ضيقًا بعد الحساب فأرسل لنا وقت الرحلة بدل وقت الانطلاق ونخطّطها معك.",
    },
  },

  /*
    The mirror of the uphill chart, and a genuinely different shape: a small
    climb to the pass, then everything falls away, then an hour and a half
    of flat. Four points, the same published heights.
  */
  elevation: {
    heading: { en: "Everything downhill is in the first half hour", ar: "كل النزول في أول نصف ساعة" },
    lead: {
      en: "Drawn from the published elevations. The road climbs briefly out of Taif to the pass, gives back more than two thousand metres in about twenty minutes, and then spends the rest of the journey within a couple of hundred metres of the sea.",
      ar: "مرسوم من الارتفاعات المنشورة. فالطريق يصعد قليلًا من الطائف إلى الممر، ثم يردّ أكثر من ألفي متر في نحو عشرين دقيقة، ثم يمضي بقية الرحلة في حدود مئتي متر من البحر.",
    },
    points: [
      {
        name: { en: "Taif", ar: "الطائف" },
        metres: 1800,
        note: {
          en: "About 1,800 metres, and the first stretch still goes up: the pass is higher than the city. Visitors who expect the descent to start at the city limit are surprised every time.",
          ar: "نحو 1,800 متر، والمرحلة الأولى لا تزال صاعدة: فالممر أعلى من المدينة. ويُفاجأ الزوار الذين يتوقعون بدء النزول من حدود المدينة في كل مرة.",
        },
      },
      {
        name: { en: "Al Hada pass", ar: "ممر الهدا" },
        metres: 2177,
        note: {
          en: "The top, at roughly 2,177 metres. Everything after this is given back, and the twenty minutes that follow are the part of the drive that decides the timing.",
          ar: "القمة على نحو 2,177 مترًا. وكل ما بعدها يُردّ، والعشرون دقيقة التالية هي التي يتقرر عليها التوقيت.",
        },
      },
      {
        name: { en: "The Makkah valley", ar: "وادي مكة" },
        metres: 277,
        note: {
          en: "About 277 metres, and effectively the bottom. Whether the journey passes the city or is planned around it depends on who is travelling, not on the road.",
          ar: "نحو 277 مترًا، وهو القاع فعليًا. وأما مرور الرحلة بالمدينة أو تخطيطها حولها فيتوقف على المسافرين لا على الطريق.",
        },
      },
      {
        name: { en: "Jeddah", ar: "جدة" },
        metres: 12,
        note: {
          en: "About twelve metres above the sea. An hour and a half of flat, open road separates the bottom of the escarpment from the coast, and that is the part of the journey a delay costs you least.",
          ar: "نحو اثني عشر مترًا فوق سطح البحر. وبين سفح الحافة والساحل ساعة ونصف من طريق مستوٍ مفتوح، وهي أقل أجزاء الرحلة كلفةً إن تأخرت فيها.",
        },
      },
    ],
    footnote: {
      en: "Heights are published figures: Taif about 1,800 m, the Al Hada peak about 2,177 m, the Makkah valley about 277 m, Jeddah about 12 m — some references put Taif as high as about 1,880 m, and we give the lower, better-sourced figure. The horizontal axis is the order of the journey, not its distances: no published per-section distances exist for this road, and spacing them by eye would make the chart look more precise than it is.",
      ar: "الارتفاعات أرقام منشورة: الطائف نحو 1,800 متر، وقمة الهدا نحو 2,177 مترًا، ووادي مكة نحو 277 مترًا، وجدة نحو 12 مترًا — وبعض المراجع ترفع الطائف إلى نحو 1,880 مترًا، ونحن نثبت الرقم الأدنى الأوثق. والمحور الأفقي ترتيب الرحلة لا مسافاتها: إذ لا توجد مسافات منشورة لأقسام هذا الطريق، وتوزيعها بالتقدير يجعل الرسم أدق مظهرًا مما هو حقيقة.",
    },
  },

  /*
    The uphill page's climate band read the other way. Same two cards, same
    three readings, opposite order — and a different advice set, because the
    useful counsel when you are arriving into humidity with a flight to
    catch is not the counsel for arriving into dry air with a week ahead.
  */
  climate: {
    heading: { en: "You are descending into the humidity, not out of it", ar: "أنت نازل إلى الرطوبة لا خارج منها" },
    lead: {
      en: "The thermometer barely moves — four degrees or so by day in high summer. What changes is the water in the air: Jeddah's July air holds roughly twice what Taif's does, and the change happens over about twenty minutes of descent rather than gradually.",
      ar: "لا يكاد مقياس الحرارة يتحرك — نحو أربع درجات نهارًا في ذروة الصيف. وإنما يتغير ماء الهواء: فهواء جدة في يوليو يحمل نحو ضعف ما يحمله هواء الطائف، ويقع التغير في نحو عشرين دقيقة من النزول لا تدريجًا.",
    },
    ends: [
      {
        name: { en: "Taif, where you set off", ar: "الطائف، حيث تنطلق" },
        elevation: { en: "~1,800 m", ar: "~1,800 متر" },
        readings: [
          {
            season: { en: "January, by day", ar: "يناير، نهارًا" },
            value: { en: "about 22°C", ar: "نحو 22 درجة" },
          },
          {
            season: { en: "High summer, by day", ar: "ذروة الصيف، نهارًا" },
            value: { en: "low to mid 30s °C", ar: "أوائل الثلاثينات إلى أواسطها" },
          },
          {
            season: { en: "Humidity in July", ar: "الرطوبة في يوليو" },
            value: { en: "about 27%", ar: "نحو 27٪" },
          },
        ],
      },
      {
        name: { en: "Jeddah, where you arrive", ar: "جدة، حيث تصل" },
        elevation: { en: "~12 m", ar: "~12 مترًا" },
        readings: [
          {
            season: { en: "January, by day", ar: "يناير، نهارًا" },
            value: { en: "about 29°C", ar: "نحو 29 درجة" },
          },
          {
            season: { en: "High summer, by day", ar: "ذروة الصيف، نهارًا" },
            value: { en: "upper 30s °C", ar: "أواخر الثلاثينات" },
          },
          {
            season: { en: "Humidity in July", ar: "الرطوبة في يوليو" },
            value: { en: "about 53%", ar: "نحو 53٪" },
          },
        ],
      },
    ],
    gap: {
      value: { en: "double", ar: "الضعف" },
      label: {
        en: "the moisture Jeddah's July air holds against Taif's — about 53% to about 27%",
        ar: "ما يحمله هواء جدة في يوليو من رطوبة أمام هواء الطائف — نحو 53٪ مقابل نحو 27٪",
      },
    },
    advice: [
      {
        title: { en: "Dress for the bottom, not the top", ar: "البس لما في الأسفل لا لما في الأعلى" },
        detail: {
          en: "A pre-dawn departure from Al Hada or Al Shafa can be genuinely cold, and two hours later you are standing on a coastal pavement with your luggage. The usual answer is a layer you can take off in the car rather than a coat you have to carry through an airport.",
          ar: "قد يكون الانطلاق قبل الفجر من الهدا أو الشفا باردًا حقًا، وبعد ساعتين تقف على رصيف ساحلي ومعك حقائبك. والجواب المعتاد طبقةٌ تخلعها في السيارة لا معطفٌ تحمله في المطار.",
        },
      },
      {
        title: { en: "The cloud is at the top of the road, not the bottom", ar: "السحاب في أعلى الطريق لا في أسفله" },
        detail: {
          en: "Warm wet air off the Red Sea hits the escarpment and sits on Al Hada as fog — which is why it is among the most frequently closed roads in the Kingdom. It is a problem for the first twenty minutes of this journey and for none of the rest.",
          ar: "الهواء الدافئ الرطب القادم من البحر الأحمر يصطدم بالحافة فيجثم على الهدا ضبابًا — ولذلك كان من أكثر طرق المملكة إغلاقًا. وهو مشكلة أول عشرين دقيقة من هذه الرحلة لا غير.",
        },
      },
      {
        title: { en: "Leave the margin at the top of the hill", ar: "اترك الهامش في أعلى الجبل" },
        detail: {
          en: "Everything that can delay this drive — fog, a closure, the climb out of Taif to the pass — happens in the first half hour. Once you are on the plain the clock becomes predictable again. Build your margin into when you leave, not into how fast anybody drives.",
          ar: "كل ما قد يؤخر هذه الرحلة — ضباب أو إغلاق أو الصعود من الطائف إلى الممر — يقع في أول نصف ساعة. فإذا بلغت السهل عاد الزمن منضبطًا. فاجعل هامشك في ساعة انطلاقك لا في سرعة أحد.",
        },
      },
    ],
    footnote: {
      en: "Long-term averages, not a forecast — check the forecast near your travel date. Published datasets for both cities differ by a degree or two, so these are rounded daytime figures that every source agrees on, and they are the same bands the Jeddah to Taif page publishes. Rainfall is left out entirely: the datasets conflict too badly to publish a number.",
      ar: "متوسطات طويلة المدى لا نشرة جوية — فراجع النشرة قرب موعد سفرك. وتختلف البيانات المنشورة للمدينتين بدرجة أو درجتين، فهذه أرقام نهارية مقرّبة تتفق عليها المصادر كلها، وهي النطاقات نفسها التي تنشرها صفحة «من جدة إلى الطائف». وأما الأمطار فمتروكة بالكلية، إذ تتعارض البيانات فيها تعارضًا يمنع نشر رقم.",
    },
  },

  interlude: {
    imageKey: "taif-al-hada-descent",
    quote: {
      en: "Twenty minutes of this, and the hard part of the morning is behind you.",
      ar: "عشرون دقيقة من هذا، ويكون أصعب ما في صباحك قد مضى.",
    },
    support: {
      en: "The Aqabat al-Kurr dropping toward the plain. Everything that can cost you time on this journey happens on this stretch of it; below the escarpment the road is flat and open.",
      ar: "عقبة الكر هابطة نحو السهل. وكل ما قد يكلفك وقتًا في هذه الرحلة يقع في هذا المقطع منها، وما دون الحافة طريق مستوٍ مفتوح.",
    },
  },

  stages: {
    heading: { en: "How the descent goes", ar: "كيف يمضي النزول" },
    lead: {
      en: "In order, from a Taif door to a Jeddah address, on the direct route and in normal conditions.",
      ar: "بالترتيب، من باب في الطائف إلى عنوان في جدة، على الطريق المباشر وفي الأحوال المعتادة.",
    },
    items: [
      {
        name: { en: "Out of Taif, and still climbing", ar: "الخروج من الطائف، وما زال الصعود" },
        detail: {
          en: "If you are staying in Al Shafa or on one of the wadi roads, the journey starts with a descent of its own before it even reaches the city — then the road out of Taif climbs to the pass. Counter-intuitive, and worth knowing when you are watching a clock.",
          ar: "إن كنت مقيمًا في الشفا أو على أحد طرق الأودية فالرحلة تبدأ بنزول خاص بها قبل أن تبلغ المدينة أصلًا — ثم يصعد الطريق الخارج من الطائف إلى الممر. وهو خلاف البديهة، وجدير بأن يُعرف وأنت تراقب الساعة.",
        },
      },
      {
        name: { en: "Over the Al Hada pass", ar: "فوق ممر الهدا" },
        detail: {
          en: "Roughly 2,177 metres and the highest point of the day. This is where the cloud sits and where a closure, if there is one, will have been decided before you set off rather than discovered here.",
          ar: "نحو 2,177 مترًا وأعلى نقطة في اليوم. وهنا يجثم السحاب، وهنا يكون الإغلاق — إن وقع — قد تقرر قبل انطلاقك لا أن يُكتشف هنا.",
        },
      },
      {
        name: { en: "Down the Aqabat al-Kurr", ar: "نزول عقبة الكر" },
        detail: {
          en: "The twenty minutes everything hinges on: turn after turn, viaducts across the rock face, and the plain opening up below. A steady pace matters more than a quick one, and this is the stretch a driver who does not know the road should not be learning on.",
          ar: "العشرون دقيقة التي يتعلق بها كل شيء: منعطف بعد منعطف، وجسور عبر وجه الصخر، والسهل ينفتح في الأسفل. والثبات هنا أولى من السرعة، وهذه هي المرحلة التي لا ينبغي لسائق لا يعرف الطريق أن يتعلمها عليها.",
        },
      },
      {
        name: { en: "Past the Makkah valley", ar: "بمحاذاة وادي مكة" },
        detail: {
          en: "The halfway mark at about 277 metres, and the point the routing question turns on. For a party travelling the direct road it is simply where the mountains end. For a party that includes a non-Muslim traveller it is why the route was planned differently before anyone got in the car.",
          ar: "منتصف المسافة على نحو 277 مترًا، والنقطة التي يدور عليها سؤال الطريق. فهي للمجموعة السالكة الطريق المباشر حيث تنتهي الجبال وحسب. وهي للمجموعة التي فيها مسافر غير مسلم سببُ تخطيط الطريق على نحو آخر قبل أن يركب أحد السيارة.",
        },
      },
      {
        name: { en: "Across the plain and into Jeddah", ar: "عبر السهل ثم إلى جدة" },
        detail: {
          en: "Open, flat and predictable, and then the city, which is not. Jeddah runs a long way along the coast and the last stretch depends entirely on which end of it you are heading for and what hour you reach it — the airport, the Haramain station, a hotel in Al Balad and a berth at the port are four different final half-hours.",
          ar: "مفتوح مستوٍ منضبط، ثم المدينة، وليست كذلك. فجدة ممتدة على الساحل امتدادًا طويلًا، والمرحلة الأخيرة تتوقف كليًا على الطرف الذي تقصده والساعة التي تبلغه فيها — فالمطار ومحطة الحرمين وفندق في البلد ورصيف في الميناء أربعُ نصف ساعات أخيرة مختلفة.",
        },
      },
    ],
  },

  pickup: {
    heading: { en: "Pickup in Taif", ar: "الاستقبال في الطائف" },
    paragraphs: [
      {
        en: "Name the area as well as the address. A hotel in the city, a rest house in Al Hada, a farm in Al Shafa and a villa on a wadi road are four different starts, and the three above the city are reached by mountain roads that add to the journey before it properly begins.",
        ar: "اذكر المنطقة مع العنوان. ففندق في المدينة، واستراحة في الهدا، ومزرعة في الشفا، وفيلا على طريق وادٍ، أربعُ انطلاقات مختلفة، وما كان منها فوق المدينة يُبلَغ بطرق جبلية تضيف إلى الرحلة قبل أن تبدأ حقًا.",
      },
      {
        en: "Summer properties up there are often unsigned and frequently unlit, and a good share of these journeys leave before dawn. A driver working from a district name at four in the morning is a driver making phone calls instead of driving, and on this page that costs you minutes you had allocated to something else.",
        ar: "وكثيرًا ما تكون المنازل الصيفية هناك بلا لوحات ولا إنارة، وقسم وافر من هذه الرحلات يغادر قبل الفجر. والسائق الذي يعمل على اسم حيّ في الرابعة فجرًا سائق يتصل بدل أن يقود، وذلك في هذه الصفحة يكلفك دقائق كنت خصصتها لغير ذلك.",
      },
      {
        en: "Coming from Taif International Airport instead, send the flight number. The airport is about 27 km out on the north-eastern side of the city — the opposite side from this road — so a transfer from there crosses Taif before it starts down at all.",
        ar: "وإن كنت قادمًا من مطار الطائف الدولي فأرسل رقم الرحلة. فالمطار على نحو 27 كم في الجهة الشمالية الشرقية من المدينة — وهي الجهة المقابلة لهذا الطريق — فالنقل منه يعبر الطائف قبل أن يبدأ النزول أصلًا.",
      },
    ],
  },

  dropoff: {
    heading: { en: "Arriving in Jeddah", ar: "الوصول إلى جدة" },
    paragraphs: [
      {
        en: "For King Abdulaziz, send the airline and the flight number rather than just \"the airport\". For a hotel, send the full address and the entrance. For the Haramain line, name the station — Jeddah has more than one on it and they are not near each other. For the port, send the vessel.",
        ar: "ولمطار الملك عبدالعزيز أرسل شركة الطيران ورقم الرحلة لا «المطار» وحدها. وللفندق أرسل العنوان كاملًا والمدخل. ولخط الحرمين سمِّ المحطة، فلجدة أكثر من محطة عليه وليست متقاربة. وللميناء أرسل اسم السفينة.",
      },
      {
        en: "A drop-off at the airport costs the same as one in the city, by the rate card's own rule. The 90 SAR airport-parking note on the card applies to collecting Umrah travellers at Jeddah airport, so it does not arise on a journey in this direction.",
        ar: "والتوصيل إلى المطار بسعر التوصيل داخل المدينة نفسه بقاعدة قائمة الأسعار. وأما ملاحظة الـ90 ريالًا لمواقف المطار فتخص استقبال المعتمرين من مطار جدة، فلا ترد في رحلة بهذا الاتجاه.",
      },
      {
        en: "Stopping somewhere before the airport — a last few hours at a hotel, lunch on the Corniche, a drop at one address and then another — is one journey with the stop built into the quotation, not two bookings. Say so when you enquire and it is priced that way from the start.",
        ar: "والتوقف في موضع قبل المطار — ساعات أخيرة في فندق، أو غداء على الكورنيش، أو إنزال في عنوان ثم آخر — رحلةٌ واحدة بتوقف مدرج في عرض السعر لا حجزان. فاذكر ذلك عند الاستفسار ليُسعَّر كذلك من البداية.",
      },
    ],
  },

  practical: {
    heading: { en: "Worth settling before the day", ar: "ما يحسُن حسمه قبل الموعد" },
    items: [
      {
        heading: { en: "Who may travel the direct road", ar: "من يجوز له سلوك الطريق المباشر" },
        paragraphs: [
          {
            en: "The direct road down to Jeddah runs past Makkah, and entry to Makkah is restricted to Muslims. It is a restriction on the city, set by the authorities, and it applies to everyone in the vehicle rather than to whoever made the booking. Both ends of this journey are open to everyone; it is the middle that is not.",
            ar: "الطريق المباشر النازل إلى جدة يمر بمكة المكرمة، ودخول مكة مقصور على المسلمين. وهو قيد على المدينة فرضته الجهات المختصة، ويسري على كل من في المركبة لا على من قام بالحجز. وطرفا هذه الرحلة مفتوحان للجميع، وإنما الوسط ليس كذلك.",
          },
          {
            en: "Say so in the enquiry and the journey is planned to avoid the city from the start — which, on a page about catching something, means telling us early enough that the extra time is in the plan rather than in your margin. We will not publish which route that is: no authority documents it, and directions we cannot stand behind are worth less than a journey planned properly. Madinah's rule is a different rule and should not be assumed from this one.",
            ar: "فاذكر ذلك في الاستفسار وتُخطَّط الرحلة لتجنّب المدينة من البداية — وذلك في صفحة عن اللحاق بموعد يعني إخبارنا مبكرًا بما يكفي ليكون الوقت الزائد في الخطة لا في هامشك. ولن ننشر أي طريق هو: فلا جهة رسمية توثّقه، وإرشاداتٌ لا نستطيع الوقوف خلفها أقل قيمة من رحلة محكمة التخطيط. وحكم المدينة المنورة حكم آخر لا يُقاس على هذا.",
          },
        ],
      },
      {
        heading: { en: "What a closure does to your timing", ar: "ماذا يصنع الإغلاق بتوقيتك" },
        paragraphs: [
          {
            en: "Al Hada is prohibited to trucks and large buses every day of the year and closes to everything in fog and heavy rain — it is among the most frequently closed roads in the Kingdom. When it is shut the journey goes by Al Sail, which is longer. On a drive timed against a flight that is not a detail, which is why we tell you before you set off rather than at a roadblock — and why the margin belongs in your departure hour.",
            ar: "طريق الهدا ممنوع على الشاحنات والحافلات الكبيرة كل يوم من أيام السنة، ويُغلق أمام الجميع في الضباب والأمطار الغزيرة — وهو من أكثر طرق المملكة إغلاقًا. ومتى أُغلق مضت الرحلة عبر السيل، وهو أطول. وذلك في رحلة تُقاس على موعد طيران ليس تفصيلًا، ولهذا نخبرك قبل الانطلاق لا عند الحاجز — ولهذا كان الهامش في ساعة انطلاقك.",
          },
          {
            en: "The full comparison of the two roads is on the Makkah to Taif page. It is the same escarpment and the same pair of options whichever way you are crossing it.",
            ar: "وتفصيل المقارنة بين الطريقين في صفحة «من مكة إلى الطائف». فهي الحافة نفسها والخياران نفسهما بأي اتجاه عبرتها.",
          },
        ],
      },
      {
        heading: { en: "End-of-summer luggage", ar: "حقائب نهاية المصيف" },
        paragraphs: [
          {
            en: "This direction carries more of it than any other journey on the site: a family going home after three months brings down more than it took up. A sedan takes up to three passengers and a van or a full-size SUV up to seven, but on a run to an airport the binding limit is almost always the bags rather than the seats.",
            ar: "هذا الاتجاه يحمل منها أكثر من أي رحلة أخرى في الموقع: فالأسرة العائدة بعد ثلاثة أشهر تنزل بأكثر مما صعدت به. والسيدان تتسع لثلاثة ركاب، والڤان أو الدفع الرباعي الكبير لسبعة، غير أن الحد الفاصل في رحلة إلى مطار يكون الحقائب لا المقاعد في الغالب الأعم.",
          },
          {
            en: "Send the real number of people and the real number of suitcases. A party of nine is a party of nine, and we would rather quote two vehicles than have the question settled in a driveway at four in the morning with a flight to catch.",
            ar: "أرسل عدد الأشخاص الحقيقي وعدد الحقائب الحقيقي. فالتسعة تسعةٌ، ونؤثر أن نعرض مركبتين على أن تُحسم المسألة في فناء بيت في الرابعة فجرًا وثمّ رحلة تُلحق.",
          },
        ],
      },
      {
        heading: { en: "What the price is, and is not", ar: "ما السعر وما ليس به" },
        paragraphs: [
          {
            en: "Every figure here is a starting price for the whole vehicle, one way, in Saudi riyals — not per person — and it covers the drive from your address to your drop-off. It is not a guarantee that you will catch anything: we quote a journey, not an arrival time, and no transport company that tells you otherwise can mean it. What we can do is plan the hour with you and say plainly when a margin looks too thin.",
            ar: "كل رقم هنا سعر بداية للمركبة كاملة ذهابًا بالريال السعودي — لا للفرد — ويشمل القيادة من عنوانك إلى موضع إنزالك. وليس ضمانًا بأنك ستلحق بشيء: فنحن نُسعّر رحلةً لا وقت وصول، وما من شركة نقل تقول غير ذلك إلا وهي غير صادقة. وإنما الذي نستطيعه أن نخطط الساعة معك وأن نصارحك متى بدا الهامش ضيقًا.",
          },
        ],
      },
    ],
  },

  booking: {
    heading: { en: "What to send for a quotation", ar: "ما ترسله لطلب عرض السعر" },
    paragraphs: [
      {
        en: "The Taif pickup — the address and the area, Al Hada and Al Shafa included — and where in Jeddah you are going. The date. The hour you need to be there, or the flight number if you would rather we worked the hour out. How many passengers and how many suitcases. And whether anyone in the party is not Muslim, because that decides the route.",
        ar: "نقطة الاستقبال في الطائف — العنوان والمنطقة، والهدا والشفا منها — وإلى أين في جدة أنت ذاهب. والتاريخ. والساعة التي يجب أن تكون فيها هناك، أو رقم الرحلة إن آثرت أن نحسب الساعة نحن. وعدد الركاب وعدد الحقائب. وهل في المجموعة من ليس مسلمًا، فذاك ما يحدد الطريق.",
      },
      {
        en: "We reply with a written price and the vehicle category, and we will say so if the hour you have in mind leaves less room than it looks. Availability and the details of the trip are confirmed before the booking is accepted, and nothing is charged at this stage.",
        ar: "ونرد بسعر مكتوب وفئة المركبة، ونقول لك إن كانت الساعة التي في ذهنك أضيق مما تبدو. وتُؤكَّد الإتاحة وتفاصيل الرحلة قبل قبول الحجز، ولا يُحصَّل شيء في هذه المرحلة.",
      },
    ],
  },

  faqHeading: {
    en: "Taif to Jeddah: common questions",
    ar: "من الطائف إلى جدة: أسئلة شائعة",
  },

  faqs: [
    {
      question: {
        en: "What time should we leave Taif to catch a flight from Jeddah?",
        ar: "في أي ساعة ننطلق من الطائف للحاق برحلة من جدة؟",
      },
      answer: {
        en: "Work it backwards. Take the hour you want to be standing at the airport, subtract two and a half hours of driving — the slower end of the published range — and that is when the car leaves Taif. The planner on this page does that sum for you. How early you want to be at the airport is between you and your airline: we do not publish check-in times and will not guess at them. If the result looks tight, send us the flight time instead and we will plan the hour with you.",
        ar: "احسبها عكسيًا. خذ الساعة التي تريد أن تقف فيها في المطار، واطرح ساعتين ونصفًا من القيادة — وهو الطرف الأبطأ من المدى المنشور — فذاك وقت انطلاق السيارة من الطائف. وحاسبة هذه الصفحة تجري لك هذا الحساب. وأما كم تبكّر إلى المطار فأمر بينك وبين شركة طيرانك: فنحن لا ننشر أوقات إنهاء الإجراءات ولن نخمّنها. فإن بدت النتيجة ضيقة فأرسل لنا وقت الرحلة ونخطّط الساعة معك.",
      },
    },
    {
      question: {
        en: "How much is a private transfer from Taif to Jeddah?",
        ar: "كم سعر النقل الخاص من الطائف إلى جدة؟",
      },
      answer: {
        en: "From 500 SAR for a sedan, from 600 SAR for a mid-size SUV and from 500 SAR for a van, per vehicle and one way, not per person. A full-size SUV is available on request. The rate card prices this route the same in both directions, so coming down costs what going up costs, and a drop-off at King Abdulaziz costs the same as one in the city. Every figure is a starting price, confirmed in writing before anything is booked.",
        ar: "من 500 ريال للسيدان، ومن 600 ريال للدفع الرباعي المتوسط، ومن 500 ريال للڤان، للمركبة ذهابًا لا للفرد. والدفع الرباعي الكبير متاح عند الطلب. وتسعّر قائمة الأسعار هذا المسار بالقيمة نفسها في الاتجاهين، فالنزول بسعر الصعود، والتوصيل إلى مطار الملك عبدالعزيز بسعر التوصيل داخل المدينة. وكل رقم سعر بداية يُؤكَّد كتابةً قبل أي حجز.",
      },
    },
    {
      question: {
        en: "Is the drive down quicker than the drive up?",
        ar: "هل النزول أسرع من الصعود؟",
      },
      answer: {
        en: "Not meaningfully, and it is not worth planning as though it were. The published range is two to two and a half hours in both directions. The descent of the Aqabat al-Kurr is a road where a steady pace matters more than a quick one, and anything you might gain on the mountain you can lose again to traffic at the Jeddah end. Plan on the slower figure.",
        ar: "ليس بفرق يُعتدّ به، ولا يحسُن التخطيط على أنه كذلك. فالمدى المنشور ساعتان إلى ساعتين ونصف في الاتجاهين. ونزول عقبة الكر طريق يكون فيه الثبات أولى من السرعة، وما قد تكسبه في الجبل قد تفقده في ازدحام جدة. فخطط على الرقم الأبطأ.",
      },
    },
    {
      question: {
        en: "We are flying out of Jeddah and one of our party is not Muslim. Does that work?",
        ar: "سنسافر جوًا من جدة وفي مجموعتنا من ليس مسلمًا. فهل يصح ذلك؟",
      },
      answer: {
        en: "Yes, with notice. Both ends of this journey are open to everyone — it is the middle that is not, because the direct road runs past Makkah and entry there is restricted to Muslims by the authorities, for everyone in the vehicle rather than for whoever booked. Tell us when you enquire and the route is planned around the city from the start. On a journey timed against a flight, telling us early matters: the extra time belongs in the plan, not in your margin. We do not publish which route that is.",
        ar: "نعم، بإشعار مسبق. فطرفا هذه الرحلة مفتوحان للجميع، وإنما الوسط ليس كذلك، إذ يمر الطريق المباشر بمكة ودخولها مقصور على المسلمين بقرار الجهات المختصة، لكل من في المركبة لا لمن قام بالحجز. فأخبرنا عند الاستفسار ويُخطَّط الطريق حول المدينة من البداية. وفي رحلة مقيسة على موعد طيران يهمّ الإخبار المبكر: فالوقت الزائد موضعه الخطة لا هامشك. ولا ننشر أي طريق هو.",
      },
    },
    {
      question: {
        en: "Can you collect us from Al Shafa or Al Hada rather than the city?",
        ar: "هل تستقبلوننا من الشفا أو الهدا بدل المدينة؟",
      },
      answer: {
        en: "Yes, and it is the normal case at the end of a summer. Both are reached by mountain roads of their own, so that first stretch is part of the journey and part of the quotation — give us the address and the area rather than the district. These properties are frequently unsigned and often unlit, and many of these journeys leave before dawn, so an exact address is worth more here than on any other route we run.",
        ar: "نعم، وهي الحال المعتادة في ختام المصيف. وكلاهما يُبلَغ بطرق جبلية خاصة به، فتلك المرحلة الأولى جزء من الرحلة ومن عرض السعر — فأعطنا العنوان والمنطقة لا اسم الحي. وهذه المنازل كثيرًا ما تكون بلا لوحات ولا إنارة، وكثير من هذه الرحلات يغادر قبل الفجر، فالعنوان الدقيق هنا أنفع منه في أي مسار آخر نقوم به.",
      },
    },
    {
      question: {
        en: "Can we stop somewhere in Jeddah before the airport?",
        ar: "هل يمكن التوقف في جدة قبل المطار؟",
      },
      answer: {
        en: "Yes — a few hours at a hotel, lunch on the Corniche, a drop at one address and then another. It is quoted as one journey with the stop built in rather than as two bookings, so say what you have in mind when you enquire and it is priced that way from the start. The same goes for a second pickup at another Taif address on the way out.",
        ar: "نعم — ساعات في فندق، أو غداء على الكورنيش، أو إنزال في عنوان ثم آخر. ويُسعَّر ذلك رحلةً واحدة بتوقف مدرج فيها لا حجزين، فاذكر ما في ذهنك عند الاستفسار ليُسعَّر كذلك من البداية. وكذلك استقبال ثانٍ من عنوان آخر في الطائف عند الخروج.",
      },
    },
    {
      question: {
        en: "What if Al Hada is closed on the morning we travel?",
        ar: "وماذا إن أُغلق طريق الهدا صباح سفرنا؟",
      },
      answer: {
        en: "The journey goes down by Al Sail instead and we tell you before you set off, not at a roadblock. Al Sail is longer, so the arrival moves — which on this route is exactly why the margin belongs in your departure hour rather than in anyone's driving. Al Hada is among the most frequently closed roads in the Kingdom, shutting in fog and heavy rain, and it is prohibited to trucks and large buses every day of the year regardless of weather.",
        ar: "تنزل الرحلة عبر طريق السيل، ونخبرك قبل الانطلاق لا عند الحاجز. وطريق السيل أطول فيتحرك وقت الوصول — وذاك في هذا المسار عين السبب في أن يكون الهامش في ساعة انطلاقك لا في قيادة أحد. والهدا من أكثر طرق المملكة إغلاقًا، يُقفل في الضباب والأمطار الغزيرة، وهو ممنوع على الشاحنات والحافلات الكبيرة كل يوم من أيام السنة بصرف النظر عن الطقس.",
      },
    },
    {
      question: {
        en: "Do you take us to the Haramain station instead of the airport?",
        ar: "هل توصلوننا إلى محطة قطار الحرمين بدل المطار؟",
      },
      answer: {
        en: "Yes. Name the station when you enquire: Jeddah has more than one on the line, they are not near each other, and one of them is at the airport — naming the wrong one is a mistake that costs real time at the worst possible moment. Send the departure time off your ticket and the hour is worked backwards from that exactly as it would be from a flight. We sell no rail tickets, so there is nothing in it for us either way.",
        ar: "نعم. وسمِّ المحطة عند الاستفسار: فلجدة أكثر من محطة على الخط، وليست متقاربة، وإحداها في المطار — وتسمية الخطأ منها غلطة تكلف وقتًا حقيقيًا في أسوأ لحظة ممكنة. وأرسل وقت المغادرة من تذكرتك لتُحسب الساعة عكسيًا منه كما تُحسب من رحلة طيران. ونحن لا نبيع تذاكر قطار، فلا مصلحة لنا في أي الوجهين.",
      },
    },
  ],

  related: [
    {
      routeKey: "jeddahToTaif",
      label: { en: "Jeddah to Taif", ar: "من جدة إلى الطائف" },
      note: {
        en: "The climb, planned forwards instead: four places in Jeddah the journey can start from, and the same road from the sea.",
        ar: "الصعود، مخططًا طرديًا بدلًا من ذلك: أربع نقاط انطلاق في جدة، والطريق نفسه من البحر.",
      },
    },
    {
      routeKey: "taifToMakkah",
      label: { en: "Taif to Makkah", ar: "من الطائف إلى مكة" },
      note: {
        en: "The other way off the mountain: shorter, and timed against a prayer rather than a departure.",
        ar: "النزول الآخر من الجبل: أقصر، ومقيس على صلاة لا على موعد مغادرة.",
      },
    },
    {
      routeKey: "makkahToTaif",
      label: { en: "Makkah to Taif", ar: "من مكة إلى الطائف" },
      note: {
        en: "Where the two roads up the escarpment are set out in full — Al Hada, Al Sail, and which vehicle may take which.",
        ar: "حيث يُبسط الطريقان الصاعدان إلى الحافة بتمامهما — الهدا والسيل، وأي مركبة تسلك أيهما.",
      },
    },
    {
      routeKey: "jeddahAirport",
      label: { en: "Jeddah airport transfers", ar: "التوصيل من مطار جدة" },
      note: {
        en: "The other half of an airport day: arrivals at King Abdulaziz and what to send so the pickup follows the aircraft.",
        ar: "النصف الآخر من يوم المطار: استقبال القادمين في مطار الملك عبدالعزيز وما ترسله ليتبع الاستقبالُ الطائرةَ.",
      },
    },
    {
      routeKey: "taif",
      label: { en: "Taif transfers", ar: "التوصيل في الطائف" },
      note: {
        en: "Before you leave: Taif airport, the Al Hada and Al Shafa highlands, and moving around while you are up there.",
        ar: "قبل أن تغادر: مطار الطائف، ومرتفعات الهدا والشفا، والتنقل ما دمت هناك.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "Taif → Jeddah", ar: "الطائف ← جدة" },
    heading: {
      en: "Send the hour you have to be there",
      ar: "أرسل الساعة التي يجب أن تكون فيها هناك",
    },
    body: {
      en: "Give us the flight or the hour and the two addresses, and a written price comes back with the departure time worked out and said plainly if the margin looks thin. No payment is taken at this stage.",
      ar: "أعطنا الرحلة أو الساعة والعنوانين، ويعود إليك سعر مكتوب مع وقت الانطلاق محسوبًا، ومصارحةً إن بدا الهامش ضيقًا. ولا يُحصَّل أي مبلغ في هذه المرحلة.",
    },
    button: { en: "Get a Taif–Jeddah quote", ar: "اطلب عرض سعر الطائف–جدة" },
  },
};
