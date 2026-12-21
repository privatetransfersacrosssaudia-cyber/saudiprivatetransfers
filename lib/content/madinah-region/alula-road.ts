import type { RoutePageContent } from "@/lib/content/riyadh/types";

/**
 * Madinah to AlUla — the route page.
 *
 * ## Why this page exists, given the AlUla hub already mentions the drive
 *
 * `lib/content/madinah-region/alula.ts` is a destination page: what AlUla is,
 * the airport, the journeys between the town and the sites, and a short
 * section on the road from Madinah. This is the journey itself. The split is
 * the same one the site already makes between `/riyadh/` and
 * `/riyadh-to-alula/`, and the two must not restate each other — the hub says
 * where you are going, this page says how the day goes.
 *
 * It is also the first route page on the site that departs from Madinah. The
 * other twenty-five city-pair routes all set off from Riyadh, Dammam, Jeddah,
 * Makkah or an inbound foreign city, which left the second holiest city in
 * Islam with a hub, an airport page, a station page, a ziyarat page and a
 * hotel page, and no intercity route at all. (Twenty-five is the count of
 * directories under app/[locale] matching `*-to-*`, less this page, the
 * city-to-city index and the country-level cross-border pages.)
 *
 * ## The distance, and why it is not the rate card's
 *
 * The owner's rate card prices sheet row 13 at 330 km and 3 hours 30 min.
 * The site's researched position, already published on the AlUla hub, is
 * **about 383 km and four to five hours**, through Khaybar — the Saudi Press
 * Agency's figure of 14 August 2026, as reported by Arab News. Published
 * figures for this road run from roughly 290 km to 383 km because they
 * measure between different points, and `alula.ts` carries an explicit
 * instruction not to quietly narrow that range back.
 *
 * So this page uses the sourced figure and names its source, and the fare
 * record's distance and duration cells go unread. See the comment on
 * `madinahAlUla` in lib/content/long-haul/fares.ts. The price is unaffected —
 * the sheet prices the journey, not the kilometre.
 *
 * ## Facts, and where each came from
 *
 * - AlUla is in Medina Province, about 350 km north-west of Medina, and was
 *   known in antiquity as Dadan — English Wikipedia, "Al-Ula". The province
 *   detail is why the page can say the drive never leaves one region.
 * - Khaybar is an oasis in Medina Province some 153 km north of Medina —
 *   English Wikipedia, "Khaybar". That is roughly the drive's midpoint and
 *   the one named place on it.
 * - Hegra: on the UNESCO World Heritage List since 2008, about 22 km from
 *   central AlUla, more than 110 tombs. Elephant Rock about 11 km north of
 *   the Old Town. AlUla's population about 60,103 at the 2022 census. All
 *   from the research already cited in alula.ts; not re-derived here.
 * - Sunrise and sunset are computed on the reader's device from AlUla's
 *   coordinates, 26.6089 N, 37.9236 E — English Wikipedia, "Al-Ula".
 *
 * ## What this page does not say
 *
 * No opening hours, ticket prices or permit rules for any AlUla site. They
 * change, they are the Royal Commission's to publish, and a transfer company
 * stating them wrongly is worse than one staying quiet. The page gets a
 * traveller there in daylight and stops. No claim about flight frequency
 * between Madinah and AlUla either, for the reason the Riyadh–AlUla page
 * already gives: nothing we trust publishes it.
 */
