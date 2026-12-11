import type { LongHaulPage } from "@/lib/content/long-haul/types";

/**
 * Doha to Riyadh — out of the peninsula and north-west to the capital.
 *
 * The structural difference from the eastbound page, and the reason this is
 * not that page reversed: **the border comes early here.** Going east, Salwa
 * sits at roughly the 470 km mark, after most of the driving. Going west, the
 * Qatari leg is only about 100 km, so travellers reach both posts within the
 * first hour or so and then have five hours of Saudi road afterwards. That
 * inverts the planning entirely — a delay at the gate is absorbed by the rest
 * of the day rather than landing on the arrival — and it is the single most
 * useful thing this page has to say.
 *
 * The second difference is the traffic. A meaningful share of westbound
 * passengers are travelling on to Makkah or Madinah, so the onward chain is
 * addressed here and not eastbound.
 *
 * The same refusals apply in both directions: Salwa / Abu Samra is named,
 * nothing about hours, lanes, waiting or procedures is published, and entry
 * is the authorities' decision. The rate card marks this route ⇄, so both
 * pages read one fare record. No FAQ here appears on any other long-haul page.
 */
export const dohaToRiyadh: LongHaulPage = {
  routeKey: "dohaToRiyadh",
  reverseRouteKey: "riyadhToDoha",
  imageKey: "dest-riyadh",
  midImageKey: "alahsa-qaysariyah",

  from: { en: "Doha", ar: "الدوحة" },
  to: { en: "Riyadh", ar: "الرياض" },
  distanceLabel: { en: "570–600 km", ar: "570–600 كم" },
  durationLabel: { en: "5.5–6.5 hrs + border", ar: "5.5–6.5 ساعة + المعبر" },

  seo: {
    title: {
      en: "Doha to Riyadh by Road | Private Car via Abu Samra",
      ar: "من الدوحة إلى الرياض برًّا | سيارة خاصة عبر أبو سمرة",
    },
    description: {
      en: "Private car with driver from Doha to Riyadh through Abu Samra and Salwa — 570–600 km, 5.5–6.5 hours driving plus the border, which comes early on this direction. Mid-size SUV from 1,500 SAR. Onward legs to Makkah and Madinah quoted together.",
      ar: "سيارة خاصة بسائق من الدوحة إلى الرياض عبر أبو سمرة وسلوى — 570–600 كم و5.5–6.5 ساعة قيادة إضافة إلى المعبر، وهو يأتي مبكرًا في هذا الاتجاه. دفع رباعي متوسط من 1,500 ريال. والمراحل التالية إلى مكة والمدينة تُسعَّر معًا.",
    },
  },

  crumbLabel: { en: "Doha to Riyadh", ar: "الدوحة إلى الرياض" },

  hero: {
    eyebrow: { en: "Cross-border · North-west", ar: "عبر الحدود · شمالًا غربًا" },
    h1: {
      en: "Doha to Riyadh by private car",
      ar: "من الدوحة إلى الرياض بسيارة خاصة",
    },
    lead: {
      en: "Out of the peninsula and across the Kingdom to the capital. The useful thing about this direction is the order: the border comes in the first hour rather than the sixth, so if the gate is slow there is still a whole day left to absorb it.",
      ar: "خروجًا من شبه الجزيرة وعبورًا للمملكة إلى العاصمة. والمفيد في هذا الاتجاه هو الترتيب: فالمعبر يأتي في الساعة الأولى لا السادسة، فإن تأخرت البوابة بقي يوم كامل يستوعب التأخير.",
    },
  },

  stats: [
    {
      label: { en: "Approximate distance", ar: "المسافة التقريبية" },
      value: { en: "570–600 km", ar: "570–600 كم" },
      note: {
        en: "About 100 km from Doha down to Abu Samra, then roughly 460–500 km from Salwa north-west to Riyadh.",
        ar: "نحو 100 كم من الدوحة نزولًا إلى أبو سمرة، ثم نحو 460–500 كم من سلوى شمالًا غربًا إلى الرياض.",
      },
    },
    {
      label: { en: "Driving time", ar: "زمن القيادة" },
      value: { en: "5.5–6.5 hours", ar: "5.5–6.5 ساعة" },
      note: {
        en: "Driving only. The crossing is additional, and on this direction it falls early rather than late.",
        ar: "زمن القيادة وحده. والمعبر إضافي، وفي هذا الاتجاه يقع مبكرًا لا متأخرًا.",
      },
    },
    {
      label: { en: "Fares from", ar: "الأسعار تبدأ من" },
      value: { en: "1,500 SAR", ar: "1,500 ريال" },
      note: {
        en: "Mid-size SUV, one way, per vehicle. Priced the same as the eastbound leg. Sedan and van are quoted per journey.",
        ar: "دفع رباعي متوسط، للاتجاه الواحد وللمركبة. بالسعر نفسه كالاتجاه الشرقي. والسيدان والڤان يُسعَّران لكل رحلة.",
      },
    },
    {
      label: { en: "The crossing", ar: "المعبر" },
      value: { en: "Abu Samra → Salwa", ar: "أبو سمرة ← سلوى" },
      note: {
        en: "The Qatari post first, then the Saudi one, where this journey's entry formalities happen.",
        ar: "المنفذ القطري أولًا ثم السعودي، وفيه تجري إجراءات الدخول لهذه الرحلة.",
      },
    },
  ],

  fareLead: {
    en: "The rate card prices this route the same in both directions, so these are the figures you will have seen going the other way. Two categories carry published starting prices; the sedan and the van are available here and quoted per journey.",
    ar: "تُسعّر بطاقة الأسعار هذا المسار بالقيمة ذاتها في الاتجاهين، فهذه هي الأرقام التي رأيتها في الاتجاه الآخر. وفئتان لهما أسعار ابتدائية منشورة؛ أما السيدان والڤان فمتاحان هنا ويُسعَّران لكل رحلة.",
  },
  rateKey: "riyadhDoha",
  vehicleNotes: {
    sedan: {
      en: "Available and priced per journey rather than from the list. Workable for one or two people on a six-hour drive, particularly as the hard part of this direction is over early.",
      ar: "متاحة وتُسعَّر لكل رحلة لا من القائمة. وهي مناسبة لشخص أو اثنين في رحلة من ست ساعات، خاصةً أن الجزء الصعب في هذا الاتجاه ينتهي مبكرًا.",
    },
    midSuv: {
      en: "Five seats and the lowest published figure on the route. The common booking in both directions.",
      ar: "خمسة مقاعد وأقل رقم منشور على المسار. وهي الحجز الشائع في الاتجاهين.",
    },
    fullSuv: {
      en: "Seven seats and the most luggage space. Worth the extra if the journey continues past Riyadh towards the holy cities rather than ending there.",
      ar: "سبعة مقاعد وأكبر مساحة أمتعة. وتستحق الزيادة إن كانت الرحلة تتجاوز الرياض نحو الحرمين ولا تنتهي عندها.",
    },
    van: {
      en: "On request and quoted per journey. Ask if you are seven with full cases, or if the group is continuing on from Riyadh.",
      ar: "عند الطلب ويُسعَّر لكل رحلة. اسألنا إن كنتم سبعة بحقائب ممتلئة، أو إن كانت المجموعة ستكمل من الرياض.",
    },
  },
  noFareNote: {
    en: "We publish no fixed fare for this route. Send the two addresses and the date and a price comes back in writing.",
    ar: "لا ننشر سعرًا ثابتًا لهذا المسار. أرسل العنوانين والتاريخ ويصلك السعر مكتوبًا.",
  },

  overview: {
    heading: {
      en: "Why this direction is the easier one to plan",
      ar: "لماذا التخطيط لهذا الاتجاه أيسر",
    },
    paragraphs: [
      {
        en: "The two directions on this road cover the same distance and cost the same, but they do not feel the same to plan. Driving to Doha, the border sits at roughly the 470 kilometre mark — after nearly all the driving, and immediately before the arrival. Any delay there lands directly on whatever you had arranged for that evening.",
        ar: "الاتجاهان على هذا الطريق يقطعان المسافة نفسها وبالتكلفة نفسها، لكن التخطيط لهما لا يبدو واحدًا. ففي السفر إلى الدوحة يقع المعبر عند نحو الكيلومتر 470 — بعد القيادة كلها تقريبًا وقبيل الوصول مباشرة. وأي تأخير هناك يقع مباشرة على ما رتّبته لتلك الأمسية.",
      },
      {
        en: "Coming the other way, the Qatari leg is only about a hundred kilometres, so you reach Abu Samra and Salwa within the first hour or so. Whatever the posts take happens at the start of the day, and the five hours of Saudi road that follow act as a buffer. It is the same journey, but the risk sits in a much more forgiving place, and it is why we are more relaxed about agreeing a firm arrival time westbound than eastbound.",
        ar: "وفي الاتجاه المعاكس تكون المرحلة القطرية نحو مئة كيلومتر فحسب، فتبلغ أبو سمرة وسلوى في الساعة الأولى تقريبًا. وما يستغرقه المنفذان يقع في أول اليوم، وتعمل ساعات الطريق السعودي الخمس التالية حاجزًا ممتصًّا. فهي الرحلة نفسها، لكن المخاطرة تقع في موضع أرحم بكثير، ولهذا نكون أكثر ارتياحًا للاتفاق على وقت وصول محدد غربًا منه شرقًا.",
      },
      {
        en: "The other thing that distinguishes westbound is who is in the car. Alongside Qatar residents travelling to the capital for work and Saudis driving home, a steady share are travellers heading on to Makkah or Madinah — for whom Riyadh is a staging point rather than a destination. That is a chain worth planning in one conversation, because arriving and then looking for a second car is the expensive way to do it.",
        ar: "والأمر الآخر الذي يميز الاتجاه غربًا هو من يركب السيارة. فإلى جانب المقيمين في قطر القاصدين العاصمة لعمل والسعوديين العائدين إلى ديارهم، ثمة شريحة ثابتة من المسافرين المتجهين إلى مكة أو المدينة — وتمثل الرياض لهم محطة انطلاق لا وجهة. وهذه سلسلة تستحق التخطيط في محادثة واحدة، لأن الوصول ثم البحث عن سيارة ثانية هو الطريقة الأغلى.",
      },
    ],
  },

  flyOrDrive: {
    fly: {
      heading: { en: "An hour in the air", ar: "ساعة واحدة جوًّا" },
      body: {
        en: "Doha and Riyadh are an hour apart by plane with frequent services. Travelling alone and light, fly. We do not sell flights and gain nothing by arguing the point.",
        ar: "الدوحة والرياض تفصلهما ساعة جوًّا برحلات متكررة. فإن كنت مسافرًا بمفردك وبأمتعة خفيفة، فسافر جوًّا. ونحن لا نبيع تذاكر طيران ولا نكسب شيئًا من الجدال في ذلك.",
      },
    },
    drive: {
      heading: { en: "What the car does that the plane cannot", ar: "ما تفعله السيارة ولا تفعله الطائرة" },
      body: {
        en: "Westbound in particular, the car tends to win on what happens after Riyadh rather than on the journey itself.",
        ar: "في الاتجاه غربًا خاصةً، تتفوق السيارة بما يحدث بعد الرياض أكثر من الرحلة نفسها.",
      },
      points: [
        {
          en: "The onward leg to Makkah or Madinah can be arranged in the same conversation, with one operator.",
          ar: "المرحلة التالية إلى مكة أو المدينة يمكن ترتيبها في المحادثة نفسها ومع مشغّل واحد.",
        },
        {
          en: "One fare for the vehicle whether two travel or seven, with nothing weighed or checked in.",
          ar: "أجرة واحدة للمركبة سواء سافر اثنان أو سبعة، دون وزن ولا تسجيل.",
        },
        {
          en: "The border falls early, so a slow gate costs you margin rather than your evening.",
          ar: "المعبر يأتي مبكرًا، فالبوابة البطيئة تكلّفك هامشًا لا أمسيتك.",
        },
        {
          en: "Door to door at both ends, which matters most with children or elderly travellers.",
          ar: "من الباب إلى الباب في الطرفين، وهو ما يهم أكثر مع الأطفال أو كبار السن.",
        },
      ],
    },
  },

  stages: {
    heading: { en: "The road north-west, stage by stage", ar: "الطريق شمالًا غربًا مرحلة بمرحلة" },
    lead: {
      en: "Approximate positions measured from central Doha and rounded. Note how early the two posts fall — that is the defining feature of this direction.",
      ar: "مواقع تقريبية محسوبة من وسط الدوحة ومقرّبة. ولاحظ كم يأتي المنفذان مبكرًا — فتلك السمة المميزة لهذا الاتجاه.",
    },
    items: [
      {
        name: { en: "Doha", ar: "الدوحة" },
        km: 0,
        detail: {
          en: "Pickup from a hotel, residence, office or Hamad International Airport. Name the district — West Bay, the Corniche, Lusail and Al Wakrah are all different starting points for the run south.",
          ar: "الانطلاق من فندق أو سكن أو مكتب أو مطار حمد الدولي. واذكر المنطقة — فالخليج الغربي والكورنيش ولوسيل والوكرة نقاط انطلاق مختلفة للتوجه جنوبًا.",
        },
      },
      {
        name: { en: "Abu Samra", ar: "أبو سمرة" },
        km: 105,
        detail: {
          en: "The Qatari post, in the far south-west of the peninsula, reached inside the first hour or so. Exit formalities happen here before the Saudi side.",
          ar: "المنفذ القطري، في أقصى جنوب غرب شبه الجزيرة، ويُبلغ خلال الساعة الأولى تقريبًا. وتجري إجراءات الخروج هنا قبل الجانب السعودي.",
        },
      },
      {
        name: { en: "Salwa", ar: "سلوى" },
        km: 115,
        detail: {
          en: "The Saudi post facing it, and the entry point on this run. Everything uncertain about the day is concentrated here, at the start, which is the advantage of travelling this way round.",
          ar: "المنفذ السعودي المقابل له، وهو نقطة الدخول في هذه الرحلة. وكل ما هو غير مؤكد في اليوم يتركز هنا في البداية، وتلك ميزة السفر في هذا الاتجاه.",
        },
      },
      {
        name: { en: "Hofuf", ar: "الهفوف" },
        km: 255,
        detail: {
          en: "Al Ahsa's main city, and the obvious place to eat and pray once the posts are behind you. For many passengers this is where the day actually relaxes.",
          ar: "مدينة الأحساء الرئيسية، والمكان البديهي للطعام والصلاة بعد تجاوز المنفذين. ولكثير من الركاب هنا يسترخي اليوم فعلًا.",
        },
      },
      {
        name: { en: "Al Kharj", ar: "الخرج" },
        km: 500,
        detail: {
          en: "The last town before the capital's traffic begins to count. From here the remaining time depends mostly on the hour you reach Riyadh's ring roads.",
          ar: "آخر بلدة قبل أن يبدأ ازدحام العاصمة بالتأثير. ومن هنا يتوقف الوقت المتبقي غالبًا على الساعة التي تبلغ فيها طرق الرياض الدائرية.",
        },
      },
      {
        name: { en: "Riyadh", ar: "الرياض" },
        km: 585,
        detail: {
          en: "Drop-off at your address, hotel, office or King Khalid International Airport. If the trip continues to Makkah or Madinah, say so at the enquiry stage — that leg is quoted separately and is far easier to arrange in advance.",
          ar: "النزول عند عنوانك أو فندقك أو مكتبك أو مطار الملك خالد الدولي. وإن كانت الرحلة تستمر إلى مكة أو المدينة فاذكر ذلك عند الاستفسار — فتلك المرحلة تُسعَّر على حدة وترتيبها مسبقًا أيسر بكثير.",
        },
      },
    ],
  },

  border: {
    heading: { en: "Entering Saudi Arabia at Salwa", ar: "الدخول إلى السعودية عند سلوى" },
    lead: {
      en: "Abu Samra and Salwa are Qatar's only land border, and on this direction you reach them within the first hour. The Qatari exit comes first, the Saudi entry second.",
      ar: "أبو سمرة وسلوى هما حدود قطر البرية الوحيدة، وفي هذا الاتجاه تبلغهما خلال الساعة الأولى. فالخروج القطري أولًا ثم الدخول السعودي ثانيًا.",
    },
    crossing: {
      saudiSide: { en: "Salwa", ar: "سلوى" },
      otherSide: { en: "Abu Samra", ar: "أبو سمرة" },
    },
    paragraphs: [
      {
        en: "Travelling west the Saudi post is an entry rather than an exit, and entry is where requirements matter most. Visas, permits and whatever documentation applies on your date are set by the authorities, vary by nationality and purpose of travel, and change. We do not advise on any of it, cannot obtain anything for you, and have no influence over a decision taken at the post.",
        ar: "في السفر غربًا يكون المنفذ السعودي منفذ دخول لا خروج، والدخول هو موضع أهمية المتطلبات القصوى. فالتأشيرات والتصاريح وأي مستندات تنطبق في تاريخك تحددها الجهات الرسمية، وتختلف بالجنسية وبغرض السفر، وتتغير. ونحن لا نقدّم مشورة في شيء من ذلك، ولا نستطيع استخراج شيء لك، ولا تأثير لنا في قرار يُتخذ في المنفذ.",
      },
      {
        en: "The crossing was closed between 2017 and January 2021 and has operated since. If you are checking whether it is open for your travel date, the Saudi and Qatari authorities are the source — not us, and not a transfer website. What we do is hold the car and driver for the whole journey including the wait, and plan the driving on both sides.",
        ar: "وقد أُغلق المعبر بين 2017 ويناير 2021 وهو عامل منذئذ. وإن كنت تتحقق من كونه مفتوحًا في تاريخ سفرك، فالجهات السعودية والقطرية هي المرجع — لا نحن ولا موقع نقل. وما نفعله هو الاحتفاظ بالسيارة والسائق للرحلة كاملةً بما في ذلك الانتظار، والتخطيط للقيادة على الجانبين.",
      },
    ],
    note: {
      en: "We publish no opening hours, lanes, waiting times or procedures for Abu Samra or Salwa. They change, they differ by vehicle and nationality, and the authorities on both sides are the place to confirm them.",
      ar: "لا ننشر مواعيد عمل ولا مسارات ولا أزمنة انتظار ولا إجراءات لأبو سمرة أو سلوى. فهي تتغيّر، وتختلف باختلاف المركبة والجنسية، والجهات الرسمية على الجانبين هي مرجع تأكيدها.",
    },
  },

  pickup: {
    heading: { en: "Leaving Doha", ar: "المغادرة من الدوحة" },
    paragraphs: [
      {
        en: "We collect from any address in Doha — hotel, residence, office — and from Hamad International Airport. If you are starting straight off an inbound flight, give the flight number rather than a clock time so the driver works from the aircraft rather than an assumption.",
        ar: "نستقبلك من أي عنوان في الدوحة — فندق أو سكن أو مكتب — ومن مطار حمد الدولي. وإن كنت تبدأ مباشرة بعد رحلة قادمة فزوّدنا برقم الرحلة بدل التوقيت الثابت ليعمل السائق على أساس وصول الطائرة لا على افتراض.",
      },
      {
        en: "Because the posts come early on this direction, the departure time is doing a different job than it does eastbound: it is not protecting your arrival so much as deciding whether you reach the border before or after the busier part of the morning. Tell us when you need to be in Riyadh and we will work the start back from it.",
        ar: "ولأن المنفذين يأتيان مبكرًا في هذا الاتجاه، فإن وقت الانطلاق يؤدي دورًا يختلف عن دوره شرقًا: فهو لا يحمي وصولك بقدر ما يحدد أتبلغ الحدود قبل الجزء الأكثر ازدحامًا من الصباح أم بعده. أخبرنا متى تريد أن تكون في الرياض ونرتّب البدء رجوعًا منه.",
      },
    ],
  },

  dropoff: {
    heading: { en: "Arriving in Riyadh — or continuing", ar: "الوصول إلى الرياض — أو المواصلة" },
    paragraphs: [
      {
        en: "Door to door to a home, hotel, office or King Khalid International Airport. Riyadh is spread out and the last stretch varies a good deal between Olaya, the diplomatic quarter and the far north, so we quote against the address rather than the district.",
        ar: "من الباب إلى الباب: منزل أو فندق أو مكتب أو مطار الملك خالد الدولي. والرياض مترامية، ويتفاوت المشوار الأخير كثيرًا بين العليا والحي الدبلوماسي وأقصى الشمال، فنُسعّر على العنوان لا على الحي.",
      },
      {
        en: "If Riyadh is a staging point on the way to the holy cities, say so in the first message. Riyadh to Makkah and Riyadh to Madinah are long journeys in their own right with their own prices, and quoting the chain together means the schedule actually connects. Entry to Makkah is restricted to Muslims, and we will not carry a passenger who is not legally permitted to enter on the travel date. We arrange road transport only — we are not an official Hajj or Umrah operator and do not issue permits or visas.",
        ar: "وإن كانت الرياض محطة في الطريق إلى الحرمين فاذكر ذلك في الرسالة الأولى. فالرياض إلى مكة والرياض إلى المدينة رحلتان طويلتان بحد ذاتهما ولهما أسعارهما، وتسعير السلسلة معًا يجعل الجدول متصلًا فعلًا. ودخول مكة مقصور على المسلمين، ولا ننقل راكبًا لا يحق له نظامًا الدخول في تاريخ الرحلة. ونحن نرتّب النقل البري فقط — لسنا مشغّلاً رسميًا للحج أو العمرة ولا نُصدر تصاريح أو تأشيرات.",
      },
    ],
  },

  practical: {
    items: [
      {
        heading: { en: "The early border is an advantage", ar: "المعبر المبكر ميزة" },
        paragraphs: [
          {
            en: "Use it. Because the posts fall in the first hour, a firm arrival time in Riyadh is more realistic on this direction than on the eastbound leg, and a morning departure from Doha generally puts you in the capital in the evening with margin left. We will still not promise an arrival time, but we are more comfortable planning to one here.",
            ar: "استفد منها. فلأن المنفذين يقعان في الساعة الأولى، يكون تحديد وقت وصول ثابت إلى الرياض أكثر واقعية في هذا الاتجاه منه في الاتجاه الشرقي، والمغادرة الصباحية من الدوحة تضعك عادةً في العاصمة مساءً مع بقاء هامش. ومع ذلك لن نعد بوقت وصول، لكننا أكثر ارتياحًا للتخطيط على أساسه هنا.",
          },
        ],
      },
      {
        heading: { en: "Entry is the authorities' decision", ar: "الدخول قرار الجهات الرسمية" },
        paragraphs: [
          {
            en: "Everything about visas, permits and admissibility at Salwa belongs to the Saudi authorities. We do not advise on requirements and cannot influence a decision made at the post. Confirm your position before you fix a date around a vehicle, and tell us if anything about your situation is unusual so we can be realistic with you.",
            ar: "كل ما يتعلق بالتأشيرات والتصاريح وأهلية الدخول في سلوى يعود إلى الجهات السعودية. ونحن لا نقدّم مشورة في المتطلبات ولا نؤثر في قرار يُتخذ في المنفذ. فتحقق من وضعك قبل تثبيت تاريخ حول مركبة، وأخبرنا إن كان في حالتك ما هو غير معتاد لنكون واقعيين معك.",
          },
        ],
      },
      {
        heading: { en: "Hofuf is the natural break", ar: "الهفوف محطة الاستراحة الطبيعية" },
        paragraphs: [
          {
            en: "Once the posts are behind you, Hofuf is the first substantial city and the usual meal and prayer stop. If you want longer there — the oasis or the Qaysariyah souq — mention it in the enquiry so the time is built into the quotation rather than negotiated on the day.",
            ar: "بعد تجاوز المنفذين تكون الهفوف أول مدينة كبيرة ومحطة الطعام والصلاة المعتادة. وإن أردت وقتًا أطول هناك — الواحة أو سوق القيصرية — فاذكره في الاستفسار ليُحتسب الوقت في عرض السعر لا أن يُتفاوض عليه في اليوم نفسه.",
          },
        ],
      },
      {
        heading: { en: "The outbound leg", ar: "رحلة الذهاب" },
        paragraphs: [
          {
            en: "Riyadh to Doha is the same road and crossing eastbound, at the same starting prices, and it has its own page — worth reading if you are booking a return, because the border falls in a very different place on that direction.",
            ar: "الرياض إلى الدوحة هي الطريق نفسه والمعبر نفسه شرقًا، بالأسعار الابتدائية ذاتها، ولها صفحتها — وتستحق القراءة إن كنت تحجز ذهابًا وإيابًا، لأن المعبر يقع في موضع مختلف تمامًا في ذلك الاتجاه.",
          },
        ],
      },
    ],
  },

  checklist: {
    heading: {
      en: "Before you drive from Doha into Saudi Arabia",
      ar: "قبل أن تقود من الدوحة إلى السعودية",
    },
    lead: {
      en: "This is not a statement of the rules — the rules are the authorities'. It is the set of things that, from running this road, decide whether the day works. Entry matters more on this direction than on the way out, because Salwa is where you are admitted rather than cleared.",
      ar: "هذه ليست بيانًا بالأنظمة — فالأنظمة من شأن الجهات الرسمية. وإنما هي مجموعة الأمور التي تحدد، من واقع تشغيلنا لهذا الطريق، أينجح اليوم أم لا. والدخول أهم في هذا الاتجاه منه في الخروج، لأن سلوى هي موضع قبولك لا موضع إنهاء إجراءاتك.",
    },
    groups: [
      {
        title: { en: "Settle before you book", ar: "احسم قبل الحجز" },
        caption: {
          en: "Entry questions, for the authorities",
          ar: "أسئلة الدخول، وهي للجهات الرسمية",
        },
        items: [
          {
            en: "What Saudi entry permission applies to your nationality on your travel date.",
            ar: "ما إذن الدخول السعودي المنطبق على جنسيتك في تاريخ سفرك.",
          },
          {
            en: "Whether your documents remain valid well past the date, not just up to it.",
            ar: "هل تبقى وثائقك سارية إلى ما بعد التاريخ بمدة، لا حتى التاريخ فحسب.",
          },
          {
            en: "The current operating position at Abu Samra and Salwa for your crossing day.",
            ar: "الوضع التشغيلي الحالي في أبو سمرة وسلوى ليوم عبورك.",
          },
          {
            en: "Whether anything you are carrying is a customs question — that is theirs to answer, not ours.",
            ar: "هل في ما تحمله ما يثير سؤالًا جمركيًّا — فجوابه لديهم لا لدينا.",
          },
        ],
      },
      {
        title: { en: "Send with your enquiry", ar: "أرسله مع استفسارك" },
        caption: {
          en: "These decide the vehicle and the price",
          ar: "فهذه تحدد المركبة والسعر",
        },
        items: [
          {
            en: "Your Doha district and your full Riyadh address, not just the two city names.",
            ar: "منطقتك في الدوحة وعنوانك الكامل في الرياض، لا اسمي المدينتين فحسب.",
          },
          {
            en: "Number of travellers, their ages, and roughly how many large cases.",
            ar: "عدد المسافرين وأعمارهم وعدد الحقائب الكبيرة تقريبًا.",
          },
          {
            en: "Whether the journey continues to Makkah or Madinah after Riyadh.",
            ar: "هل تستمر الرحلة إلى مكة أو المدينة بعد الرياض.",
          },
          {
            en: "Any flight at either end, with its number and time.",
            ar: "أي رحلة جوية في أي من الطرفين، برقمها ووقتها.",
          },
          {
            en: "Whether anyone needs a front seat, a car seat, or wheelchair assistance.",
            ar: "هل يحتاج أحدكم مقعدًا أماميًا أو مقعد أطفال أو مساعدة بكرسي متحرك.",
          },
        ],
      },
      {
        title: { en: "On the day", ar: "في يوم السفر" },
        caption: {
          en: "What this direction rewards",
          ar: "ما يكافئ عليه هذا الاتجاه",
        },
        items: [
          {
            en: "Start in the morning — it puts the posts behind you with the whole day still ahead.",
            ar: "انطلق صباحًا — فذلك يضع المنفذين خلفك واليوم كله أمامك.",
          },
          {
            en: "Expect the main break at Hofuf, once the crossing is done.",
            ar: "توقع الاستراحة الرئيسية في الهفوف بعد إتمام العبور.",
          },
          {
            en: "Keep the Riyadh arrival loose if you can; the gate is early but it is still a gate.",
            ar: "أبقِ موعد الوصول إلى الرياض مرنًا إن أمكن؛ فالبوابة مبكرة لكنها تبقى بوابة.",
          },
          {
            en: "Have the written price agreed before the day rather than at the kerb.",
            ar: "اتفق على السعر المكتوب قبل الموعد لا عند الرصيف.",
          },
        ],
      },
    ],
    footnote: {
      en: "We hold the car and driver for the whole journey including the wait at both posts, and we will tell you plainly if the plan you describe does not leave enough room. We will not predict the crossing or advise on entry requirements — both belong to the authorities on either side.",
      ar: "نحتفظ بالسيارة والسائق للرحلة كاملةً بما في ذلك الانتظار عند المنفذين، وسنخبرك بصراحة إن كانت الخطة التي تصفها لا تترك متسعًا كافيًا. ولن نتنبأ بالمعبر ولا نُسدي مشورة في متطلبات الدخول — فكلاهما من شأن الجهات الرسمية على الجانبين.",
    },
  },

  faqHeading: {
    en: "Doha to Riyadh by road: common questions",
    ar: "من الدوحة إلى الرياض برًّا: أسئلة شائعة",
  },

  faqs: [
    {
      question: {
        en: "What does a private car from Doha to Riyadh cost?",
        ar: "كم تكلفة سيارة خاصة من الدوحة إلى الرياض؟",
      },
      answer: {
        en: "A mid-size SUV starts at 1,500 SAR one way and a full-size SUV at 2,500 SAR, per vehicle rather than per passenger. Our rate card prices this route identically in both directions, so these match the outbound leg. The sedan and the van are available here but quoted per journey rather than from the list. These are starting prices and can be discussed; the confirmed figure comes in writing against your two addresses and date.",
        ar: "يبدأ الدفع الرباعي المتوسط من 1,500 ريال للاتجاه الواحد، والدفع الرباعي الكبير من 2,500 ريال، للمركبة لا للراكب. وتُسعّر بطاقة أسعارنا هذا المسار بالقيمة ذاتها في الاتجاهين، فهذه مطابقة لرحلة الذهاب. والسيدان والڤان متاحان هنا لكن يُسعَّران لكل رحلة لا من القائمة. وهذه أسعار تبدأ منها وقابلة للنقاش؛ والرقم المعتمد يصلك مكتوبًا مقابل عنوانيك وتاريخك.",
      },
    },
    {
      question: {
        en: "Does the border come at the start or the end of this drive?",
        ar: "هل يأتي المعبر في بداية هذه الرحلة أم نهايتها؟",
      },
      answer: {
        en: "At the start, and it is the main practical advantage of travelling in this direction. The Qatari leg is only about 100 km, so you reach Abu Samra and Salwa within roughly the first hour, and the five hours of Saudi road afterwards absorb whatever the posts took. Going the other way the border sits at about the 470 km mark, immediately before arrival, where a delay has nowhere to go.",
        ar: "في البداية، وهي الميزة العملية الرئيسية للسفر في هذا الاتجاه. فالمرحلة القطرية نحو 100 كم فحسب، فتبلغ أبو سمرة وسلوى خلال الساعة الأولى تقريبًا، وتستوعب ساعات الطريق السعودي الخمس التالية ما استغرقه المنفذان. أما في الاتجاه الآخر فيقع المعبر عند نحو الكيلومتر 470، قبيل الوصول مباشرة، حيث لا مجال لاستيعاب تأخير.",
      },
    },
    {
      question: {
        en: "Can you collect us from Hamad International Airport?",
        ar: "هل يمكنكم استقبالنا من مطار حمد الدولي؟",
      },
      answer: {
        en: "Yes, and from any address in Doha — hotel, residence or office. If you are connecting straight off an inbound flight rather than starting the day in the city, give us the flight number instead of a clock time so the driver works from the aircraft. Bear in mind this is a six-hour drive plus a crossing, so arriving on a late flight and setting off the same day is rarely a comfortable plan.",
        ar: "نعم، ومن أي عنوان في الدوحة — فندق أو سكن أو مكتب. وإن كنت قادمًا مباشرة على متن رحلة لا تبدأ يومك في المدينة، فزوّدنا برقم الرحلة بدل التوقيت الثابت ليعمل السائق على أساس وصول الطائرة. وضع في حسبانك أن هذه رحلة من ست ساعات ومعبر، فالوصول على رحلة متأخرة والانطلاق في اليوم نفسه نادرًا ما يكون خطة مريحة.",
      },
    },
    {
      question: {
        en: "Can you take us from Doha to Makkah in one booking?",
        ar: "هل يمكنكم نقلنا من الدوحة إلى مكة بحجز واحد؟",
      },
      answer: {
        en: "We can quote the whole chain in one conversation, but it is two journeys rather than one: Doha to Riyadh, then Riyadh to Makkah, which is a long drive in its own right with its own price. Arranging both up front is much easier than finding a second car on arrival. Entry to Makkah is restricted to Muslims and we will not carry a passenger not legally permitted to enter on the travel date. We arrange road transport only and are not an official Hajj or Umrah operator; we do not issue permits or visas.",
        ar: "يمكننا تسعير السلسلة كاملةً في محادثة واحدة، لكنها رحلتان لا رحلة: الدوحة إلى الرياض، ثم الرياض إلى مكة، وهي رحلة طويلة بحد ذاتها ولها سعرها. وترتيبهما مسبقًا أيسر بكثير من البحث عن سيارة ثانية عند الوصول. ودخول مكة مقصور على المسلمين، ولا ننقل راكبًا لا يحق له نظامًا الدخول في تاريخ الرحلة. ونحن نرتّب النقل البري فقط ولسنا مشغّلاً رسميًا للحج أو العمرة؛ ولا نُصدر تصاريح أو تأشيرات.",
      },
    },
    {
      question: {
        en: "How early should we leave Doha to reach Riyadh the same evening?",
        ar: "متى ينبغي أن نغادر الدوحة للوصول إلى الرياض في المساء نفسه؟",
      },
      answer: {
        en: "A morning departure generally does it comfortably. With roughly six hours of driving and the posts out of the way in the first hour, leaving Doha early in the morning usually puts you in Riyadh during the evening with margin in hand. Tell us when you need to be there and we will work the start time back from it rather than you guessing at it.",
        ar: "المغادرة الصباحية تكفي عادةً وبارتياح. فمع نحو ست ساعات قيادة وتجاوز المنفذين في الساعة الأولى، يضعك الانطلاق من الدوحة في أول الصباح في الرياض مساءً مع بقاء هامش. أخبرنا متى تريد أن تكون هناك ونرتّب وقت البدء رجوعًا منه بدل أن تخمّنه أنت.",
      },
    },
    {
      question: {
        en: "Can we be dropped in Al Khobar or Dammam instead of Riyadh?",
        ar: "هل يمكن إنزالنا في الخبر أو الدمام بدل الرياض؟",
      },
      answer: {
        en: "Yes, and it is a much shorter day — the Eastern Province cities sit far closer to Salwa than the capital does, so the Saudi leg is a fraction of the length. It is quoted as its own route rather than as a discount on this one, so say in your enquiry where you are actually going and the price is worked against that.",
        ar: "نعم، وهو يوم أقصر بكثير — فمدن المنطقة الشرقية أقرب إلى سلوى من العاصمة بكثير، فتكون المرحلة السعودية جزءًا يسيرًا من الطول. وتُسعَّر مسارًا مستقلًا لا خصمًا على هذا المسار، فاذكر في استفسارك وجهتك الفعلية ويُحسب السعر عليها.",
      },
    },
    {
      question: {
        en: "What happens if we are refused entry at the Saudi post?",
        ar: "ماذا يحدث إن رُفض دخولنا في المنفذ السعودي؟",
      },
      answer: {
        en: "Admission is entirely the authorities' decision and we have no influence over it — we will not suggest otherwise. If entry is refused or delayed, that is a matter between you and them, and the practical consequence is that the journey cannot continue as planned. We would far rather say this before you book than after, which is why we press people to confirm their position with the authorities rather than assuming a car booking settles anything about entry.",
        ar: "القبول قرار الجهات الرسمية بالكامل ولا تأثير لنا فيه — ولن نوحي بغير ذلك. فإن رُفض الدخول أو تأخر فذلك أمر بينك وبينها، ونتيجته العملية أن الرحلة لا يمكن أن تستمر كما خُطط لها. ونحن نفضّل كثيرًا قول هذا قبل الحجز لا بعده، ولهذا نُلحّ على الناس أن يتحققوا من وضعهم لدى الجهات الرسمية بدل افتراض أن حجز سيارة يحسم شيئًا في أمر الدخول.",
      },
    },
  ],

  related: [
    {
      routeKey: "riyadhToDoha",
      label: { en: "Riyadh to Doha", ar: "من الرياض إلى الدوحة" },
      note: {
        en: "The same road eastbound, priced identically — but the border falls late rather than early.",
        ar: "الطريق نفسه شرقًا، بالسعر ذاته — لكن المعبر يقع متأخرًا لا مبكرًا.",
      },
    },
    {
      routeKey: "saudiToQatar",
      label: { en: "Saudi Arabia to Qatar", ar: "من السعودية إلى قطر" },
      note: {
        en: "The country page: the Salwa crossing in full, and the other Saudi origins we cover.",
        ar: "صفحة الدولة: منفذ سلوى بالتفصيل، وبقية نقاط الانطلاق السعودية التي نغطيها.",
      },
    },
    {
      routeKey: "umrahTransfers",
      label: { en: "Umrah transfers", ar: "نقل العمرة" },
      note: {
        en: "If Riyadh is a staging point on the way to the holy cities, the chain can be quoted as one arrangement.",
        ar: "إن كانت الرياض محطة في الطريق إلى الحرمين، فيمكن تسعير السلسلة ترتيبًا واحدًا.",
      },
    },
    {
      routeKey: "dubaiToRiyadh",
      label: { en: "Dubai to Riyadh", ar: "من دبي إلى الرياض" },
      note: {
        en: "The other Gulf run into the capital — longer, and through the Al Batha gate instead.",
        ar: "الرحلة الخليجية الأخرى إلى العاصمة — أطول، وعبر بوابة البطحاء بدلًا من ذلك.",
      },
    },
    {
      routeKey: "riyadh",
      label: { en: "Riyadh transfers", ar: "خدمات النقل في الرياض" },
      note: {
        en: "Where the drive ends: airport, hotel and intercity journeys in the capital.",
        ar: "حيث تنتهي الرحلة: رحلات المطار والفنادق وبين المدن في العاصمة.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "Border first, road after", ar: "المعبر أولًا ثم الطريق" },
    heading: {
      en: "Plan the drive to Riyadh",
      ar: "خطّط الرحلة إلى الرياض",
    },
    body: {
      en: "Send your Doha district, your Riyadh address, the date, and whether the journey continues from there. We reply with the price for your vehicle and a departure time that works backwards from when you need to arrive — by WhatsApp if that is quicker.",
      ar: "أرسل منطقتك في الدوحة وعنوانك في الرياض والتاريخ، وهل تستمر الرحلة من هناك. ونرد بسعر مركبتك ووقت انطلاق محسوب رجوعًا من موعد وصولك المطلوب — عبر واتساب إن كان ذلك أسرع.",
    },
    button: { en: "Request a quotation", ar: "اطلب عرض سعر" },
  },
};
