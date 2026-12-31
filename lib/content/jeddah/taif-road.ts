import type { RoutePageContent } from "@/lib/content/riyadh/types";

/**
 * Jeddah → Taif.
 *
 * ## Why this page exists, and what it is allowed to own
 *
 * The Taif hub has carried a short "From Jeddah to Taif" section since it was
 * written, and the Jeddah hub has carried a destination card pointing at it.
 * Neither could answer the question this journey actually turns on, because
 * neither is about a journey. This page owns the journey; both hubs keep
 * their short account and hand over, exactly as they did when the Makkah
 * pair was split out.
 *
 * ## The question this route turns on
 *
 * Every other escarpment page asks *which road*. This one asks *who is in
 * the car*. The direct road from the coast runs past Makkah, entry to Makkah
 * is restricted to Muslims, and that restriction applies to everyone in the
 * vehicle rather than to whoever made the booking. So the single most useful
 * thing this page can do is say that plainly, high up, and say that the
 * journey is planned around it when it needs to be.
 *
 * **What it must not do**: describe the bypass. Only travel guides document
 * that routing, no authority does, and a page that publishes a road as "the
 * one non-Muslims take" is publishing an instruction it cannot stand behind.
 * The standing decision recorded on the Taif hub holds here — state the
 * requirement, say the route is planned for it, stop. The same goes for
 * checkpoint procedure, which `/jeddah-to-makkah/` also refuses to describe.
 *
 * ## Facts, and where each came from
 *
 * - Distance, driving time and every fare: the owner's December 2026 rate
 *   card, sheet "Route prices" row 5 — Jeddah ⇄ Taif, 165–175 km, 2–2½ h,
 *   sedan 500, mid-size SUV 600, full-size SUV "Ask us", van 500. The card's
 *   rule 2 makes an airport pickup cost the same as the city; its rule 6 adds
 *   90 SAR airport parking for Umrah travellers collected at Jeddah airport,
 *   whatever the destination, which is why that note is on the fare record.
 * - Jeddah about 12 m above sea level (English Wikipedia, "Jeddah"), which
 *   is what makes this the only journey we publish that starts at the sea.
 * - Makkah about 277 m, the Al Hada peak about 2,177 m, Taif about 1,800 m —
 *   the same published figures the Makkah pair uses, sourced there.
 * - Jeddah is about 89 km north-west of Makkah (Saudipedia, "Jeddah City").
 * - The 163–201 km range both hubs publish is from general sources and is
 *   wider than the card's. Not a contradiction: the card measures the route
 *   it drives. Where they differ the card wins, because it is the price.
 * - Climate normals, 1991–2020, English Wikipedia for both cities. Jeddah:
 *   January daily high 28.8 °C, July 39.4 °C, July relative humidity 53 %,
 *   year 60 %. Taif: January 23.1 °C, July 35.6 °C, June 25 %, July 27 %,
 *   August 31 %. The day figures here are rounded to the bands the Makkah
 *   pages already publish so the site does not contradict itself by a degree.
 * - Al Hada bans trucks and large buses all year and closes temporarily in
 *   fog and heavy rain; Al Sail is the alternative. Sourced on the Taif hub.
 *
 * ## Deliberately absent
 *
 * Numbered or named airport terminals (the Jeddah hub's standing rule — no
 * operator source was ever readable), checkpoint procedure, the bypass, any
 * promise about traffic or road condition, miqat locations or rulings, hotel
 * names, and any figure for how long the Makkah stretch takes on its own.
 */