export const madinahToAlUla: RoutePageContent = {
  routeKey: "madinahToAlUla",
  imageKey: "alula-elephant-rock",

  seo: {
    // 54 characters.
    title: {
      en: "Madinah to AlUla Private Transfer | From 800 SAR",
      ar: "نقل خاص من المدينة المنورة إلى العُلا | من 800 ريال",
    },
    description: {
      // 153 characters. The site's ceiling is 155 — the length Google shows
      // before it truncates — and the price leads, as on every other route.
      en: "From 800 SAR per vehicle, one way: Madinah to AlUla by private car, about 383 km and four to five hours via Khaybar. When to leave to arrive in daylight.",
      ar: "من 800 ريال للمركبة ذهابًا: سيارة خاصة من المدينة المنورة إلى العُلا، نحو 383 كم وأربع إلى خمس ساعات عبر خيبر. ومتى تنطلق لتصل والنهار باقٍ.",
    },
  },

  crumbLabel: { en: "Madinah to AlUla", ar: "المدينة المنورة إلى العُلا" },

  hero: {
    eyebrow: { en: "Intercity · Madinah Region", ar: "بين المدن · منطقة المدينة المنورة" },
    h1: {
      en: "Madinah to AlUla private transfer",
      ar: "نقل خاص من المدينة المنورة إلى العُلا",
    },
    lead: {
      en: "About 383 km north-west through Khaybar, four to five hours, and the whole way inside one province. The thing worth planning is not the road but the hour you leave — nearly everything you are going to see is outdoors and unlit.",
      ar: "نحو 383 كم شمالًا غربًا عبر خيبر، وأربع إلى خمس ساعات، والطريق كله داخل منطقة واحدة. وما يستحق التخطيط ليس الطريق بل ساعة انطلاقك — فجُلّ ما ستراه في الهواء الطلق بلا إضاءة.",
    },
  },

  stats: [
    {
      label: { en: "Approximate distance", ar: "المسافة التقريبية" },
      value: { en: "~383 km", ar: "~383 كم" },
      note: {
        en: "The Saudi Press Agency's figure of August 2026, as reported by Arab News. Published figures for this road run from about 290 km upward because they measure between different points, so your own distance depends on the pickup and where you are staying in AlUla.",
        ar: "رقم وكالة الأنباء السعودية في أغسطس 2026، وفق ما نقلته «عرب نيوز». وتبدأ الأرقام المنشورة لهذا الطريق من نحو 290 كم فصاعدًا لأنها تقيس بين نقاط مختلفة، فمسافتك أنت تتوقف على نقطة الانطلاق ومكان إقامتك في العُلا.",
      },
    },
    {
      label: { en: "Typical driving time", ar: "زمن القيادة المعتاد" },
      value: { en: "4–5 hours", ar: "4–5 ساعات" },
      note: {
        en: "The same source, for driving alone. A stop for prayer, fuel or a meal is additional, and on this road a stop is normal rather than exceptional.",
        ar: "المصدر نفسه، للقيادة وحدها. أما التوقف للصلاة أو الوقود أو الطعام فإضافي، وهو على هذا الطريق معتاد لا استثنائي.",
      },
    },
    {
      label: { en: "On the way", ar: "في الطريق" },
      value: { en: "Khaybar", ar: "خيبر" },
      note: {
        en: "The one substantial place between the two, an oasis about 153 km north of Madinah. After it the road runs a long way with little on it.",
        ar: "المكان الوحيد المعتبر بينهما، وهي واحة تبعد نحو 153 كم شمال المدينة المنورة. وبعدها يمتد الطريق طويلًا وليس عليه كثير شيء.",
      },
    },
    {
      label: { en: "Rail alternative", ar: "البديل بالقطار" },
      value: { en: "None", ar: "لا يوجد" },
      note: {
        en: "The Haramain line runs between Madinah, Jeddah and Makkah and does not go north. For AlUla it is the road or a flight.",
        ar: "يسير قطار الحرمين بين المدينة المنورة وجدة ومكة ولا يتجه شمالًا. فإلى العُلا يبقى الطريق البري أو الطيران.",
      },
    },
  ],

  statsChecked: {
    en: "Distance and driving time last checked against published sources in December 2026.",
    ar: "روجعت المسافة وزمن القيادة على المصادر المنشورة في ديسمبر 2026.",
  },

  overview: {
    heading: { en: "What this drive actually is", ar: "ما حقيقة هذه الرحلة" },
    paragraphs: [
      {
        en: "Madinah and AlUla sit in the same province, which surprises people who assume a four-hour drive must cross into somewhere else. It does not. The road goes north-west out of Madinah, passes Khaybar at roughly the halfway mark, and then runs through open country until the sandstone starts rising on either side and you are in the AlUla valley.",
        ar: "تقع المدينة المنورة والعُلا في منطقة واحدة، وهو ما يفاجئ من يظن أن رحلة من أربع ساعات لا بد أن تعبر إلى مكان آخر. وليس الأمر كذلك. يخرج الطريق شمالًا غربًا من المدينة المنورة، ويمر بخيبر عند منتصفه تقريبًا، ثم يمضي في أرض مفتوحة حتى يبدأ الحجر الرملي بالارتفاع على الجانبين فإذا أنت في وادي العُلا.",
      },
      {
        en: "A private transfer here means one vehicle reserved for your party and a price agreed in writing beforehand. Nobody else is picked up along the way, and on a road this empty that matters more than it does in a city: there is no second vehicle to change into and no obvious place to wait for one.",
        ar: "والنقل الخاص هنا يعني مركبة واحدة محجوزة لمجموعتك وسعرًا متفقًا عليه كتابةً مسبقًا. فلا يُقلّ أحد غيركم في الطريق، وهذا على طريق بهذا الخلاء أهم منه في المدينة: إذ لا مركبة ثانية تنتقل إليها ولا مكان ظاهر تنتظرها فيه.",
      },
      {
        en: "Many people make this journey as the second half of a trip that began with Umrah or a visit to the Prophet's Mosque. That is worth saying in the enquiry, because it usually fixes the day you travel and often the hour too.",
        ar: "وكثيرون يقطعون هذه الرحلة بوصفها النصف الثاني من سفرة بدأت بعمرة أو بزيارة المسجد النبوي. ويحسن ذكر ذلك في الطلب، فهو غالبًا ما يحدد يوم السفر، وكثيرًا ما يحدد ساعته أيضًا.",
      },
    ],
  },

  daylight: {
    heading: { en: "What time to leave Madinah", ar: "متى تنطلق من المدينة المنورة" },
    lead: {
      en: "AlUla is a place you look at. Hegra, Elephant Rock, the Old Town and the valley itself are all outdoors, and none of them is lit. So the real question on this route is not which road but what time you set off — and the answer moves by nearly two hours between midwinter and midsummer.",
      ar: "العُلا مكان تنظر إليه. فالحِجر وصخرة الفيل والبلدة القديمة والوادي نفسه كلها في الهواء الطلق، ولا شيء منها مضاء. فالسؤال الحقيقي في هذا المسار ليس أي طريق بل في أي ساعة تنطلق — والجواب يتحرك نحو ساعتين بين قلب الشتاء وقلب الصيف.",
    },
    labels: {
      sunrise: { en: "Sunrise in AlUla", ar: "شروق الشمس في العُلا" },
      sunset: { en: "Sunset in AlUla", ar: "غروب الشمس في العُلا" },
      leaveBy: { en: "Leave Madinah by", ar: "انطلق من المدينة قبل" },
    },
    loading: { en: "Working out today's times…", ar: "يجري حساب أوقات اليوم…" },
    method: {
      en: "Today's sunrise and sunset for AlUla's own coordinates, on Riyadh local time. The departure time is simply sunset less five hours, the slower end of the published driving range.",
      ar: "شروق اليوم وغروبه لإحداثيات العُلا نفسها، بتوقيت الرياض المحلي. وزمن الانطلاق هو الغروب ناقص خمس ساعات، أي الطرف الأبطأ من مدى القيادة المنشور.",
    },
    footnote: {
      en: "Leaving by that hour gets you there as the light goes, which is enough to find your accommodation but not to see anything. For a first afternoon worth having, leave two or three hours earlier again. Tell us the hour you want to arrive rather than the hour you want to leave, and we will work it backwards with you.",
      ar: "والانطلاق في تلك الساعة يوصلك مع آخر الضوء، وهو يكفي للوصول إلى مكان إقامتك لا لرؤية شيء. فإن أردت عصرًا أول له قيمة فانطلق قبلها بساعتين أو ثلاث. أخبرنا بساعة الوصول التي تريدها لا بساعة الانطلاق، ونحسبها معك عكسيًا.",
    },
    driveHours: 5,
  },

  stages: {
    heading: { en: "How the drive breaks up", ar: "كيف تنقسم الرحلة" },
    lead: {
      en: "Three unequal parts. The distances below are from Madinah and are approximate — they are there to show you the shape of the day, not to be navigated by.",
      ar: "ثلاثة أجزاء غير متساوية. والمسافات أدناه من المدينة المنورة وهي تقريبية — غرضها أن تريك شكل اليوم لا أن يُلاحَ بها.",
    },
    items: [
      {
        name: { en: "Out of Madinah", ar: "الخروج من المدينة المنورة" },
        km: 0,
        detail: {
          en: "The slowest part per kilometre and the easiest to underestimate. Getting clear of the city in the hour after a prayer takes longer than the same distance later on.",
          ar: "أبطأ الأجزاء لكل كيلومتر وأكثرها استهانةً. فالخروج من المدينة في الساعة التي تلي صلاةً يستغرق أطول مما تستغرقه المسافة نفسها لاحقًا.",
        },
      },
      {
        name: { en: "Khaybar", ar: "خيبر" },
        km: 153,
        detail: {
          en: "An oasis roughly at the midpoint, and the sensible place to break. If anyone in the vehicle needs a stop, this is where to take it rather than further on.",
          ar: "واحة عند المنتصف تقريبًا، وهي المكان المعقول للاستراحة. فإن احتاج أحد في المركبة إلى توقف فهنا يكون لا فيما بعدها.",
        },
      },
      {
        name: { en: "Into the AlUla valley", ar: "الدخول إلى وادي العُلا" },
        km: 383,
        detail: {
          en: "The long, empty stretch, and then the part people remember: sandstone cliffs closing in on both sides as the road drops into the valley.",
          ar: "الامتداد الطويل الخالي، ثم الجزء الذي يعلق في الذاكرة: جروف من الحجر الرملي تتقارب على الجانبين والطريق ينحدر إلى الوادي.",
        },
      },
    ],
  },

  pickup: {
    heading: { en: "Where we collect you in Madinah", ar: "من أين نستقبلك في المدينة المنورة" },
    paragraphs: [
      {
        en: "A hotel in the central area, an address anywhere in the city, or Prince Mohammad bin Abdulaziz International Airport. The airport costs the same as the city on this route — the rate card prices the journey, not the postcode.",
        ar: "فندق في المنطقة المركزية، أو عنوان في أي مكان من المدينة، أو مطار الأمير محمد بن عبدالعزيز الدولي. ويستوي المطار مع المدينة في هذا المسار — فبطاقة الأسعار تسعّر الرحلة لا الحي.",
      },
      {
        en: "If you are coming straight off a flight, send the flight number rather than a clock time. The pickup then follows the aircraft, which on a four-to-five-hour onward drive is the difference between arriving in daylight and not.",
        ar: "وإن كنت قادمًا من الطائرة مباشرة فأرسل رقم الرحلة لا توقيت الساعة. فيتبع الاستقبال الطائرة، وهذا في قيادة تالية من أربع إلى خمس ساعات هو الفرق بين الوصول نهارًا وعدمه.",
      },
      {
        en: "Hotels around the Prophet's Mosque often have several entrances and a drop-off that is not where you walked in. Name the entrance if you know it; if you do not, say which hotel and we will agree a point that a car can actually stop at.",
        ar: "وكثير من فنادق محيط المسجد النبوي له عدة مداخل، ومكان الإنزال فيه ليس حيث دخلت. فاذكر المدخل إن عرفته، وإلا فاذكر الفندق ونتفق على نقطة يمكن للسيارة التوقف عندها فعلًا.",
      },
    ],
  },

  dropoff: {
    heading: { en: "Where we set you down in AlUla", ar: "أين نُنزلك في العُلا" },
    paragraphs: [
      {
        en: "Accommodation in and around the town, AlUla International Airport if you are flying onward, or one of the visitor sites if you would rather start there than check in first.",
        ar: "مكان الإقامة في البلدة وما حولها، أو مطار العُلا الدولي إن كنت مسافرًا جوًّا بعدها، أو أحد مواقع الزوار إن فضّلت البدء منه قبل تسجيل الدخول.",
      },
      {
        en: "AlUla is spread out. The Old Town is central, Elephant Rock is about 11 km north of it, and Hegra is about 22 km from the centre. Those are short drives but they are not walks, so where exactly you want to be put down is worth naming in the enquiry.",
        ar: "والعُلا متباعدة الأطراف. فالبلدة القديمة في وسطها، وصخرة الفيل على نحو 11 كم شمالها، والحِجر على نحو 22 كم من المركز. وهذه مسافات قصيرة بالسيارة لا بالمشي، فيستحق تحديد مكان إنزالك بالضبط أن يُذكر في الطلب.",
      },
      {
        en: "Getting into the sites themselves is arranged with the Royal Commission for AlUla, not with us, and we do not publish their arrangements because they are not ours to publish and they change. What we can do is have you at the right place at a time that still has light in it.",
        ar: "أما دخول المواقع نفسها فيُرتَّب مع الهيئة الملكية لمحافظة العُلا لا معنا، ولا ننشر ترتيباتها لأنها ليست لنا ولأنها تتغير. وما نملكه هو أن نوصلك إلى المكان الصحيح في وقت لا يزال فيه ضوء.",
      },
    ],
  },

  practical: {
    heading: { en: "Worth knowing before the day", ar: "ما يحسن معرفته قبل اليوم" },
    items: [
      {
        heading: { en: "It is emptier than you expect", ar: "الطريق أخلى مما تتوقع" },
        paragraphs: [
          {
            en: "Past Khaybar there is a long way with very little beside the road. Take water, and do not plan on buying anything between the two ends. This is ordinary desert-road sense rather than a warning about the route.",
            ar: "فبعد خيبر مسافة طويلة لا يكاد يكون على جانب الطريق فيها شيء. فخذ معك ماءً، ولا تبنِ على شراء شيء بين الطرفين. وهذا من بدهيات طرق الصحراء لا تحذيرًا من هذا المسار.",
          },
        ],
      },
      {
        heading: { en: "Prayer stops belong in the quotation", ar: "توقفات الصلاة جزء من عرض السعر" },
        paragraphs: [
          {
            en: "A drive of this length crosses at least one prayer time and often two. Say so when you enquire and the timing is built around it, rather than being settled on the roadside between a driver and a passenger who each assumed something different.",
            ar: "فرحلة بهذا الطول تمر بوقت صلاة على الأقل، وبوقتين غالبًا. فاذكر ذلك عند الطلب ليُبنى التوقيت عليه، بدل أن يُحسم على جانب الطريق بين سائق وراكب افترض كل منهما غير ما افترض الآخر.",
          },
        ],
      },
      {
        heading: { en: "Luggage decides the vehicle", ar: "الأمتعة هي التي تحدد المركبة" },
        paragraphs: [
          {
            en: "Four people with four large cases are not a sedan, whatever the seat count says. Tell us the number of bags as well as the number of passengers — on a long drive the wrong answer is the whole day, not twenty minutes of it.",
            ar: "فأربعة أشخاص بأربع حقائب كبيرة ليسوا سيدان، مهما قال عدد المقاعد. فأخبرنا بعدد الحقائب كما تخبرنا بعدد الركاب — ففي رحلة طويلة يكون الخطأ هو اليوم كله لا عشرين دقيقة منه.",
          },
        ],
      },
      {
        heading: { en: "Coming back", ar: "العودة" },
        paragraphs: [
          {
            en: "Ask for the return in the same enquiry rather than weeks later. Many people fly out of AlUla and only need the one direction, which is fine — but if you are driving both ways it is easier to plan as one trip.",
            ar: "اطلب العودة في الطلب نفسه لا بعد أسابيع. وكثيرون يغادرون جوًّا من العُلا فلا يحتاجون إلا اتجاهًا واحدًا، وهذا لا بأس به — لكن إن كنت ستقود الاتجاهين فتخطيطهما رحلةً واحدة أيسر.",
          },
        ],
      },
    ],
  },

  booking: {
    heading: { en: "Booking this journey", ar: "حجز هذه الرحلة" },
    paragraphs: [
      {
        en: "Send the date, the pickup in Madinah, where in AlUla you are going, how many passengers and how many bags. If you have a time you need to be there by — a check-in, a booked site visit, sunset — give us that instead of a departure time and we will work backwards from it.",
        ar: "أرسل التاريخ، ونقطة الانطلاق في المدينة المنورة، ووجهتك في العُلا، وعدد الركاب وعدد الحقائب. وإن كان لديك وقت يلزمك الوصول قبله — تسجيل دخول، أو زيارة موقع محجوزة، أو الغروب — فأعطنا إياه بدل وقت الانطلاق ونحسبها عكسيًا.",
      },
      {
        en: "You get a written quotation naming the vehicle, the route and the price before anything is booked. The figures on this page are starting prices for the whole vehicle one way, not per seat.",
        ar: "وتحصل على عرض سعر مكتوب يسمي المركبة والمسار والسعر قبل أي حجز. والأرقام في هذه الصفحة أسعار بداية للمركبة كاملة ذهابًا، لا لكل مقعد.",
      },
    ],
  },

  faqHeading: {
    en: "Madinah to AlUla: common questions",
    ar: "من المدينة المنورة إلى العُلا: أسئلة شائعة",
  },

  faqs: [
    {
      question: {
        en: "What time should we leave Madinah to reach AlUla before dark?",
        ar: "متى ننطلق من المدينة المنورة لنصل العُلا قبل حلول الظلام؟",
      },
      answer: {
        en: "Work back five hours from sunset in AlUla, which is the slower end of the published driving range. In midwinter that puts the latest sensible departure in the early afternoon; in midsummer it is nearly two hours later, because sunset there moves from around half past five to around half past seven across the year. The band above this answer calculates today's for you. If you want an afternoon worth having rather than simply arriving, leave two or three hours earlier than that.",
        ar: "احسب خمس ساعات رجوعًا من غروب الشمس في العُلا، وهو الطرف الأبطأ من مدى القيادة المنشور. ففي قلب الشتاء يقع آخر انطلاق معقول في أول العصر؛ وفي قلب الصيف يتأخر نحو ساعتين، لأن الغروب هناك ينتقل من نحو الخامسة والنصف إلى نحو السابعة والنصف على مدار السنة. والشريط أعلى هذا الجواب يحسب لك وقت اليوم. وإن أردت عصرًا له قيمة لا مجرد وصول، فانطلق قبل ذلك بساعتين أو ثلاث.",
      },
    },
    {
      question: {
        en: "Is it better to drive or to fly from Madinah to AlUla?",
        ar: "أيهما أفضل من المدينة المنورة إلى العُلا: القيادة أم الطيران؟",
      },
      answer: {
        en: "AlUla has its own international airport, so flying is a real option and for some travellers the better one. The drive wins when you are a family or a group with luggage, when you want to stop at Khaybar, or when the flight times do not suit the day you have. We do not publish how often that route flies, because no source we trust states it reliably — check the airlines directly, and if the answer is the road, we will drive it.",
        ar: "للعُلا مطارها الدولي، فالطيران خيار حقيقي، وهو للبعض أفضل. وتتفوق القيادة حين تكونون أسرة أو مجموعة بأمتعة، أو حين تريد التوقف بخيبر، أو حين لا تناسب مواعيد الرحلات يومك. ولا ننشر عدد رحلات ذلك الخط لأن ما نثق به من المصادر لا يذكره بثقة — فراجع شركات الطيران مباشرة، فإن كان الجواب هو الطريق البري قدناه لك.",
      },
    },
    {
      question: {
        en: "Can we stop at Khaybar on the way?",
        ar: "هل يمكننا التوقف في خيبر في الطريق؟",
      },
      answer: {
        en: "Yes, and it is the natural place to break since it falls near the midpoint. Ask for it when you enquire so the stop is in the quotation and the driving time is planned with it included, rather than added to a day that was costed without it.",
        ar: "نعم، وهي المكان الطبيعي للاستراحة لوقوعها قرب المنتصف. فاطلبها عند تقديم الطلب ليكون التوقف في عرض السعر ويُخطَّط زمن القيادة متضمنًا إياه، لا أن يضاف إلى يوم حُسب من دونه.",
      },
    },
    {
      question: {
        en: "Do you arrange entry to Hegra and the other AlUla sites?",
        ar: "هل ترتبون الدخول إلى الحِجر وبقية مواقع العُلا؟",
      },
      answer: {
        en: "No. Site visits are arranged with the Royal Commission for AlUla, and we deliberately publish nothing about their hours, tickets or permits — those are not ours to state and they change. We move you between your accommodation and the sites, and we aim to get you there while there is still light.",
        ar: "لا. فزيارات المواقع تُرتَّب مع الهيئة الملكية لمحافظة العُلا، ونحن لا ننشر عن أوقاتها أو تذاكرها أو تصاريحها شيئًا عن قصد — فليست لنا أن نقررها وهي تتغير. وإنما ننقلك بين مكان إقامتك والمواقع، ونقصد أن نوصلك والضوء باقٍ.",
      },
    },
    {
      question: {
        en: "Does a pickup at Madinah airport cost more than one in the city?",
        ar: "هل يزيد الاستقبال من مطار المدينة عن الاستقبال داخل المدينة؟",
      },
      answer: {
        en: "Not on this route. The rate card prices the journey rather than the pickup point, so Prince Mohammad bin Abdulaziz International counts as Madinah. Send the flight number with the booking and the pickup follows the aircraft rather than a clock time.",
        ar: "ليس في هذا المسار. فبطاقة الأسعار تسعّر الرحلة لا نقطة الاستقبال، فمطار الأمير محمد بن عبدالعزيز الدولي يُحسب ضمن المدينة المنورة. وأرسل رقم الرحلة مع الحجز ليتبع الاستقبال الطائرة لا توقيت الساعة.",
      },
    },
  ],

  related: [
    {
      routeKey: "alula",
      label: { en: "AlUla", ar: "العُلا" },
      note: {
        en: "The destination itself: the airport, the town and the journeys between the sites once you are there.",
        ar: "الوجهة نفسها: المطار والبلدة والتنقلات بين المواقع بعد وصولك.",
      },
    },
    {
      routeKey: "madinah",
      label: { en: "Madinah", ar: "المدينة المنورة" },
      note: {
        en: "The other end: transfers in the city, and everything that starts there.",
        ar: "الطرف الآخر: التنقلات داخل المدينة، وكل ما يبدأ منها.",
      },
    },
    {
      routeKey: "madinahAirport",
      label: { en: "Madinah airport transfers", ar: "توصيل مطار المدينة المنورة" },
      note: {
        en: "If this drive begins at the aircraft door rather than a hotel.",
        ar: "إن بدأت هذه الرحلة من باب الطائرة لا من فندق.",
      },
    },
    {
      routeKey: "riyadhToAlUla",
      label: { en: "Riyadh to AlUla", ar: "من الرياض إلى العُلا" },
      note: {
        en: "The same destination from the capital — a very different day, and a page that says plainly when to fly instead.",
        ar: "الوجهة نفسها من العاصمة — يوم مختلف تمامًا، وصفحة تقول بصراحة متى يكون الطيران أولى.",
      },
    },
    {
      routeKey: "alulaAirport",
      label: { en: "AlUla airport transfers", ar: "توصيل مطار العُلا" },
      note: {
        en: "For the leg after the flight, if you fly one way and drive the other.",
        ar: "للمرحلة التالية للرحلة الجوية، إن طرت اتجاهًا وقدت الآخر.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "Madinah to AlUla", ar: "من المدينة المنورة إلى العُلا" },
    heading: {
      en: "Tell us when you need to be there",
      ar: "أخبرنا متى يلزمك الوصول",
    },
    body: {
      en: "Give us the arrival time that matters to you and we will work the departure backwards from it. A written quotation comes back with the vehicle, the route and the price on it.",
      ar: "أعطنا وقت الوصول الذي يهمك ونحسب منه وقت الانطلاق عكسيًا. ويعود إليك عرض سعر مكتوب فيه المركبة والمسار والسعر.",
    },
    button: { en: "Get a quote for this drive", ar: "اطلب عرض سعر لهذه الرحلة" },
  },
};
