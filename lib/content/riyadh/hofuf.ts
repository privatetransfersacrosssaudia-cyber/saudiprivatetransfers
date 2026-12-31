import type { RoutePageContent } from "@/lib/content/riyadh/types";

/**
 * Riyadh to Hofuf.
 *
 * ## Why this page exists, and why it did not before
 *
 * The Al Ahsa hub (lib/content/eastern-province/al-ahsa.ts) carries an
 * owner-confirmed coverage note from 9 Nov 2026 listing intercity routes to
 * Al Ahsa among the things we do not run. The December 2026 partner rate
 * card supersedes it: sheet row 28, route 21, prices Riyadh ⇄ Hofuf at
 * 325–330 km, 3.5–4 hours, sedan 600, full-size SUV 1000, mid-size SUV and
 * van on request. A dated price sheet that lists the route is the owner
 * saying they will drive it. The hub's note and its "how should I get
 * there" answer are updated in the same change so the site does not say two
 * things at once.
 *
 * ## The organising idea
 *
 * Riyadh to Dammam already owns the honest road-or-rail argument, and
 * repeating it here would make the two eastern pages clones. This route has
 * something no other page on the site can claim: **the destination is not a
 * point.**
 *
 * English Wikipedia, "Hofuf": the city is "also known as Al-Hasa or
 * Al-Ahsa", is the seat of the Al-Ahsa Governorate, and had a population of
 * 729,606 as of 2022. English Wikipedia, "Al-Ahsa Governorate": it is the
 * largest governorate in the country by area at approximately 375,000 km²,
 * with a population of 1,104,267 as of 2022, and its seat is Hofuf. English
 * Wikipedia, "Al-Mubarraz": a separate city at Al-Ahsa and "the north gate
 * for Al-Ahsa governorate".
 *
 * So one name means three things, and "take me to Al Ahsa" names an area
 * larger than many countries. That is a real problem for a door-to-door
 * booking and it is the page's spine: the signature element pulls the names
 * apart and says what to send instead.
 *
 * ## A figure deliberately not published
 *
 * Wikipedia gives Al-Mubarraz 837,000 (2020) and Hofuf 729,606 (2022) while
 * also calling Hofuf the second-largest city in the Eastern Province. Those
 * cannot all be true on one definition of a city boundary, so no population
 * race between the two is published here. The governorate's own figures are
 * internally consistent and are the ones used.
 *
 * ## Other things deliberately absent
 *
 * - **No highway number.** Riyadh to Dammam names Highway 40 because that
 *   was sourced. Nothing readable here names the Hofuf road, so it is
 *   described by direction and not by number.
 * - **No train time.** The repo's standing limitation holds: SAR returns 401
 *   to automated requests, and the journey times that surface do so only on
 *   booking aggregators. The railway is acknowledged, never timetabled.
 * - **No station pickup.** The Al Ahsa hub states that station pickups and
 *   drop-offs are not among the services, and that is left standing.
 * - **No oasis touring.** Tours, guided visits, tickets and admission are
 *   all outside the confirmed coverage. The World Heritage listing appears
 *   as the reason people travel, never as something we sell.
 * - **No airport-parity claim.** Rate-card rule 2 names Jeddah, Dammam,
 *   Riyadh, Madinah, Taif, Abha, AlUla, Bahrain and Kuwait. Al Ahsa is not
 *   on that list, so the Riyadh end is stated as including King Khalid
 *   International and the Al Ahsa end is not.
 *
 * ## UNESCO
 *
 * Facts reused from the Al Ahsa hub, which took them from UNESCO's own World
 * Heritage dataset (data.unesco.org, id 1563, read 9 Nov 2026): "Al-Ahsa
 * Oasis, an Evolving Cultural Landscape", inscribed 2018, a serial property
 * of twelve component parts, and UNESCO's own line that with its 2.5 million
 * date palms it is the largest oasis in the world.
 */