export const jeddahToTaif: RoutePageContent = {
  routeKey: "jeddahToTaif",
  imageKey: "jeddah-corniche",

  seo: {
    // 46 characters.
    title: {
      en: "Jeddah to Taif Private Transfer | From 500 SAR",
      ar: "نقل خاص من جدة إلى الطائف | من 500 ريال",
    },
    description: {
      // 145 characters, against the site's 155 ceiling, price first.
      en: "From 500 SAR per vehicle, one way: Jeddah to Taif by private car, 165–175 km in 2–2½ hours. Sea level to 1,800 m, and who may travel past Makkah.",
      ar: "من 500 ريال للمركبة ذهابًا: سيارة خاصة من جدة إلى الطائف، 165–175 كم في ساعتين إلى ساعتين ونصف. من سطح البحر إلى 1,800 متر، ومن يسلك الطريق المباشر.",
    },
  },

  crumbLabel: { en: "Jeddah to Taif", ar: "جدة إلى الطائف" },

  hero: {
    eyebrow: { en: "Intercity · Makkah Region", ar: "بين المدن · منطقة مكة المكرمة" },
    h1: {
      en: "Jeddah to Taif private transfer",
      ar: "نقل خاص من جدة إلى الطائف",
    },
    lead: {
      en: "The only journey we publish that starts at the sea. Two and a half hours from a Red Sea corniche to a city at 1,800 metres — and the one thing worth settling before you book is not which road, but whether everybody in the car may travel the direct one.",
      ar: "الرحلة الوحيدة التي ننشرها وتبدأ من البحر. ساعتان ونصف من كورنيش البحر الأحمر إلى مدينة على ارتفاع 1,800 متر — والأمر الجدير بالحسم قبل الحجز ليس أي طريق تسلك، بل هل يجوز لكل من في السيارة سلوك الطريق المباشر.",
    },
  },

  stats: [
    {
      label: { en: "Distance", ar: "المسافة" },
      value: { en: "165–175 km", ar: "165–175 كم" },
      note: {
        en: "As the rate card measures the journey it actually drives. General sources give a wider 163–201 km, because the figure moves with the route and with where in Jeddah you start — the card's range is the one your price is built on.",
        ar: "كما تقيس قائمة الأسعار الرحلة التي تقطعها فعلًا. وتعطي المصادر العامة مدى أوسع بين 163 و201 كم، لأن الرقم يتغير بتغير الطريق وبموضع انطلاقك في جدة — ومدى القائمة هو الذي يُبنى عليه سعرك.",
      },
    },
    {
      label: { en: "Typical driving time", ar: "زمن القيادة المعتاد" },
      value: { en: "2–2½ hours", ar: "ساعتان إلى ساعتين ونصف" },
      note: {
        en: "Driving only, and the whole of it on the direct route. A journey planned around Makkah is longer, and so is one sent up Al Sail instead of Al Hada — we quote the time for the route actually planned.",
        ar: "للقيادة وحدها، وكله على الطريق المباشر. أما الرحلة المخططة حول مكة فأطول، وكذلك المحوَّلة إلى طريق السيل بدل الهدا — ونحن نُسعّر زمن الطريق المخطط فعلًا.",
      },
    },
    {
      label: { en: "Climb", ar: "الصعود" },
      value: { en: "~2,165 m", ar: "~2,165 مترًا" },
      note: {
        en: "Jeddah sits about 12 m above the sea. The Al Hada road touches roughly 2,177 m at the pass before dropping a few hundred metres into Taif at about 1,800 m. No other route we publish climbs from the shore.",
        ar: "ترتفع جدة نحو 12 مترًا عن سطح البحر. ويبلغ طريق الهدا نحو 2,177 مترًا عند الممر ثم يهبط بضع مئات من الأمتار إلى الطائف على نحو 1,800 متر. ولا طريق آخر ننشره يصعد من الشاطئ.",
      },
    },
    {
      label: { en: "Starts in Jeddah", ar: "نقاط الانطلاق في جدة" },
      value: { en: "Four", ar: "أربع" },
      note: {
        en: "King Abdulaziz airport, an address in the city, the Haramain station and the seaport. The price is the same from all four; what differs is the one thing we need from you to plan the pickup.",
        ar: "مطار الملك عبدالعزيز، وعنوان في المدينة، ومحطة قطار الحرمين، والميناء. والسعر واحد من الأربع، وإنما يختلف الشيء الوحيد الذي نحتاجه منك لتدبير الاستقبال.",
      },
    },
  ],

  statsChecked: {
    en: "Distance, driving time and prices are the owner's December 2026 rate card; the elevation and climate figures were last checked against published sources in December 2026.",
    ar: "المسافة وزمن القيادة والأسعار من قائمة أسعار المالك لديسمبر 2026، وروجعت أرقام الارتفاعات والمناخ على المصادر المنشورة في ديسمبر 2026.",
  },

  overview: {
    heading: { en: "What this journey actually is", ar: "ما هذه الرحلة في حقيقتها" },
    paragraphs: [
      {
        en: "Jeddah is a sea-level city on the Red Sea. Taif is a highland city about 1,800 metres up on the escarpment behind it. Between them the road crosses the coastal plain, passes the Makkah valley at about 277 metres, and then climbs the mountain wall in one go to a pass at roughly 2,177 metres before dropping into Taif. Two and a half hours, start to finish, and you have gone from a place where the air is thick with salt to a place where it is thin and dry enough to feel in your throat.",
        ar: "جدة مدينة على مستوى سطح البحر على البحر الأحمر. والطائف مدينة جبلية ترتفع نحو 1,800 متر على الحافة خلفها. وبينهما يعبر الطريق السهل الساحلي، ويمر بوادي مكة على نحو 277 مترًا، ثم يصعد الجدار الجبلي صعودًا واحدًا إلى ممر على نحو 2,177 مترًا قبل أن يهبط إلى الطائف. ساعتان ونصف من أولها إلى آخرها، وتكون قد انتقلت من مكان هواؤه مثقل بالملح إلى مكان هواؤه من الرقة والجفاف بحيث تحسّه في حلقك.",
      },
      {
        en: "Most of the people we carry on this road fall into three groups. Some have landed at King Abdulaziz and are going straight up for the summer, luggage and all, without stopping in Jeddah at all. Some have finished Umrah, come back down to Jeddah for the flight, and want two or three days somewhere green first. And some live in Jeddah and are going up for the weekend, which is what a great many people in this part of the country do with a weekend in July.",
        ar: "ومعظم من ننقلهم على هذا الطريق ثلاث فئات. منهم من هبط في مطار الملك عبدالعزيز ويصعد رأسًا للمصيف بحقائبه دون أن يتوقف في جدة أصلًا. ومنهم من فرغ من العمرة ونزل إلى جدة للسفر ويريد يومين أو ثلاثة في مكان أخضر قبل ذلك. ومنهم من يسكن جدة ويصعد لقضاء نهاية الأسبوع، وهو ما يفعله كثير من أهل هذه الناحية بنهاية أسبوعهم في يوليو.",
      },
      {
        en: "The reason the journey needs any planning at all is the middle of it. The direct road runs past Makkah, and entry to Makkah is restricted to Muslims — a restriction on the city, set by the authorities, which applies to everyone in the vehicle and not to whoever made the booking. If anyone in your party is not Muslim, say so when you enquire and the journey is planned on a route that avoids the city. It is a sentence in an enquiry form. It is a serious problem at the side of a road.",
        ar: "والذي يجعل الرحلة محتاجة إلى تخطيط أصلًا هو وسطها. فالطريق المباشر يمر بمكة المكرمة، ودخول مكة مقصور على المسلمين — وهو قيد على المدينة فرضته الجهات المختصة، ويسري على كل من في المركبة لا على من قام بالحجز. فإن كان في مجموعتك من ليس مسلمًا فاذكر ذلك عند الاستفسار، وتُخطَّط الرحلة على طريق لا يمر بالمدينة. إنها جملة في نموذج استفسار، وهي مشكلة جسيمة على قارعة طريق.",
      },
      {
        en: "A private transfer here means the vehicle is reserved for your party alone, door to door, and the price is agreed in writing before the day. There is no shared pickup on the way, no change of vehicle, and no leg of the journey priced separately. One car, one price, one driver who knows which way the day is going.",
        ar: "والنقل الخاص هنا يعني أن المركبة محجوزة لمجموعتك وحدها من الباب إلى الباب، وأن السعر متفق عليه كتابةً قبل الموعد. فلا راكب يُقلّ في الطريق، ولا تبديل مركبة، ولا مرحلة تُسعَّر على حدة. سيارة واحدة وسعر واحد وسائق يعرف إلى أين يمضي اليوم.",
      },
    ],
  },

  /*
    The signature element. Four starts, four different first ten minutes, and
    one line each saying what we need. Every other route page on the site
    begins somewhere singular; this is the only one where "where are you?" is
    a real question with four real answers.
  */
  departures: {
    heading: { en: "Where in Jeddah the journey starts", ar: "من أين تبدأ الرحلة في جدة" },
    lead: {
      en: "The price is the same from all four, because the rate card prices a city and counts its airport as part of it. What changes is the one piece of information that lets us plan the pickup properly — and getting that one line right is most of the difference between a smooth start and a phone call from a kerb.",
      ar: "السعر واحد من الأربع، لأن قائمة الأسعار تسعّر المدينة وتعدّ مطارها منها. وإنما يتغير الشيء الوحيد الذي يمكّننا من تدبير الاستقبال كما ينبغي — وإحسان تلك السطر الواحد هو أكثر ما يفرق بين انطلاقة هادئة ومكالمة من رصيف.",
    },
    points: [
      {
        name: { en: "King Abdulaziz International Airport", ar: "مطار الملك عبدالعزيز الدولي" },
        detail: {
          en: "The most common start, and the one most often got wrong. An airport pickup costs the same as a pickup in the city — that is the rate card's own rule, not a concession — so there is nothing to negotiate about the address. What matters is that the driver is waiting when you clear the hall rather than when a clock says you should have.",
          ar: "أكثر نقاط الانطلاق شيوعًا، وأكثرها خطأً. فاستقبال المطار بسعر الاستقبال من المدينة نفسه — وتلك قاعدة قائمة الأسعار لا تنازل منا — فلا موضع للمساومة في العنوان. وإنما المهم أن يكون السائق بانتظارك حين تخرج من الصالة لا حين تقول الساعة إنك كان ينبغي أن تخرج.",
        },
        send: {
          en: "Send the flight number. The pickup then follows the aircraft, not a time you guessed.",
          ar: "أرسل رقم الرحلة، فيتبع الاستقبال الطائرة لا وقتًا خمّنته.",
        },
        icon: "flight",
        link: {
          routeKey: "jeddahAirport",
          label: { en: "Jeddah airport transfers", ar: "التوصيل من مطار جدة" },
        },
      },
      {
        name: { en: "A hotel or an address in the city", ar: "فندق أو عنوان في المدينة" },
        detail: {
          en: "Al Balad, the Corniche, the business districts north of it, a compound, a private villa. Jeddah is long and thin along the coast and the difference between its northern and southern ends is a real part of the journey, so the district alone is not enough to work from. Morning traffic on the way out of the city is the one part of this drive a driver cannot drive around.",
          ar: "البلد، والكورنيش، والأحياء التجارية شماله، أو مجمع سكني أو فيلا خاصة. وجدة طويلة ضيقة على امتداد الساحل، والفرق بين طرفها الشمالي والجنوبي جزء حقيقي من الرحلة، فلا يكفي اسم الحي وحده للعمل عليه. وازدحام الصباح عند الخروج من المدينة هو الجزء الوحيد من هذه الرحلة الذي لا يستطيع السائق أن يلتف حوله.",
        },
        send: {
          en: "Send the full address, not the district — and the entrance, if the building has more than one.",
          ar: "أرسل العنوان كاملًا لا اسم الحي، وأرسل المدخل إن كان للمبنى أكثر من مدخل.",
        },
        icon: "address",
      },
      {
        name: { en: "The Haramain high-speed station", ar: "محطة قطار الحرمين السريع" },
        detail: {
          en: "People coming down from Madinah, or across from Makkah, often step off the train and want to carry straight on up the mountain. Jeddah has more than one station on the line, and they are not near each other — one of them is at the airport. Naming the wrong one is the most expensive small mistake on this page.",
          ar: "كثيرًا ما ينزل القادمون من المدينة المنورة أو من مكة من القطار ويريدون المضي صعودًا إلى الجبل مباشرة. ولجدة أكثر من محطة على الخط، وليست متقاربة، وإحداها في المطار. وتسمية الخطأ منها أغلى غلطة صغيرة في هذه الصفحة.",
        },
        send: {
          en: "Name the station you are arriving at, and the arrival time off your ticket.",
          ar: "سمِّ المحطة التي تصل إليها، واذكر وقت الوصول من تذكرتك.",
        },
        icon: "rail",
        link: {
          routeKey: "jeddahStation",
          label: { en: "Haramain station transfers", ar: "التوصيل من محطة الحرمين" },
        },
      },
      {
        name: { en: "Jeddah Islamic Port", ar: "ميناء جدة الإسلامي" },
        detail: {
          en: "The least common of the four and the one with the least margin for error, because a ship empties all at once and a port is not a place to stand and work something out. If you are arriving by sea and going up the same day, the planning has to happen before you sail rather than after you dock.",
          ar: "أقل الأربع شيوعًا وأضيقها هامشًا للخطأ، لأن السفينة تُفرَّغ دفعة واحدة، والميناء ليس موضعًا تقف فيه لتدبير أمر. فإن كنت قادمًا بحرًا وصاعدًا في اليوم نفسه فالتخطيط قبل الإبحار لا بعد الرسو.",
        },
        send: {
          en: "Send the vessel and the docking date as early as you can — this one is worth arranging in advance.",
          ar: "أرسل اسم السفينة وتاريخ الرسو في أبكر وقت ممكن، فهذه جديرة بالترتيب مسبقًا.",
        },
        icon: "sea",
      },
    ],
    footnote: {
      en: "Starting somewhere not on this list — a hospital, a university, somewhere on the coast road north of the city? That is still this journey and still this price. Send the address and we will quote it.",
      ar: "وهل تنطلق من موضع ليس في هذه القائمة، كمستشفى أو جامعة أو مكان على طريق الساحل شمال المدينة؟ تلك هي الرحلة نفسها وبالسعر نفسه. أرسل العنوان ونرسل لك عرض السعر.",
    },
  },

  /*
    Four points rather than the escarpment pair's three, because the thing
    that makes this journey different is the first one: it begins at the sea.
    The long low run along the coastal plain is most of the chart, which is
    exactly what the drive feels like.
  */
  elevation: {
    heading: { en: "From the sea to the pass", ar: "من البحر إلى الممر" },
    lead: {
      en: "Drawn from the published elevations. Nearly all the height on this journey arrives in the last third of it: the road spends an hour and a half barely leaving sea level, and then climbs more than two thousand metres in about twenty minutes of driving.",
      ar: "مرسوم من الارتفاعات المنشورة. وجلّ الارتفاع في هذه الرحلة يأتي في ثلثها الأخير: فالطريق يمضي ساعة ونصفًا لا يكاد يفارق مستوى البحر، ثم يصعد أكثر من ألفي متر في نحو عشرين دقيقة من القيادة.",
    },
    points: [
      {
        name: { en: "Jeddah", ar: "جدة" },
        metres: 12,
        note: {
          en: "About twelve metres above the sea. The only journey we publish that starts on the shore, and the reason the climb figure on this page is larger than on any other.",
          ar: "نحو اثني عشر مترًا فوق سطح البحر. وهي الرحلة الوحيدة التي ننشرها وتبدأ من الشاطئ، ولذلك كان رقم الصعود في هذه الصفحة أكبر من أي صفحة أخرى.",
        },
      },
      {
        name: { en: "The Makkah valley", ar: "وادي مكة" },
        metres: 277,
        note: {
          en: "About 277 metres, and still essentially flat country. Whether the journey passes the city or is planned around it depends on who is travelling, not on the terrain.",
          ar: "نحو 277 مترًا، وهي بعدُ أرض مستوية في جوهرها. وأما مرور الرحلة بالمدينة أو تخطيطها حولها فيتوقف على المسافرين لا على التضاريس.",
        },
      },
      {
        name: { en: "Al Hada pass", ar: "ممر الهدا" },
        metres: 2177,
        note: {
          en: "The top of the Aqabat al-Kurr and the highest point on the road, at roughly 2,177 metres. Where the cloud sits, and where the closures happen.",
          ar: "أعلى عقبة الكر وأعلى نقطة في الطريق، على نحو 2,177 مترًا. وحيث يجثم السحاب، وحيث تقع الإغلاقات.",
        },
      },
      {
        name: { en: "Taif", ar: "الطائف" },
        metres: 1800,
        note: {
          en: "About 1,800 metres — below the pass, not above it. The last few minutes of a journey up from the coast are a descent.",
          ar: "نحو 1,800 متر — دون الممر لا فوقه. فآخر دقائق الرحلة الصاعدة من الساحل نزول.",
        },
      },
    ],
    footnote: {
      en: "Heights are published figures: Jeddah about 12 m, the Makkah valley about 277 m, the Al Hada peak about 2,177 m, Taif about 1,800 m — some references put Taif as high as about 1,880 m, and we give the lower, better-sourced figure. The horizontal axis is the order of the journey, not its distances: no published per-section distances exist for this road, and spacing them by eye would make the chart look more precise than it is.",
      ar: "الارتفاعات أرقام منشورة: جدة نحو 12 مترًا، ووادي مكة نحو 277 مترًا، وقمة الهدا نحو 2,177 مترًا، والطائف نحو 1,800 متر — وبعض المراجع ترفع الطائف إلى نحو 1,880 مترًا، ونحن نثبت الرقم الأدنى الأوثق. والمحور الأفقي ترتيب الرحلة لا مسافاتها: إذ لا توجد مسافات منشورة لأقسام هذا الطريق، وتوزيعها بالتقدير يجعل الرسم أدق مظهرًا مما هو حقيقة.",
    },
  },

  /*
    The escarpment pages make this about degrees, because between Makkah and
    Taif it is: ten of them. From the coast it is not. Jeddah is four degrees
    cooler in July than Makkah, and the difference people actually arrive
    talking about is the humidity halving. Hence the third reading in each
    card, which the component takes without modification.
  */
  climate: {
    heading: { en: "What you notice is the air, not the thermometer", ar: "ما تلحظه هو الهواء لا مقياس الحرارة" },
    lead: {
      en: "Coming up from Makkah, the story of this escarpment is ten degrees. Coming up from the coast it is not, because the sea keeps Jeddah a few degrees below the inland valley all summer. What the sea also does is fill the air with water, and that is the thing that stops at the top of the climb.",
      ar: "أما الصاعد من مكة فحديث هذه الحافة عنده عشر درجات. وأما الصاعد من الساحل فلا، لأن البحر يُبقي جدة دون الوادي الداخلي بدرجات طوال الصيف. غير أن البحر يملأ الهواء ماءً أيضًا، وذاك هو الذي يتوقف عند قمة الصعود.",
    },
    ends: [
      {
        name: { en: "Jeddah, where you set off", ar: "جدة، حيث تنطلق" },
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
      {
        name: { en: "Taif, where you arrive", ar: "الطائف، حيث تصل" },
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
    ],
    gap: {
      value: { en: "half", ar: "النصف" },
      label: {
        en: "the moisture Taif's July air holds against Jeddah's — about 27% to about 53%",
        ar: "ما يحمله هواء الطائف في يوليو من رطوبة أمام هواء جدة — نحو 27٪ مقابل نحو 53٪",
      },
    },
    advice: [
      {
        title: { en: "The relief is not a number you can read", ar: "الراحة ليست رقمًا تقرؤه" },
        detail: {
          en: "Thirty-four degrees in dry mountain air and thirty-eight on a humid coast are not four degrees apart in how they feel, and people who judge the trip on the forecast alone usually underestimate it. This is the whole reason the summer migration up this road has been going on for centuries.",
          ar: "أربع وثلاثون درجة في هواء جبلي جاف وثمان وثلاثون على ساحل رطب ليس بينهما في الإحساس أربع درجات، ومن حكم على الرحلة بالنشرة الجوية وحدها قلّل من شأنها غالبًا. وهذا كل سبب هذا الصعود الصيفي المستمر على هذا الطريق منذ قرون.",
        },
      },
      {
        title: { en: "Take something warm, even in August", ar: "خذ ما يدفئ، ولو في أغسطس" },
        detail: {
          en: "Dry air at 1,800 metres loses its heat fast once the sun goes. A midsummer evening in Al Hada or Al Shafa is cool enough to notice after a day in Jeddah, and January nights there drop to single figures.",
          ar: "الهواء الجاف على ارتفاع 1,800 متر يفقد حرارته سريعًا متى غابت الشمس. فأمسية من أواسط الصيف في الهدا أو الشفا باردة بما يُلحَظ بعد يوم في جدة، وليالي يناير هناك تهبط إلى آحاد الدرجات.",
        },
      },
      {
        title: { en: "The dry air is also why the road shuts", ar: "والهواء الجاف هو أيضًا سبب إغلاق الطريق" },
        detail: {
          en: "The warm, wet air coming off the sea hits the escarpment and becomes the cloud that sits on Al Hada. The same coastal moisture that makes Jeddah heavy makes the direct mountain road close more often than any other in the country.",
          ar: "الهواء الدافئ الرطب القادم من البحر يصطدم بالحافة فيصير السحاب الجاثم على الهدا. فالرطوبة الساحلية نفسها التي تثقل جدة هي التي تجعل الطريق الجبلي المباشر أكثر الطرق إغلاقًا في البلاد.",
        },
      },
    ],
    footnote: {
      en: "Long-term averages, not a forecast — check the forecast near your travel date. Published datasets for both cities differ by a degree or two, so these are rounded daytime figures that every source agrees on, and they match the bands the Makkah to Taif page publishes. Rainfall is left out entirely: the datasets conflict too badly to publish a number.",
      ar: "متوسطات طويلة المدى لا نشرة جوية — فراجع النشرة قرب موعد سفرك. وتختلف البيانات المنشورة للمدينتين بدرجة أو درجتين، فهذه أرقام نهارية مقرّبة تتفق عليها المصادر كلها، وتوافق النطاقات التي تنشرها صفحة «من مكة إلى الطائف». وأما الأمطار فمتروكة بالكلية، إذ تتعارض البيانات فيها تعارضًا يمنع نشر رقم.",
    },
  },

  /*
    The band between the climate numbers and the stage-by-stage account: the
    destination seen from the mountains that this page has spent two sections
    describing the climb up.
  */
  interlude: {
    imageKey: "dest-taif",
    quote: {
      en: "You left the sea two hours ago. This is the same afternoon.",
      ar: "فارقت البحر قبل ساعتين. وهذا هو العصر نفسه.",
    },
    support: {
      en: "Taif from the mountains around it. Many summer stays are not in the city at all but up here, in Al Hada or Al Shafa — name the area when you book and the last climb is part of the quotation.",
      ar: "الطائف من الجبال المحيطة بها. وكثير من الإقامات الصيفية ليست في المدينة أصلًا بل هنا في الأعلى، في الهدا أو الشفا — فاذكر المنطقة عند الحجز ويدخل الصعود الأخير في عرض السعر.",
    },
  },

  stages: {
    heading: { en: "How the journey goes", ar: "كيف تمضي الرحلة" },
    lead: {
      en: "In order, from a Jeddah address to a Taif door, on the direct route and in normal conditions.",
      ar: "بالترتيب، من عنوان في جدة إلى باب في الطائف، على الطريق المباشر وفي الأحوال المعتادة.",
    },
    items: [
      {
        name: { en: "Out of Jeddah", ar: "الخروج من جدة" },
        detail: {
          en: "The slowest part of the drive and the only part where the clock is decided by other people. The city is long along the coast, so the time it takes to leave depends on which end of it you started from and what hour you chose. This is the stretch worth setting off earlier to avoid.",
          ar: "أبطأ أجزاء الرحلة، والجزء الوحيد الذي يحدد ساعته غيرك. فالمدينة ممتدة على الساحل، وزمن الخروج منها يتوقف على الطرف الذي انطلقت منه والساعة التي اخترتها. وهذه هي المرحلة الجديرة بأن تنطلق أبكر لتتفاداها.",
        },
      },
      {
        name: { en: "Across the coastal plain", ar: "عبر السهل الساحلي" },
        detail: {
          en: "Open, flat and quick, with the escarpment ahead of you as a grey wall that does not appear to get any closer for a long while. Barely any height is gained here at all — the road is still within a couple of hundred metres of the sea when the mountains are already filling the windscreen.",
          ar: "مفتوح مستوٍ سريع، والحافة أمامك جدارٌ رماديّ لا يبدو أنه يقترب زمنًا طويلًا. ولا يُكتسب هنا من الارتفاع شيء يُذكر — فالطريق ما زال في حدود مئتي متر من البحر والجبال تملأ الزجاج الأمامي.",
        },
      },
      {
        name: { en: "Past the Makkah valley", ar: "بمحاذاة وادي مكة" },
        detail: {
          en: "The point the whole plan turns on. For a party travelling the direct road this is simply the halfway mark, at about 277 metres. For a party that includes a non-Muslim traveller it is the reason the route was planned differently before anyone got in the car.",
          ar: "النقطة التي تدور عليها الخطة كلها. فهي للمجموعة السالكة الطريق المباشر مجرد منتصف المسافة على نحو 277 مترًا. وهي للمجموعة التي فيها مسافر غير مسلم سببُ تخطيط الطريق على نحو آخر قبل أن يركب أحد السيارة.",
        },
      },
      {
        name: { en: "Up the Aqabat al-Kurr", ar: "صعود عقبة الكر" },
        detail: {
          en: "Twenty minutes that undo the previous ninety. Turn after turn, with the road carried out across the rock face on viaducts and the plain you crossed opening up behind and below. It is the part people photograph, and the part where a steady pace matters more than a quick one.",
          ar: "عشرون دقيقة تنقض التسعين التي قبلها. منعطف بعد منعطف، والطريق محمول على جسور عبر وجه الصخر، والسهل الذي عبرته ينفتح خلفك وتحتك. وهو الجزء الذي يصوّره الناس، والجزء الذي يكون فيه الثبات أولى من السرعة.",
        },
      },
      {
        name: { en: "Over the top and into Taif", ar: "فوق القمة ثم إلى الطائف" },
        detail: {
          en: "Past the pass at roughly 2,177 metres and then down a few hundred metres into the city, which sits below the ridge rather than on it. If your address is in Al Hada or Al Shafa you may not reach the city at all — those are separate mountain roads off the top, and they are part of the quotation when you name them.",
          ar: "تجاوز الممر على نحو 2,177 مترًا ثم نزول بضع مئات من الأمتار إلى المدينة، فهي دون الحافة لا عليها. وإن كان عنوانك في الهدا أو الشفا فقد لا تبلغ المدينة أصلًا — فتلك طرق جبلية منفصلة من القمة، وتدخل في عرض السعر متى ذكرتها.",
        },
      },
    ],
  },

  pickup: {
    heading: { en: "Pickup in Jeddah", ar: "الاستقبال في جدة" },
    paragraphs: [
      {
        en: "Give the address rather than the district, and the entrance if there is more than one. Jeddah runs a long way along the coast and a name that is obvious to a resident is not always obvious to a driver who is going to be sitting outside it.",
        ar: "اذكر العنوان لا الحي، واذكر المدخل إن كان أكثر من واحد. فجدة ممتدة على الساحل امتدادًا طويلًا، والاسم البيّن لساكنها ليس دائمًا بيّنًا لسائق سيجلس أمامه.",
      },
      {
        en: "From King Abdulaziz airport, send the flight number and the pickup follows the aircraft rather than a clock time. An airport pickup costs the same as one in the city, by the rate card's own rule. The one exception on the card is its standing airport-parking note: Umrah travellers collected at Jeddah airport add 90 SAR, and no other traveller is charged it.",
        ar: "ومن مطار الملك عبدالعزيز أرسل رقم الرحلة ليتبع الاستقبالُ الطائرةَ لا توقيت الساعة. واستقبال المطار بسعر الاستقبال من المدينة نفسه بقاعدة قائمة الأسعار. والاستثناء الوحيد في القائمة ملاحظتُها الثابتة في مواقف المطار: استقبال المعتمرين من مطار جدة يضيف 90 ريالًا، ولا تُحتسب على غيرهم.",
      },
      {
        en: "An early departure is normal on this route and worth saying out loud when you book. Leaving Jeddah before the city wakes removes the slowest stretch of the journey entirely, and it puts you on the mountain section in good light.",
        ar: "والانطلاق المبكر معتاد في هذا المسار وجدير بالتصريح به عند الحجز. فمغادرة جدة قبل أن تستيقظ المدينة تُسقط أبطأ مراحل الرحلة بالكلية، وتضعك في المرحلة الجبلية في ضوء جيد.",
      },
    ],
  },

  dropoff: {
    heading: { en: "Arriving in Taif", ar: "الوصول إلى الطائف" },
    paragraphs: [
      {
        en: "Name the area as well as the address. A hotel in the city, a rest house in Al Hada, a farm in Al Shafa and a villa on one of the wadi roads are four different last half-hours, and the ones above the city are reached by mountain roads of their own. Summer properties up there are frequently unsigned and often unlit, and a driver working from a district name at five in the morning is a driver making phone calls instead of driving.",
        ar: "اذكر المنطقة مع العنوان. ففندق في المدينة، واستراحة في الهدا، ومزرعة في الشفا، وفيلا على أحد طرق الأودية، أربعُ نصف ساعات أخيرة مختلفة، وما كان منها فوق المدينة يُبلَغ بطرق جبلية خاصة به. وكثيرًا ما تكون المنازل الصيفية هناك بلا لوحات ولا إنارة، والسائق الذي يعمل على اسم حيّ في الخامسة صباحًا سائق يتصل بدل أن يقود.",
      },
      {
        en: "Going on to Taif International Airport instead, send the flight number. The airport is about 27 km out on the north-eastern side, so arriving there means crossing the city after the climb rather than stopping in it.",
        ar: "وإن كنت متجهًا إلى مطار الطائف الدولي فأرسل رقم الرحلة. فالمطار على نحو 27 كم في الجهة الشمالية الشرقية، والوصول إليه يعني عبور المدينة بعد الصعود لا التوقف فيها.",
      },
      {
        en: "Continuing to Makkah the same day rather than staying in Taif? Say so in the enquiry — it is one continuous journey planned as one, not two bookings, and the descent has a page of its own.",
        ar: "وهل تواصل إلى مكة في اليوم نفسه بدل الإقامة في الطائف؟ اذكر ذلك في الاستفسار — فهي رحلة واحدة متصلة تُخطَّط واحدةً لا حجزين، وللنزول صفحته.",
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
            en: "Entry to Makkah is restricted to Muslims. It is a restriction on the city, set by the authorities, and it applies to everyone in the vehicle rather than to whoever made the booking. Taif itself is open to everyone — it is the road past Makkah, not the destination, that the restriction touches.",
            ar: "دخول مكة المكرمة مقصور على المسلمين. وهو قيد على المدينة فرضته الجهات المختصة، ويسري على كل من في المركبة لا على من قام بالحجز. والطائف نفسها مفتوحة للجميع — فإنما يمسّ القيدُ الطريقَ المارّ بمكة لا الوجهة.",
          },
          {
            en: "If anyone in your party is not Muslim, tell us in the enquiry and the journey is planned on a route that avoids the city. We will not publish which road that is or how it is driven: no authority documents it, and a transport company printing directions it cannot stand behind is worse than one that simply plans the journey properly. Madinah's rule is a different rule and must not be assumed from this one.",
            ar: "فإن كان في مجموعتك من ليس مسلمًا فأخبرنا في الاستفسار، وتُخطَّط الرحلة على طريق لا يمر بالمدينة. ولن ننشر أي طريق هو ولا كيف يُسلك: فلا جهة رسمية توثّقه، وشركةُ نقلٍ تطبع إرشادات لا تستطيع الوقوف خلفها شرٌّ من شركة تكتفي بإحسان تخطيط الرحلة. وحكم المدينة المنورة حكم آخر لا يُقاس على هذا.",
          },
        ],
      },
      {
        heading: { en: "The mountain road can still close", ar: "والطريق الجبلي قد يُغلق" },
        paragraphs: [
          {
            en: "Al Hada is prohibited to trucks and large buses every day of the year, and it closes to everything in fog and heavy rain — it is among the most frequently closed roads in the Kingdom. When that happens the journey goes up by Al Sail instead, which is longer and has no comparable climb. That is weather and vehicle, not a change of plan, and we tell you rather than let you find it at the roadblock.",
            ar: "طريق الهدا ممنوع على الشاحنات والحافلات الكبيرة كل يوم من أيام السنة، ويُغلق أمام الجميع في الضباب والأمطار الغزيرة — وهو من أكثر طرق المملكة إغلاقًا. ومتى وقع ذلك صعدت الرحلة عبر طريق السيل، وهو أطول وليس فيه صعود مماثل. وذاك طقس ومركبة لا تبديل خطة، ونخبرك به بدل أن تكتشفه عند الحاجز.",
          },
          {
            en: "The full account of the two roads, and of which vehicle may take which, is on the Makkah to Taif page. It is the same escarpment and the same two options from wherever on the plain you join them.",
            ar: "وتفصيل الطريقين، وأي مركبة تسلك أيهما، في صفحة «من مكة إلى الطائف». فهي الحافة نفسها والخياران نفسهما من أي موضع في السهل وصلت إليهما.",
          },
        ],
      },
      {
        heading: { en: "Luggage, and how many of you there are", ar: "الحقائب وعددكم" },
        paragraphs: [
          {
            en: "This is a summer-migration road and the bags reflect it. A sedan takes up to three passengers and a van or a full-size SUV up to seven, but the honest limit on a long climb is luggage rather than seats. Tell us the real number of people and the real number of suitcases — a party of nine is a party of nine, and we would rather quote two vehicles than put you in one that does not work.",
            ar: "هذا طريق مصيف، والحقائب تشهد بذلك. فالسيدان تتسع لثلاثة ركاب، والڤان أو الدفع الرباعي الكبير لسبعة، غير أن الحد الصادق في صعود طويل هو الحقائب لا المقاعد. فأخبرنا بعدد الأشخاص الحقيقي وعدد الحقائب الحقيقي — والتسعة تسعةٌ، ونحن نؤثر أن نعرض مركبتين على أن نضعكم في واحدة لا تفي.",
          },
          {
            en: "Child seats, a stop on the way, a stop at the miqat, an extra pickup at a second Jeddah address: all of it goes in the enquiry and all of it is priced into one written quotation rather than added afterwards.",
            ar: "ومقاعد الأطفال، والتوقف في الطريق، والتوقف عند الميقات، واستقبال إضافي من عنوان ثانٍ في جدة: كل ذلك يُذكر في الاستفسار ويُسعَّر في عرض مكتوب واحد لا يُضاف بعدُ.",
          },
        ],
      },
      {
        heading: { en: "What the price is, and is not", ar: "ما السعر وما ليس به" },
        paragraphs: [
          {
            en: "Every figure on this page is a starting price for the whole vehicle, one way, in Saudi riyals — not per person. It covers the drive from your address to your address. It does not include tolls you are not charged, a tip nobody is owed, or waiting time nobody has agreed: if you want the car to wait in Taif, or to bring you back the same evening, say so and it is quoted as that rather than discovered as that.",
            ar: "كل رقم في هذه الصفحة سعر بداية للمركبة كاملة ذهابًا بالريال السعودي، لا للفرد. ويشمل القيادة من عنوانك إلى عنوانك. ولا يشمل رسومًا لا تُحتسب عليك، ولا إكرامية لا تلزم أحدًا، ولا زمن انتظار لم يُتفق عليه: فإن أردت بقاء السيارة في الطائف أو إعادتك في المساء نفسه فاذكر ذلك ليُسعَّر كذلك لا أن يُكتشف كذلك.",
          },
        ],
      },
    ],
  },

  booking: {
    heading: { en: "What to send for a quotation", ar: "ما ترسله لطلب عرض السعر" },
    paragraphs: [
      {
        en: "The Jeddah pickup — a full address, or the flight number, the station or the vessel — and the address in Taif, Al Hada or Al Shafa. The date and the hour. How many passengers and how many suitcases. And whether anyone in the party is not Muslim, because that is what decides the route.",
        ar: "نقطة الاستقبال في جدة — عنوان كامل أو رقم رحلة أو محطة أو سفينة — والعنوان في الطائف أو الهدا أو الشفا. والتاريخ والساعة. وعدد الركاب وعدد الحقائب. وهل في المجموعة من ليس مسلمًا، فذاك ما يحدد الطريق.",
      },
      {
        en: "We reply with a written price and the vehicle category. Availability and the details of the trip are confirmed before the booking is accepted, and nothing is charged at this stage.",
        ar: "ونرد بسعر مكتوب وفئة المركبة. وتُؤكَّد الإتاحة وتفاصيل الرحلة قبل قبول الحجز، ولا يُحصَّل شيء في هذه المرحلة.",
      },
    ],
  },

  /*
    The live band. Not a prayer table — both escarpment pages already carry
    one of those and a third would be the templating the route pages are
    written to avoid. The question this page's reader has instead is whether
    they will be on the Aqabat al-Kurr in the dark, which is a daylight
    question and moves by more than an hour across the year.
  */
  daylight: {
    heading: { en: "Will you be on the mountain in daylight?", ar: "هل تكون على الجبل في وضح النهار؟" },
    lead: {
      en: "The last twenty minutes of this drive are the part worth seeing, and they are also the part a driver who does not know the road should not be meeting for the first time after dark. Sunset at Taif moves by well over an hour between midwinter and midsummer, so the hour to leave Jeddah moves with it.",
      ar: "آخر عشرين دقيقة من هذه الرحلة هي الجديرة بالرؤية، وهي أيضًا التي لا ينبغي لسائق لا يعرف الطريق أن يلقاها أول مرة بعد الظلام. وغروب الشمس في الطائف يتحرك أكثر من ساعة بين قلب الشتاء وقلب الصيف، فتتحرك معه ساعة الانطلاق من جدة.",
    },
    labels: {
      sunrise: { en: "Sunrise in Taif", ar: "شروق الشمس في الطائف" },
      sunset: { en: "Sunset in Taif", ar: "غروب الشمس في الطائف" },
      leaveBy: { en: "Leave Jeddah by", ar: "انطلق من جدة قبل" },
    },
    loading: { en: "Working out today's times…", ar: "يجري حساب أوقات اليوم…" },
    method: {
      en: "Today's sunrise and sunset for Taif's own coordinates, on Riyadh local time. The departure time is simply sunset less two and a half hours, the slower end of the published driving range.",
      ar: "شروق اليوم وغروبه لإحداثيات الطائف نفسها، بتوقيت الرياض المحلي. وزمن الانطلاق هو الغروب ناقص ساعتين ونصف، أي الطرف الأبطأ من مدى القيادة المنشور.",
    },
    footnote: {
      en: "Leaving by that hour gets you up the escarpment with the light, not with time to spare — it makes no allowance for traffic leaving Jeddah, for a stop, or for a route planned around Makkah, all of which add to it. Tell us the hour you want to arrive rather than the hour you want to leave, and we will work it backwards with you.",
      ar: "والانطلاق في تلك الساعة يصعد بك الحافة مع الضوء لا مع فضلة منه — فليس فيه حساب لازدحام الخروج من جدة ولا لتوقف ولا لطريق مخطط حول مكة، وكل ذلك يزيد عليه. أخبرنا بساعة الوصول التي تريدها لا بساعة الانطلاق، ونحسبها معك عكسيًا.",
    },
    driveHours: 2.5,
  },

  faqHeading: {
    en: "Jeddah to Taif: common questions",
    ar: "من جدة إلى الطائف: أسئلة شائعة",
  },

  faqs: [
    {
      question: {
        en: "How much is a private transfer from Jeddah to Taif?",
        ar: "كم سعر النقل الخاص من جدة إلى الطائف؟",
      },
      answer: {
        en: "From 500 SAR for a sedan and from 600 SAR for a mid-size SUV, per vehicle and one way, not per person. A van is also from 500 SAR. A full-size SUV is available on request. A pickup at King Abdulaziz airport costs the same as one in the city; the one addition on the rate card is 90 SAR airport parking for Umrah travellers collected at the airport. Every figure is a starting price and the exact price is confirmed in writing before anything is booked.",
        ar: "من 500 ريال للسيدان ومن 600 ريال للدفع الرباعي المتوسط، للمركبة ذهابًا لا للفرد. والڤان كذلك من 500 ريال. والدفع الرباعي الكبير متاح عند الطلب. واستقبال مطار الملك عبدالعزيز بسعر الاستقبال من المدينة نفسه، والإضافة الوحيدة في قائمة الأسعار 90 ريالًا رسوم مواقف للمعتمرين المستقبَلين من المطار. وكل رقم سعر بداية، ويُؤكَّد السعر الدقيق كتابةً قبل أي حجز.",
      },
    },
    {
      question: {
        en: "How far is Taif from Jeddah, and how long does it take?",
        ar: "كم تبعد الطائف عن جدة وكم تستغرق الرحلة؟",
      },
      answer: {
        en: "The rate card measures the journey at 165–175 km and two to two and a half hours of driving. General sources give a wider 163–201 km, because the figure moves with the route taken and with where in Jeddah you start. A journey planned around Makkah, or sent up Al Sail because Al Hada is closed, takes longer than the published range — we quote the time for the route actually planned.",
        ar: "تقيس قائمة الأسعار الرحلة بـ165–175 كم وساعتين إلى ساعتين ونصف من القيادة. وتعطي المصادر العامة مدى أوسع بين 163 و201 كم، لأن الرقم يتغير بتغير الطريق المسلوك وبموضع انطلاقك في جدة. والرحلة المخططة حول مكة، أو المحوَّلة إلى طريق السيل لإغلاق الهدا، تستغرق أكثر من المدى المنشور — ونحن نُسعّر زمن الطريق المخطط فعلًا.",
      },
    },
    {
      question: {
        en: "Our party includes someone who is not Muslim. Does that change the journey?",
        ar: "في مجموعتنا من ليس مسلمًا. فهل يغيّر ذلك الرحلة؟",
      },
      answer: {
        en: "It changes the route, not the destination, and it changes nothing about the price. Taif is open to everyone. Makkah is not, and the most direct road from Jeddah runs past it — entry to Makkah is limited to Muslims by the authorities, and the restriction applies to everyone in the vehicle rather than to whoever booked it. Say so in the enquiry and the journey is planned to avoid the city from the start. We do not publish which route that is: no authority documents it. Madinah's rule is a separate matter and should not be assumed from this one.",
        ar: "يغيّر الطريق لا الوجهة، ولا يغيّر من السعر شيئًا. فالطائف مفتوحة للجميع، ومكة ليست كذلك، والطريق الأقصر من جدة يمر بها — ودخول مكة مقصور على المسلمين بقرار الجهات المختصة، والقيد يسري على كل من في المركبة لا على من قام بالحجز. فاذكر ذلك في الاستفسار وتُخطَّط الرحلة لتجنّب المدينة من البداية. ولا ننشر أي طريق هو، إذ لا توثّقه جهة رسمية. وحكم المدينة المنورة أمر منفصل لا يُقاس على هذا.",
      },
    },
    {
      question: {
        en: "Can you collect us from Jeddah airport and drive straight to Taif?",
        ar: "هل تستقبلوننا من مطار جدة وتنطلقون مباشرة إلى الطائف؟",
      },
      answer: {
        en: "Yes, and it is the most common version of this journey. Send the flight number so the pickup follows the aircraft rather than a clock time. The airport pickup costs the same as a city pickup by the rate card's own rule. Give us the Taif address at the same time — if it is in Al Hada or Al Shafa rather than the city, the last climb is part of the quotation.",
        ar: "نعم، وهي أكثر صور هذه الرحلة شيوعًا. أرسل رقم الرحلة ليتبع الاستقبالُ الطائرةَ لا توقيت الساعة. واستقبال المطار بسعر الاستقبال من المدينة نفسه بقاعدة قائمة الأسعار. وأرسل عنوان الطائف في الوقت نفسه — فإن كان في الهدا أو الشفا لا في المدينة فالصعود الأخير داخل في عرض السعر.",
      },
    },
    {
      question: {
        en: "Is Taif cooler than Jeddah in summer?",
        ar: "هل الطائف أبرد من جدة في الصيف؟",
      },
      answer: {
        en: "Yes, but the degrees understate it. Jeddah's daytime highs reach the upper 30s in high summer against the low to mid 30s in Taif, which sounds like a small difference. The difference people actually notice is the humidity: Taif's July air holds about 27 per cent against Jeddah's 53 per cent. Dry mountain air at 1,800 metres also loses its heat quickly after sunset, so take something warm even in August.",
        ar: "نعم، لكن الدرجات تقصّر عن وصف الفرق. فحرارة جدة النهارية تبلغ أواخر الثلاثينات في ذروة الصيف أمام أوائل الثلاثينات إلى أواسطها في الطائف، وهو فرق يبدو يسيرًا. وإنما الفرق الذي يلحظه الناس هو الرطوبة: فهواء الطائف في يوليو يحمل نحو 27 بالمئة أمام 53 بالمئة في جدة. والهواء الجبلي الجاف على 1,800 متر يفقد حرارته سريعًا بعد الغروب، فخذ ما يدفئ ولو في أغسطس.",
      },
    },
    {
      question: {
        en: "What happens to our booking if the mountain road is closed?",
        ar: "ماذا يحدث لحجزنا إن أُغلق الطريق الجبلي؟",
      },
      answer: {
        en: "It goes up the other way and we tell you before you set off. A private car normally climbs by Al Hada, which is prohibited to trucks and large buses every day of the year and closes to everything in fog and heavy rain — it is among the most frequently closed roads in the Kingdom. When it shuts, the journey takes Al Sail instead, which is longer and has no comparable climb, so the arrival time moves. That is weather and vehicle rather than a change of plan, and it is not a reason to re-book. The full comparison of the two roads is on the Makkah to Taif page.",
        ar: "تصعد من الطريق الآخر، ونخبرك قبل الانطلاق. فالسيارة الخاصة تصعد عادةً بطريق الهدا، وهو ممنوع على الشاحنات والحافلات الكبيرة كل يوم من أيام السنة، ويُغلق أمام الجميع في الضباب والأمطار الغزيرة — وهو من أكثر طرق المملكة إغلاقًا. ومتى أُغلق سلكت الرحلة طريق السيل، وهو أطول وليس فيه صعود مماثل، فيتحرك وقت الوصول. وذاك طقس ومركبة لا تبديل خطة، وليس سببًا لإعادة الحجز. وتفصيل المقارنة بين الطريقين في صفحة «من مكة إلى الطائف».",
      },
    },
    {
      question: {
        en: "Can the car wait in Taif and bring us back the same day?",
        ar: "هل تنتظر السيارة في الطائف وتعيدنا في اليوم نفسه؟",
      },
      answer: {
        en: "Yes, and it is worth asking for it as a day trip rather than as two one-way transfers. Tell us roughly how long you want to be up there and whether you want to stop anywhere on the way — Al Hada and Al Shafa are the usual answers. It is quoted as one journey with the waiting agreed in advance rather than added to an invoice afterwards.",
        ar: "نعم، والأولى أن تطلبها رحلة يوم لا نقلتين ذهابًا. أخبرنا كم تريد البقاء هناك تقريبًا، وهل تريد التوقف في الطريق — والهدا والشفا هما الجواب المعتاد. وتُسعَّر رحلةً واحدة بانتظار متفق عليه مسبقًا لا يُضاف إلى فاتورة بعدُ.",
      },
    },
    {
      question: {
        en: "We are nine people with luggage. What do we need?",
        ar: "نحن تسعة أشخاص بحقائب. فماذا نحتاج؟",
      },
      answer: {
        en: "More than one vehicle. A van or a full-size SUV takes up to seven passengers, so nine people is two vehicles whichever way it is counted — and on a summer run up this road the real constraint is usually the suitcases rather than the seats. Send the actual number of people and the actual number of bags and we will quote what genuinely fits, not what fits on paper.",
        ar: "أكثر من مركبة. فالڤان أو الدفع الرباعي الكبير يتسع لسبعة ركاب، فالتسعة مركبتان بأي حساب — وفي صعود صيفي على هذا الطريق يكون القيد الحقيقي الحقائبَ لا المقاعد غالبًا. أرسل عدد الأشخاص الحقيقي وعدد الحقائب الحقيقي ونعرض عليك ما يسع فعلًا لا ما يسع على الورق.",
      },
    },
  ],

  related: [
    {
      routeKey: "taifToJeddah",
      label: { en: "Taif to Jeddah", ar: "من الطائف إلى جدة" },
      note: {
        en: "The way home, at the same price, with a calculator that works the departure hour backwards from the hour you have to be at the airport.",
        ar: "طريق العودة، بالسعر نفسه، وفيه حاسبة تحسب ساعة الانطلاق رجوعًا من الساعة التي يجب أن تكون فيها بالمطار.",
      },
    },
    {
      routeKey: "makkahToTaif",
      label: { en: "Makkah to Taif", ar: "من مكة إلى الطائف" },
      note: {
        en: "The same escarpment from the other side of the plain, with the full comparison of the Al Hada and Al Sail roads.",
        ar: "الحافة نفسها من الجهة الأخرى من السهل، وفيها المقارنة الكاملة بين طريقي الهدا والسيل.",
      },
    },
    {
      routeKey: "taifToMakkah",
      label: { en: "Taif to Makkah", ar: "من الطائف إلى مكة" },
      note: {
        en: "The descent, and the page to read if you are going on to Makkah rather than staying in Taif.",
        ar: "النزول، وهي الصفحة التي تقرؤها إن كنت متجهًا إلى مكة بدل الإقامة في الطائف.",
      },
    },
    {
      routeKey: "taif",
      label: { en: "Taif transfers", ar: "التوصيل في الطائف" },
      note: {
        en: "The destination itself: Taif airport, the Al Hada and Al Shafa highlands, and moving around once you are up.",
        ar: "الوجهة نفسها: مطار الطائف، ومرتفعات الهدا والشفا، والتنقل بعد الوصول.",
      },
    },
    {
      routeKey: "jeddahAirport",
      label: { en: "Jeddah airport transfers", ar: "التوصيل من مطار جدة" },
      note: {
        en: "Arrivals at King Abdulaziz, and what to send so the pickup follows the aircraft.",
        ar: "الوصول إلى مطار الملك عبدالعزيز، وما ترسله ليتبع الاستقبالُ الطائرةَ.",
      },
    },
    {
      routeKey: "jeddah",
      label: { en: "Jeddah transfers", ar: "التوصيل في جدة" },
      note: {
        en: "Everything that starts in Jeddah — the airport, the road to Makkah, and the other intercity journeys.",
        ar: "كل ما يبدأ من جدة — المطار، والطريق إلى مكة، وسائر الرحلات بين المدن.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "Jeddah → Taif", ar: "جدة ← الطائف" },
    heading: {
      en: "Send the two addresses and who is travelling",
      ar: "أرسل العنوانين ومن المسافرون",
    },
    body: {
      en: "A written price for the whole vehicle, one way, with the route planned for your party before anyone gets in the car. No payment is taken at this stage.",
      ar: "سعر مكتوب للمركبة كاملة ذهابًا، والطريق مخطط لمجموعتك قبل أن يركب أحد السيارة. ولا يُحصَّل أي مبلغ في هذه المرحلة.",
    },
    button: { en: "Get a Jeddah–Taif quote", ar: "اطلب عرض سعر جدة–الطائف" },
  },
};