export const riyadhToHofuf: RoutePageContent = {
  routeKey: "riyadhToHofuf",
  imageKey: "alahsa-qasr-ibrahim",

  seo: {
    // 47 characters English, 42 Arabic, against the site's 60 ceiling.
    title: {
      en: "Riyadh to Hofuf Private Transfer | From 600 SAR",
      ar: "نقل خاص من الرياض إلى الهفوف | من 600 ريال",
    },
    description: {
      // 149 characters English, 139 Arabic, against the 155 ceiling, price first.
      en: "From 600 SAR per vehicle, one way: Riyadh to Hofuf by private car, 325–330 km in 3.5–4 hours, door to door into the Al Ahsa oasis. Written quotation.",
      ar: "من 600 ريال للمركبة ذهابًا: سيارة خاصة من الرياض إلى الهفوف، 325–330 كم في 3.5–4 ساعات، من الباب إلى الباب في واحة الأحساء. وعرض سعر مكتوب.",
    },
  },

  crumbLabel: { en: "Riyadh to Hofuf", ar: "الرياض إلى الهفوف" },

  hero: {
    eyebrow: { en: "Intercity · east into the oasis", ar: "بين المدن · شرقًا إلى الواحة" },
    h1: {
      en: "Riyadh to Hofuf private transfer",
      ar: "نقل خاص من الرياض إلى الهفوف",
    },
    lead: {
      en: "Three and a half to four hours east of the capital, and the closest of the eastern runs. The part worth getting right before you book is not the road — it is the word Al Ahsa, which means a city, an oasis and the largest governorate in the Kingdom, and only one of those is an address.",
      ar: "ثلاث ساعات ونصف إلى أربع شرق العاصمة، وهي أقرب الرحلات الشرقية. وما يحسن ضبطه قبل الحجز ليس الطريق، بل كلمة «الأحساء»: فهي مدينة وواحة وأكبر محافظات المملكة، وواحدة منها فقط عنوان.",
    },
  },

  stats: [
    {
      label: { en: "Distance", ar: "المسافة" },
      value: { en: "325–330 km", ar: "325–330 كم" },
      note: {
        en: "Closer to Riyadh than Dammam is, and priced below it — the rate card's own figures, not an estimate of ours.",
        ar: "أقرب إلى الرياض من الدمام، وسعرها أقل — وهي أرقام قائمة الأسعار نفسها لا تقديرًا منا.",
      },
    },
    {
      label: { en: "Typical driving time", ar: "زمن القيادة المعتاد" },
      value: { en: "3.5–4 hours", ar: "3.5 إلى 4 ساعات" },
      note: {
        en: "Driving only, in normal conditions. It makes no allowance for a stop, for the last stretch to an address inside the oasis, or for leaving Riyadh at a bad hour.",
        ar: "قيادة فقط وفي الأحوال المعتادة. ولا حساب فيه لتوقف، ولا للمسافة الأخيرة إلى عنوان داخل الواحة، ولا للخروج من الرياض في ساعة سيئة.",
      },
    },
    {
      label: { en: "Where you arrive", ar: "إلى أين تصل" },
      value: { en: "A governorate", ar: "محافظة" },
      note: {
        en: "Al Ahsa covers about 375,000 km², the largest in the Kingdom by area. Hofuf is its seat; Al-Mubarraz is a separate city. Name the one you want.",
        ar: "تمتد الأحساء على نحو 375,000 كم²، وهي أكبر محافظات المملكة مساحةً. والهفوف مقرها، والمبرز مدينة أخرى. فسمِّ التي تريد.",
      },
    },
    {
      label: { en: "Riyadh airport", ar: "مطار الرياض" },
      value: { en: "Same price", ar: "السعر نفسه" },
      note: {
        en: "A pickup at King Khalid International costs the same as one in the city — the rate card's standing rule. It does not run the other way: an Al Ahsa airport leg is quoted on asking.",
        ar: "الاستقبال من مطار الملك خالد الدولي بسعر الاستقبال داخل المدينة — وهي قاعدة قائمة الأسعار. ولا تنعكس: ورحلة مطار الأحساء تُسعَّر عند الطلب.",
      },
    },
  ],

  statsChecked: {
    en: "Distance, driving time and prices are the owner's December 2026 rate card; the area, population and World Heritage figures were last checked against published sources in December 2026.",
    ar: "المسافة وزمن القيادة والأسعار من قائمة أسعار المالك لديسمبر 2026، وروجعت أرقام المساحة والسكان والتراث العالمي على المصادر المنشورة في ديسمبر 2026.",
  },

  overview: {
    heading: {
      en: "The drive is the easy part",
      ar: "القيادة هي الجزء السهل",
    },
    paragraphs: [
      {
        en: "Of everything the capital reaches, this is among the shortest. Three and a half to four hours east and slightly south, across flat open country, on a road that asks nothing of the driver and nothing of you. There is no mountain pass on it, no border, no checkpoint and no stretch where the timing turns delicate. If you have read our Riyadh to Taif or Riyadh to AlUla pages, this is the opposite kind of day.",
        ar: "من بين كل ما تصل إليه العاصمة، هذه من أقصرها. ثلاث ساعات ونصف إلى أربع شرقًا وميلًا إلى الجنوب، عبر أرض منبسطة مفتوحة، على طريق لا يطلب شيئًا من السائق ولا منك. لا ممر جبلي فيه، ولا حدود، ولا نقطة تفتيش، ولا مقطع يدق فيه التوقيت. فإن كنت قرأت صفحتي «الرياض إلى الطائف» أو «الرياض إلى العلا»، فهذا نقيض ذلك اليوم.",
      },
      {
        en: "What does need settling is the other end. Al Ahsa is the largest governorate in the Kingdom by area — about 375,000 km², with a little over 1.1 million people in it. Hofuf is its seat, and in everyday speech the city itself is called Al-Hasa or Al-Ahsa as often as it is called Hofuf. Al-Mubarraz, the governorate's northern gate, is a separate city again. So a booking that says only \"Al Ahsa\" has not yet said where it is going.",
        ar: "والذي يحتاج إلى حسم هو الطرف الآخر. فالأحساء أكبر محافظات المملكة مساحةً — نحو 375,000 كم²، وفيها ما يزيد قليلًا على 1.1 مليون نسمة. والهفوف مقرها، وفي الكلام اليومي تُسمى المدينة نفسها «الأحساء» أو «الحسا» بقدر ما تُسمى «الهفوف». والمبرز، بوابة المحافظة الشمالية، مدينة أخرى. فالحجز الذي يقول «الأحساء» فحسب لم يقل بعدُ إلى أين يمضي.",
      },
      {
        en: "That is not pedantry. It is the difference between a driver who takes you to your door and a driver who reaches the edge of an oasis and makes a phone call. On most of our routes the destination is a city and the address is a detail; here the address is the booking. Everything else on this page — the price, the timing, the vehicle — follows from it.",
        ar: "وليس هذا تشددًا في اللفظ. بل هو الفرق بين سائق يوصلك إلى بابك وسائق يبلغ طرف الواحة فيُجري اتصالًا. ففي معظم مساراتنا تكون الوجهة مدينة والعنوان تفصيلًا؛ أما هنا فالعنوان هو الحجز. وكل ما سوى ذلك في هذه الصفحة — السعر والتوقيت والمركبة — تابع له.",
      },
      {
        en: "People make this drive for ordinary reasons: work in the governorate, family in one of the two cities, a hospital appointment, a weekend out of the capital. And some make it for the oasis itself, which UNESCO inscribed in 2018 and describes, with its 2.5 million date palms, as the largest in the world. We drive you there and drop you at your address. Visits, tours and admission are not ours to arrange and we do not pretend otherwise.",
        ar: "ويقطع الناس هذا الطريق لأسباب عادية: عمل في المحافظة، أو أهل في إحدى المدينتين، أو موعد في مستشفى، أو عطلة نهاية أسبوع بعيدًا عن العاصمة. ويقطعه بعضهم من أجل الواحة نفسها، التي سجلتها اليونسكو سنة 2018 ووصفتها بأنها، بنخيلها البالغ 2.5 مليون نخلة، أكبر واحة في العالم. ونحن نوصلك إليها وننزلك عند عنوانك. أما الزيارات والجولات والتذاكر فليست إلينا، ولا ندّعي غير ذلك.",
      },
    ],
  },

  regionAddress: {
    heading: {
      en: "One name, three places",
      ar: "اسم واحد وثلاثة مواضع",
    },
    lead: {
      en: "Al Ahsa is a governorate, an oasis and — in ordinary speech — a city. Here is what each one is, and the one line that turns it into a drop-off we can quote.",
      ar: "الأحساء محافظة وواحة، وفي الكلام العادي مدينة. وهذا بيان كل واحدة منها، والسطر الذي يحوّلها إلى نقطة إنزال نستطيع تسعيرها.",
    },
    region: {
      name: { en: "Al-Ahsa Governorate", ar: "محافظة الأحساء" },
      detail: {
        en: "The outer ring, and the reason the name alone is not enough. It is the largest governorate in the Kingdom by area, and it holds everything below.",
        ar: "الحلقة الخارجية، وسبب ألا يكفي الاسم وحده. وهي أكبر محافظات المملكة مساحةً، وتضم كل ما دونها.",
      },
      figures: [
        {
          value: { en: "~375,000 km²", ar: "~375,000 كم²" },
          label: { en: "Area — the largest in the Kingdom", ar: "المساحة — الأكبر في المملكة" },
        },
        {
          value: { en: "1,104,267", ar: "1,104,267" },
          label: { en: "Population, 2022", ar: "عدد السكان، 2022" },
        },
        {
          value: { en: "2.5 million", ar: "2.5 مليون" },
          label: { en: "Date palms in the oasis, per UNESCO", ar: "نخلة في الواحة بحسب اليونسكو" },
        },
      ],
    },
    places: [
      {
        name: { en: "Hofuf", ar: "الهفوف" },
        kind: { en: "The seat of the governorate", ar: "مقر المحافظة" },
        detail: {
          en: "The city most people mean, and the one whose name is used interchangeably with the governorate's. If somebody has told you they live \"in Al Ahsa\", this is usually where.",
          ar: "المدينة التي يقصدها أكثر الناس، والتي يتبادل اسمها مع اسم المحافظة. فإن قيل لك إن أحدهم يسكن «في الأحساء»، فهذه هي غالبًا.",
        },
        send: {
          en: "The district and the full address, not just \"Hofuf\".",
          ar: "الحي والعنوان كاملًا، لا «الهفوف» وحدها.",
        },
      },
      {
        name: { en: "Al-Mubarraz", ar: "المبرز" },
        kind: { en: "A separate city, the northern gate", ar: "مدينة أخرى، البوابة الشمالية" },
        detail: {
          en: "Not a district of Hofuf and not a suburb of it — a city of its own, north of it, and the gate the governorate is entered by from that side. Sending a driver to Hofuf when you meant here costs real time at the end of a four-hour drive.",
          ar: "ليست حيًّا من الهفوف ولا ضاحية لها — بل مدينة قائمة بذاتها شمالها، وهي البوابة التي تُدخل منها المحافظة من تلك الجهة. وإرسال السائق إلى الهفوف وأنت تريد هنا يكلف وقتًا حقيقيًا في آخر رحلة من أربع ساعات.",
        },
        send: {
          en: "Say Al-Mubarraz by name, then the district.",
          ar: "قل «المبرز» باسمها، ثم الحي.",
        },
      },
      {
        name: { en: "Somewhere in the oasis", ar: "موضع في الواحة" },
        kind: { en: "A farm, a rest house, a wedding hall", ar: "مزرعة أو استراحة أو قاعة" },
        detail: {
          en: "The oasis is cultivated land threaded with roads, not a park with a gate. Places in it are often known by the owner's name or by a landmark rather than by a street, and the last few kilometres can be unlit.",
          ar: "الواحة أرض مزروعة تتخللها الطرق، لا حديقة لها باب. ومواضعها تُعرف غالبًا باسم صاحبها أو بمعلم لا بشارع، وقد تكون الكيلومترات الأخيرة غير مضاءة.",
        },
        send: {
          en: "A pin, and a phone number that will answer at the far end.",
          ar: "موقعًا على الخريطة، ورقمًا يُجاب عليه في الطرف الآخر.",
        },
      },
    ],
    points: [
      {
        name: { en: "Al-Ahsa International Airport", ar: "مطار الأحساء الدولي" },
        detail: {
          en: "We run airport transfers here, but the rate card's airport-equals-city rule names other cities and not this one — so an airport leg is quoted on asking rather than assumed to match.",
          ar: "نقوم بالنقل من هذا المطار وإليه، غير أن قاعدة «المطار بسعر المدينة» في قائمة الأسعار تسمي مدنًا أخرى لا هذه — فرحلة المطار تُسعَّر عند الطلب لا تُفترض مطابقة.",
        },
      },
      {
        name: { en: "The railway station", ar: "محطة القطار" },
        detail: {
          en: "Hofuf has one, on the line between Riyadh and Dammam. Station pickups and drop-offs are not among the services we offer, and saying so is more use to you than a maybe.",
          ar: "في الهفوف محطة على الخط بين الرياض والدمام. والاستقبال من المحطات والإنزال فيها ليسا من خدماتنا، وقول ذلك أنفع لك من «ربما».",
        },
      },
    ],
    source: {
      en: "Area, population and the seat of the governorate: English Wikipedia, \"Al-Ahsa Governorate\" and \"Hofuf\". Al-Mubarraz as a separate city and the governorate's northern gate: English Wikipedia, \"Al-Mubarraz\". The date palms and the 2018 inscription: UNESCO's World Heritage dataset.",
      ar: "المساحة والسكان ومقر المحافظة: ويكيبيديا الإنجليزية، «محافظة الأحساء» و«الهفوف». والمبرز مدينة قائمة وبوابة شمالية: ويكيبيديا الإنجليزية، «المبرز». والنخيل وتسجيل 2018: قاعدة بيانات التراث العالمي لليونسكو.",
    },
    footnote: {
      en: "None of this changes the published price, which is for the journey between the two ends. It changes whether the journey finishes at your door or near it.",
      ar: "ولا شيء من هذا يغير السعر المنشور، فهو للرحلة بين الطرفين. وإنما يغير أن تنتهي الرحلة عند بابك أو قربه.",
    },
  },

  stages: {
    heading: { en: "How the drive goes", ar: "كيف تمضي الرحلة" },
    lead: {
      en: "In order, from a Riyadh address to a drop-off inside the governorate, on the direct route and in normal conditions.",
      ar: "بالترتيب، من عنوان في الرياض إلى نقطة إنزال داخل المحافظة، على الطريق المباشر وفي الأحوال المعتادة.",
    },
    items: [
      {
        name: { en: "Getting out of Riyadh", ar: "الخروج من الرياض" },
        detail: {
          en: "The least predictable part of the whole day, and the only part where the hour you chose matters. Leaving a northern district in the morning peak can add most of an hour before the city is behind you; the same trip at nine on a Friday barely registers.",
          ar: "أقل أجزاء اليوم كله قابلية للتوقع، والجزء الوحيد الذي تهم فيه الساعة التي اخترت. فالخروج من حي شمالي في ذروة الصباح قد يضيف قرابة ساعة قبل أن تخلّف المدينة وراءك؛ والرحلة نفسها في التاسعة من يوم جمعة لا تكاد تُحس.",
        },
      },
      {
        name: { en: "East and slightly south", ar: "شرقًا وميلًا إلى الجنوب" },
        detail: {
          en: "Open country, level and uncomplicated. This is the long middle of the journey and there is honestly not much in it — which is the point of a private car on a route like this: you are not driving it.",
          ar: "أرض مفتوحة منبسطة غير معقدة. وهذا هو الوسط الطويل من الرحلة، وليس فيه كثير شيء بصراحة — وذاك عين فائدة السيارة الخاصة في طريق كهذا: أنك لست من يقودها.",
        },
      },
      {
        name: { en: "One stop, if you want one", ar: "توقف واحد إن أردت" },
        detail: {
          en: "Most people take a break somewhere in the middle. Say so when you book and it is in the plan rather than in the driving time, which is quoted without it.",
          ar: "يأخذ أكثر الناس استراحة في مكان ما من الوسط. فقل ذلك عند الحجز ليكون في الخطة لا في زمن القيادة، فهو مُقدَّر من دونه.",
        },
      },
      {
        name: { en: "The green starts", ar: "حين يبدأ الأخضر" },
        detail: {
          en: "The approach to the oasis is the one stretch of this drive anybody remembers: date palms where there was nothing, and a lot of them. It is also the point at which a vague address starts to matter.",
          ar: "الاقتراب من الواحة هو المقطع الوحيد من هذه الرحلة الذي يعلق في الذاكرة: نخيل حيث لم يكن شيء، ونخيل كثير. وهو أيضًا الموضع الذي يبدأ فيه العنوان المبهم أن يكلّف.",
        },
      },
      {
        name: { en: "The last few kilometres", ar: "الكيلومترات الأخيرة" },
        detail: {
          en: "Hofuf, Al-Mubarraz or a place off a farm road — three quite different endings to the same journey. This is the stretch the quotation cannot shorten and a good address can.",
          ar: "الهفوف أو المبرز أو موضع على طريق مزرعة — ثلاث نهايات مختلفة لرحلة واحدة. وهذا هو المقطع الذي لا يختصره عرض السعر ويختصره العنوان الجيد.",
        },
      },
    ],
  },

  interlude: {
    imageKey: "alahsa-qaysariyah",
    quote: {
      en: "Four hours from the capital, and the oldest trading street in the governorate is still a street.",
      ar: "أربع ساعات من العاصمة، وأقدم سوق في المحافظة ما زال سوقًا.",
    },
    support: {
      en: "Suq al-Qaysariyah in Hofuf, one of the twelve component parts of the World Heritage listing. We drive you to the city; what you do there is yours to arrange.",
      ar: "سوق القيصرية في الهفوف، أحد العناصر الاثني عشر في قائمة التراث العالمي. نوصلك إلى المدينة، وما تصنعه فيها شأنك ترتبه.",
    },
  },

  pickup: {
    heading: { en: "Pickup in Riyadh", ar: "الاستقبال في الرياض" },
    paragraphs: [
      {
        en: "Any address in the city, and King Khalid International at the same price — that is the rate card's own standing rule, and it is one of the few places on this site where the airport genuinely costs what the city costs.",
        ar: "أي عنوان في المدينة، ومطار الملك خالد الدولي بالسعر نفسه — وتلك قاعدة قائمة الأسعار القائمة، وهي من المواضع القليلة في هذا الموقع التي يكلف فيها المطار ما تكلفه المدينة فعلًا.",
      },
      {
        en: "Riyadh is large enough that the district changes the start as much as the hour does. A pickup in the north and a pickup in the south are not the same journey out of the city, so send the district with the address rather than the address alone.",
        ar: "والرياض من السعة بحيث يغير الحيُّ بدايةَ الرحلة بقدر ما تغيرها الساعة. فالاستقبال من الشمال ليس كالاستقبال من الجنوب خروجًا من المدينة، فأرسل الحي مع العنوان لا العنوان وحده.",
      },
      {
        en: "If you are arriving at King Khalid and going straight on, send the airline and the flight number rather than a clock time. A flight number moves when the aircraft moves; an hour you typed does not.",
        ar: "وإن كنت واصلًا إلى مطار الملك خالد ومتجهًا مباشرة، فأرسل شركة الطيران ورقم الرحلة بدل ساعة بعينها. فرقم الرحلة يتحرك بحركة الطائرة، والساعة التي كتبتها لا تتحرك.",
      },
    ],
  },

  dropoff: {
    heading: { en: "Arriving in Al Ahsa", ar: "الوصول إلى الأحساء" },
    paragraphs: [
      {
        en: "Name the city first — Hofuf or Al-Mubarraz — and then the district and the address. The two are near each other on a map of the Kingdom and not near each other at the end of a four-hour drive.",
        ar: "سمِّ المدينة أولًا — الهفوف أو المبرز — ثم الحي والعنوان. فهما متجاورتان على خريطة المملكة وغير متجاورتين في آخر رحلة من أربع ساعات.",
      },
      {
        en: "For a farm, a rest house or anywhere reached off an oasis road, send a pin and a number that will answer. Places in the groves are often known by a family name or a landmark rather than by a street, and the last stretch can be unlit after dark.",
        ar: "وللمزرعة أو الاستراحة أو أي موضع يُبلغ من طريق في الواحة، أرسل موقعًا على الخريطة ورقمًا يُجاب عليه. فمواضع البساتين تُعرف غالبًا باسم أسرة أو بمعلم لا بشارع، وقد يكون المقطع الأخير غير مضاء بعد المغرب.",
      },
      {
        en: "Stopping somewhere before the final address — one drop and then another, or an hour at a first address while somebody collects a key — is one journey with the stop built into the quotation, not two bookings. Say so when you enquire and it is priced that way from the start.",
        ar: "والتوقف في موضع قبل العنوان الأخير — إنزال ثم آخر، أو ساعة عند عنوان أول ريثما يأخذ أحدهم مفتاحًا — رحلة واحدة بتوقفها مدرجًا في عرض السعر، لا حجزان. فقل ذلك عند الطلب تُسعَّر هكذا من البداية.",
      },
    ],
  },

  practical: {
    heading: { en: "Worth settling before the day", ar: "ما يحسُن حسمه قبل الموعد" },
    items: [
      {
        heading: { en: "The vehicle, and the two prices that are not printed", ar: "المركبة والسعران غير المطبوعين" },
        paragraphs: [
          {
            en: "The card prints a sedan at 600 and a full-size SUV at 1000 for this route, and leaves the mid-size SUV and the van marked \"Ask us\". That is not particular to Al Ahsa — the Dammam and Taif runs out of Riyadh are priced the same way — and it does not mean the vehicle is unavailable. It means the number is given when you ask rather than printed in advance.",
            ar: "تطبع القائمة للسيارة السيدان 600 ولسيارة الدفع الرباعي الكبيرة 1000 في هذا المسار، وتترك المتوسطة والفان بعلامة «اسألنا». وليس هذا خاصًا بالأحساء — فرحلتا الدمام والطائف من الرياض مسعَّرتان كذلك — ولا يعني أن المركبة غير متاحة. بل يعني أن الرقم يُعطى عند السؤال لا يُطبع سلفًا.",
          },
          {
            en: "A sedan takes up to three passengers and a van or a full-size SUV up to seven. On a four-hour drive the bags decide it more often than the seats do, so send the real number of each.",
            ar: "تتسع السيدان لثلاثة ركاب، ويتسع الفان أو الدفع الرباعي الكبيرة لسبعة. وفي رحلة من أربع ساعات تحسمها الحقائب أكثر مما تحسمها المقاعد، فأرسل العدد الحقيقي لكل منهما.",
          },
        ],
      },
      {
        heading: { en: "What time to leave Riyadh", ar: "متى تخرج من الرياض" },
        paragraphs: [
          {
            en: "The only variable worth thinking about on this route sits at the Riyadh end, not the Al Ahsa one. Getting clear of the capital in a morning peak can cost the best part of an hour; the open road afterwards gives none of it back, because there is nothing on it to make up time against.",
            ar: "المتغير الوحيد الجدير بالتفكير في هذا المسار عند طرف الرياض لا عند طرف الأحساء. فالخروج من العاصمة في ذروة الصباح قد يكلف جُلّ ساعة؛ والطريق المفتوح بعده لا يعيد منها شيئًا، إذ ليس فيه ما يُعوَّض به الوقت.",
          },
          {
            en: "If something at the far end has a time on it, tell us what and when. We will say plainly if the margin looks thin rather than agree to an hour and hope.",
            ar: "فإن كان في الطرف الآخر ما له وقت، فأخبرنا ما هو ومتى. وسنصارحك إن بدا الهامش ضيقًا بدل أن نوافق على ساعة ونرجو.",
          },
        ],
      },
      {
        heading: { en: "Arriving after dark", ar: "الوصول بعد المغرب" },
        paragraphs: [
          {
            en: "A city address is a city address at any hour. A place off a farm road is not: the oasis roads are working agricultural roads, some unlit, and a landmark that is obvious at four in the afternoon is not obvious at ten at night.",
            ar: "عنوان المدينة عنوان المدينة في أي ساعة. أما موضع على طريق مزرعة فلا: فطرق الواحة طرق زراعية عاملة، بعضها غير مضاء، والمعلم الظاهر في الرابعة عصرًا ليس ظاهرًا في العاشرة ليلًا.",
          },
          {
            en: "A pin and a phone number that answers solve this completely, and nothing else does. Send both if you are arriving late.",
            ar: "وموقع على الخريطة ورقم يُجاب عليه يحلان هذا تمامًا، ولا يحله سواهما. فأرسلهما إن كنت واصلًا متأخرًا.",
          },
        ],
      },
      {
        heading: { en: "What the price is, and is not", ar: "ما السعر وما ليس به" },
        paragraphs: [
          {
            en: "Every figure here is a starting price for the whole vehicle, one way, in Saudi riyals — not per person — and it covers the drive from your address to your drop-off. The exact price depends on the two addresses, the date and the vehicle, and it is confirmed in writing before anything is booked.",
            ar: "كل رقم هنا سعر بداية للمركبة كاملة، ذهابًا، بالريال السعودي — لا لكل مقعد — ويشمل الرحلة من عنوانك إلى نقطة إنزالك. والسعر الدقيق يعتمد على العنوانين والتاريخ والمركبة، ويُؤكَّد كتابةً قبل أي حجز.",
          },
          {
            en: "It is the same price in both directions: the rate card marks this route as one price each way, so coming back costs what going out costs. Prices can be discussed.",
            ar: "وهو السعر نفسه في الاتجاهين: فقائمة الأسعار تضع لهذا المسار سعرًا واحدًا ذهابًا وإيابًا، فالعودة بما يكلفه الذهاب. والأسعار قابلة للنقاش.",
          },
        ],
      },
    ],
  },

  booking: {
    heading: { en: "What to send for a quotation", ar: "ما ترسله لطلب عرض السعر" },
    paragraphs: [
      {
        en: "The Riyadh address or the flight number, the city at the other end — Hofuf or Al-Mubarraz — and then the district or a pin. Add the date, the hour, how many people and how many bags, and anything at the far end that has a time on it.",
        ar: "عنوان الرياض أو رقم الرحلة، والمدينة في الطرف الآخر — الهفوف أو المبرز — ثم الحي أو موقعًا على الخريطة. وأضف التاريخ والساعة وعدد الأشخاص وعدد الحقائب، وما في الطرف الآخر مما له وقت.",
      },
      {
        en: "You get a price for the whole vehicle in writing before anything is booked. Nothing is charged here and nothing is confirmed until you say so.",
        ar: "ويصلك سعر للمركبة كاملة كتابةً قبل أي حجز. ولا يُستوفى هنا مبلغ ولا يُؤكَّد شيء حتى تقول أنت.",
      },
    ],
  },

  faqHeading: {
    en: "Questions people ask about this journey",
    ar: "أسئلة تُطرح عن هذه الرحلة",
  },

  faqs: [
    {
      question: {
        en: "How long does it take to drive from Riyadh to Hofuf?",
        ar: "كم تستغرق القيادة من الرياض إلى الهفوف؟",
      },
      answer: {
        en: "Three and a half to four hours for 325–330 km, which is driving time on the direct route in normal conditions. It does not include a stop, the last stretch to an address inside the governorate, or the time it takes to get clear of Riyadh at a busy hour — and that last one is the only part of this journey that varies much.",
        ar: "من ثلاث ساعات ونصف إلى أربع لمسافة 325–330 كم، وهو زمن قيادة على الطريق المباشر في الأحوال المعتادة. ولا يشمل توقفًا، ولا المقطع الأخير إلى عنوان داخل المحافظة، ولا زمن الخروج من الرياض في ساعة مزدحمة — وذاك الأخير هو الجزء الوحيد المتغير كثيرًا في هذه الرحلة.",
      },
    },
    {
      question: {
        en: "Is Hofuf the same place as Al Ahsa?",
        ar: "هل الهفوف هي الأحساء نفسها؟",
      },
      answer: {
        en: "Both and neither, which is why we give it a section of its own. Al-Ahsa is a governorate — the largest in the Kingdom by area, about 375,000 km² — and Hofuf is the city that is its seat. In everyday speech the city itself is called Al-Ahsa or Al-Hasa as often as Hofuf. Al-Mubarraz is a third name and a separate city. For a booking, name the city and then the district: \"Al Ahsa\" on its own is an area, not an address.",
        ar: "هي هي وليست هي، ولذلك أفردنا لها قسمًا. فالأحساء محافظة — أكبر محافظات المملكة مساحةً، نحو 375,000 كم² — والهفوف المدينة التي هي مقرها. وفي الكلام اليومي تُسمى المدينة نفسها «الأحساء» أو «الحسا» بقدر ما تُسمى «الهفوف». والمبرز اسم ثالث ومدينة أخرى. وللحجز: سمِّ المدينة ثم الحي، فـ«الأحساء» وحدها منطقة لا عنوان.",
      },
    },
    {
      question: {
        en: "Should we take the train instead?",
        ar: "أنأخذ القطار بدلًا من ذلك؟",
      },
      answer: {
        en: "Possibly, and we would rather say so than sell you a car you do not need. Hofuf has a station on the line between Riyadh and Dammam, and for one or two people travelling light it is a real option. We do not publish its times or fares — the operator does not make them readable to us — and station pickups are not among the services we offer, so check with the railway directly. The car earns its place when there are bags, a group, an hour no train serves, a stop on the way, or an address the station leaves you a taxi ride short of.",
        ar: "ربما، ونقول ذلك ولا نبيعك سيارة لا تحتاجها. ففي الهفوف محطة على الخط بين الرياض والدمام، ولشخص أو شخصين بأمتعة خفيفة هي خيار حقيقي. ولا ننشر مواعيدها ولا أجورها — فالمشغّل لا يتيحها لنا على نحو يُقرأ — والاستقبال من المحطات ليس من خدماتنا، فراجع السكة الحديد مباشرة. وتستحق السيارة مكانها متى كانت هناك حقائب، أو مجموعة، أو ساعة لا يخدمها قطار، أو توقف في الطريق، أو عنوان تتركك المحطة منه على مسافة أجرة.",
      },
    },
    {
      question: {
        en: "Can you take us to a farm or a rest house in the oasis?",
        ar: "أتوصلوننا إلى مزرعة أو استراحة في الواحة؟",
      },
      answer: {
        en: "Yes, as a drop-off at an address like any other. Send a pin and a phone number that will answer at the far end: places in the groves are often known by a family name or a landmark rather than by a street, and some of the roads are unlit. What we do not do is the visit itself — oasis tours, guided trips, tickets and admission are not ours to arrange.",
        ar: "نعم، إنزالًا عند عنوان كسائر العناوين. فأرسل موقعًا على الخريطة ورقمًا يُجاب عليه في الطرف الآخر: فمواضع البساتين تُعرف غالبًا باسم أسرة أو بمعلم لا بشارع، وبعض الطرق غير مضاء. أما الزيارة نفسها فلا نقوم بها — فجولات الواحة والرحلات المصحوبة والتذاكر والدخول ليست إلينا.",
      },
    },
    {
      question: {
        en: "Why is there no price for the van on this route?",
        ar: "لماذا لا يوجد سعر للفان في هذا المسار؟",
      },
      answer: {
        en: "Because the rate card marks the mid-size SUV and the van \"Ask us\" on this row rather than printing a figure. It is the card's ordinary shape for a route of this length — the Dammam and Taif runs out of Riyadh are the same — and it does not mean the vehicle is unavailable. Tell us the party and the bags and you get the number for the vehicle you actually need, in writing.",
        ar: "لأن قائمة الأسعار تضع في هذا السطر علامة «اسألنا» للدفع الرباعي المتوسطة وللفان بدل طبع رقم. وهي الصورة المعتادة في القائمة لمسار بهذا الطول — فرحلتا الدمام والطائف من الرياض كذلك — ولا تعني أن المركبة غير متاحة. فأخبرنا بعدد الركاب والحقائب يصلك رقم المركبة التي تحتاجها فعلًا، كتابةً.",
      },
    },
    {
      question: {
        en: "Do you pick up from King Khalid International?",
        ar: "هل تستقبلون من مطار الملك خالد الدولي؟",
      },
      answer: {
        en: "Yes, and at the same price as a pickup in the city — that is the rate card's standing rule for Riyadh. Send the airline and the flight number rather than a clock time so the pickup follows the aircraft. The rule does not run the other way for this route: the card names other cities for airport parity and not Al Ahsa, so a leg to or from Al-Ahsa International Airport is quoted on asking.",
        ar: "نعم، وبسعر الاستقبال داخل المدينة — وتلك قاعدة قائمة الأسعار القائمة للرياض. فأرسل شركة الطيران ورقم الرحلة بدل ساعة بعينها ليتبع الاستقبالُ الطائرةَ. ولا تنعكس القاعدة في هذا المسار: فالقائمة تسمي مدنًا أخرى في مطابقة سعر المطار ولا تسمي الأحساء، فرحلة من مطار الأحساء الدولي أو إليه تُسعَّر عند الطلب.",
      },
    },
    {
      question: {
        en: "Can the driver wait and bring us back the same day?",
        ar: "أينتظر السائق ويعيدنا في اليوم نفسه؟",
      },
      answer: {
        en: "Tell us what you have in mind and we will quote it. Seven to eight hours of driving plus whatever you are there for makes a long day, and a day of that shape is priced as the arrangement it is rather than as two separate journeys. We do not publish a waiting-time allowance, so ask rather than assume one.",
        ar: "أخبرنا بما في ذهنك نُسعِّره لك. فسبع إلى ثماني ساعات قيادة، فوق ما جئت له، يومٌ طويل، واليوم بهذه الصورة يُسعَّر ترتيبًا كما هو لا رحلتين منفصلتين. ولا ننشر بدل انتظار، فاسأل ولا تفترض.",
      },
    },
    {
      question: {
        en: "Is the price different coming back from Hofuf to Riyadh?",
        ar: "أيختلف السعر في العودة من الهفوف إلى الرياض؟",
      },
      answer: {
        en: "No. The rate card marks this route as one price in both directions, so the return costs what the outbound costs. Ask for both legs in the same enquiry and they are quoted together rather than as two bookings that happen to be in opposite directions.",
        ar: "لا. فقائمة الأسعار تضع لهذا المسار سعرًا واحدًا في الاتجاهين، فالعودة بما يكلفه الذهاب. فاطلب الرحلتين في طلب واحد تُسعَّرا معًا لا حجزين اتفق أنهما في اتجاهين متقابلين.",
      },
    },
  ],

  related: [
    {
      routeKey: "alAhsa",
      label: { en: "Al Ahsa transfers", ar: "التوصيل في الأحساء" },
      note: {
        en: "The destination itself: the airport, hotels in Hofuf and Al-Mubarraz, and what the World Heritage oasis actually consists of.",
        ar: "الوجهة نفسها: المطار وفنادق الهفوف والمبرز، وما تتكون منه واحة التراث العالمي فعلًا.",
      },
    },
    {
      routeKey: "dammamToHofuf",
      label: { en: "Dammam to Hofuf", ar: "الدمام إلى الهفوف" },
      note: {
        en: "The same oasis from the Gulf instead: 160 km and an hour and three quarters, short enough that the day return is the usual booking.",
        ar: "الواحة نفسها من الخليج بدلًا من ذلك: 160 كم وساعة وثلاثة أرباع، قصيرة بحيث تكون رحلة اليوم الواحد هي الحجز المعتاد.",
      },
    },
    {
      routeKey: "riyadhToDammam",
      label: { en: "Riyadh to Dammam", ar: "الرياض إلى الدمام" },
      note: {
        en: "The other road east, longer and busier, and the page that weighs the car against the train in earnest.",
        ar: "الطريق الآخر شرقًا، أطول وأزحم، وهي الصفحة التي توازن بين السيارة والقطار بجد.",
      },
    },
    {
      routeKey: "riyadhToAlKhobar",
      label: { en: "Riyadh to Al Khobar", ar: "الرياض إلى الخبر" },
      note: {
        en: "Further up the Gulf coast, priced separately from Dammam and not the same journey.",
        ar: "أبعد على ساحل الخليج، مسعَّرة على حدة عن الدمام وليست الرحلة نفسها.",
      },
    },
    {
      routeKey: "alAhsaAirport",
      label: { en: "Al Ahsa airport transfers", ar: "النقل من مطار الأحساء" },
      note: {
        en: "If you are flying in rather than driving: arrivals at Al-Ahsa International and the road on to either city.",
        ar: "إن كنت قادمًا جوًّا لا برًّا: الوصول إلى مطار الأحساء الدولي والطريق إلى أي المدينتين.",
      },
    },
    {
      routeKey: "riyadh",
      label: { en: "Riyadh transfers", ar: "التوصيل في الرياض" },
      note: {
        en: "Everything that starts in the capital — the airport, the stations, and the other intercity journeys out of it.",
        ar: "كل ما يبدأ من العاصمة — المطار والمحطات وسائر الرحلات بين المدن انطلاقًا منها.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "Riyadh to Hofuf", ar: "الرياض إلى الهفوف" },
    heading: {
      en: "Tell us which end of the oasis",
      ar: "أخبرنا بأي طرف من الواحة",
    },
    body: {
      en: "The city, the district and the date are enough to price it. Send them and a written quotation for the whole vehicle comes back.",
      ar: "المدينة والحي والتاريخ تكفي لتسعيرها. فأرسلها يعُد إليك عرض سعر مكتوب للمركبة كاملة.",
    },
    button: { en: "Get a Riyadh–Hofuf quote", ar: "اطلب عرض سعر الرياض–الهفوف" },
  },
};
