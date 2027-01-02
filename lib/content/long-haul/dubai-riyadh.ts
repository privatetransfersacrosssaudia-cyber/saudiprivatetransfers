import type { LongHaulPage } from "@/lib/content/long-haul/types";

/**
 * Dubai to Riyadh — the cross-border run west.
 *
 * Not the eastbound page reversed. The traffic differs: westbound carries UAE
 * residents heading to the capital for business, Saudis coming home, and a
 * steady share of travellers whose real destination is Makkah or Madinah and
 * for whom Riyadh is a waypoint. So this page leads on the onward leg and on
 * arriving in Riyadh in a usable state, neither of which matters going east.
 *
 * The same two rules bind both directions: Al Batha / Ghuwaifat is the only
 * land crossing, and nothing about the post's hours, waiting times or
 * procedures is published here. Entry requirements are the authorities' to
 * state — more so in this direction, where the Saudi side is the entry — and
 * the page says so rather than offering guidance it is not qualified to give.
 *
 * The rate card marks this route ⇄, so both directions read one fare record.
 * No FAQ here appears on the eastbound page; check before adding any.
 */
export const dubaiToRiyadh: LongHaulPage = {
  routeKey: "dubaiToRiyadh",
  reverseRouteKey: "riyadhToDubai",
  imageKey: "dest-riyadh",
  midImageKey: "guide-desert",

  from: { en: "Dubai", ar: "دبي" },
  to: { en: "Riyadh", ar: "الرياض" },
  distanceLabel: { en: "1,000–1,060 km", ar: "1,000–1,060 كم" },
  durationLabel: { en: "10–10.5 hrs + border", ar: "10–10.5 ساعة + المعبر" },

  seo: {
    title: {
      en: "Dubai to Riyadh by Road | Private Car from 3,500 SAR",
      ar: "من دبي إلى الرياض برًّا | سيارة خاصة من 3,500 ريال",
    },
    description: {
      en: "From 3,500 SAR per vehicle: private car from Dubai to Riyadh via the Al Batha crossing, 1,000–1,060 km. Makkah and Madinah legs quoted together.",
      ar: "من 3,500 ريال للمركبة: سيارة خاصة من دبي إلى الرياض عبر منفذ البطحاء، 1,000–1,060 كم. والمراحل التالية إلى مكة والمدينة تُسعَّر معًا.",
    },
  },

  crumbLabel: { en: "Dubai to Riyadh", ar: "دبي إلى الرياض" },

  hero: {
    eyebrow: { en: "Cross-border · Westbound", ar: "عبر الحدود · غربًا" },
    h1: {
      en: "Dubai to Riyadh by private car",
      ar: "من دبي إلى الرياض بسيارة خاصة",
    },
    lead: {
      en: "West out of the Emirates, across the only land crossing the two countries share, and on to the Saudi capital. For a good number of the people making this drive, Riyadh is not the end of the trip — it is the point where the road to the holy cities begins.",
      ar: "غربًا من الإمارات، عبر المنفذ البري الوحيد المشترك بين البلدين، وصولًا إلى العاصمة السعودية. ولعدد غير قليل ممن يقطعون هذا الطريق، ليست الرياض نهاية الرحلة — بل النقطة التي يبدأ عندها الطريق إلى الحرمين.",
    },
  },

  stats: [
    {
      label: { en: "Approximate distance", ar: "المسافة التقريبية" },
      value: { en: "1,000–1,060 km", ar: "1,000–1,060 كم" },
      note: {
        en: "Dubai west past Abu Dhabi to Ghuwaifat, through Al Batha, then north-west across the Kingdom to the capital.",
        ar: "من دبي غربًا مرورًا بأبوظبي إلى الغويفات، ثم عبر البطحاء، فشمالًا غربًا عبر المملكة إلى العاصمة.",
      },
    },
    {
      label: { en: "Driving time", ar: "زمن القيادة" },
      value: { en: "10–10.5 hours", ar: "10–10.5 ساعة" },
      note: {
        en: "Driving only. The crossing is additional and is not something we put a number on.",
        ar: "زمن القيادة وحده. والمعبر إضافي ولا نضع له رقمًا.",
      },
    },
    {
      label: { en: "Fares from", ar: "الأسعار تبدأ من" },
      value: { en: "3,500 SAR", ar: "3,500 ريال" },
      note: {
        en: "A starting price, one way, per vehicle. This route is priced the same in both directions.",
        ar: "سعر يبدأ منه، للاتجاه الواحد وللمركبة. ويُسعَّر هذا المسار بالقيمة نفسها في الاتجاهين.",
      },
    },
    {
      label: { en: "The crossing", ar: "المعبر" },
      value: { en: "Ghuwaifat → Al Batha", ar: "الغويفات ← البطحاء" },
      note: {
        en: "The Emirati post first, then the Saudi one. Entry requirements are set by the authorities, not by us.",
        ar: "المنفذ الإماراتي أولًا ثم السعودي. ومتطلبات الدخول تحددها الجهات الرسمية لا نحن.",
      },
    },
  ],

  fareLead: {
    en: "The rate card prices this route the same westbound as eastbound, so the figures below are the ones you will have seen going the other way. Three categories carry published starting prices; a van is quoted per journey.",
    ar: "تُسعّر بطاقة الأسعار هذا المسار غربًا كما تسعّره شرقًا، فالأرقام أدناه هي نفسها التي رأيتها في الاتجاه الآخر. وثلاث فئات لها أسعار ابتدائية منشورة؛ أما الڤان فيُسعَّر لكل رحلة.",
  },
  rateKey: "riyadhDubai",
  vehicleNotes: {
    sedan: {
      en: "Up to three passengers travelling light. Fine for a business return; less so if you are carrying back what people usually carry back from Dubai.",
      ar: "حتى ثلاثة ركاب بأمتعة خفيفة. مناسبة لعودة عمل؛ وأقل مناسبةً إن كنت تحمل ما يحمله الناس عادةً من دبي.",
    },
    midSuv: {
      en: "Five seats and the extra boot that usually decides it on the way home. The most common booking in this direction.",
      ar: "خمسة مقاعد والصندوق الإضافي الذي يحسم الأمر عادةً في رحلة العودة. وهي الأكثر حجزًا في هذا الاتجاه.",
    },
    fullSuv: {
      en: "Seven seats and the largest published luggage space. Worth it on a journey that continues past Riyadh rather than ending there.",
      ar: "سبعة مقاعد وأكبر مساحة أمتعة منشورة. وتستحق ذلك في رحلة تتجاوز الرياض ولا تنتهي عندها.",
    },
    van: {
      en: "Priced per journey on this route. If you are a group of seven with full cases, ask and we will quote it against what you are actually moving.",
      ar: "يُسعَّر لكل رحلة على هذا المسار. وإن كنتم مجموعة من سبعة بحقائب ممتلئة فاسألنا ونُسعّره وفق ما تنقلونه فعلًا.",
    },
  },
  noFareNote: {
    en: "We publish no fixed fare for this route. Send the two addresses and the date and a price comes back in writing.",
    ar: "لا ننشر سعرًا ثابتًا لهذا المسار. أرسل العنوانين والتاريخ ويصلك السعر مكتوبًا.",
  },

  overview: {
    heading: {
      en: "Who drives west, and why it is often not the last leg",
      ar: "من يسافر غربًا، ولماذا لا تكون هذه آخر مرحلة غالبًا",
    },
    paragraphs: [
      {
        en: "Westbound carries a different mix from eastbound. A large part of it is people who live or work in the Emirates and are going to Riyadh for business, plus Saudis driving home after a stay. But a steady share are travellers for whom Riyadh is a waypoint rather than a destination: they are heading on to Makkah or Madinah, and the Emirates is simply where the trip started.",
        ar: "يحمل الاتجاه غربًا مزيجًا يختلف عن الشرقي. فجزء كبير منه أشخاص يقيمون أو يعملون في الإمارات ويقصدون الرياض لأعمال، إضافة إلى سعوديين عائدين إلى ديارهم بعد إقامة. لكن شريحة ثابتة منهم مسافرون تمثل الرياض لهم محطة لا وجهة: فهم ماضون إلى مكة أو المدينة، والإمارات ليست إلا نقطة بداية الرحلة.",
      },
      {
        en: "That matters because it changes what a good arrangement looks like. If the day ends in Riyadh, the only question is arriving in a usable state. If it continues to the holy cities, the Riyadh leg is one part of a chain, and it is cheaper and far less stressful to plan the chain in one conversation than to arrive and start looking for the next car.",
        ar: "وهذا مهم لأنه يغيّر شكل الترتيب الجيد. فإن انتهى اليوم في الرياض، فالسؤال الوحيد هو الوصول في حالة تسمح بمواصلة النشاط. أما إن استمر إلى الحرمين، فمرحلة الرياض جزء من سلسلة، والتخطيط للسلسلة في محادثة واحدة أرخص وأقل إرهاقًا بكثير من الوصول ثم البحث عن السيارة التالية.",
      },
      {
        en: "The road itself is the eastbound road read backwards: out along the Emirati coast, through the crossing, then north-west across the eastern edge of the Kingdom. The difference that is actually felt is that the Saudi post is the entry on this run rather than the exit, and entry requirements are the ones travellers most often get wrong. We will not advise you on them — but we will say plainly that they are worth confirming before you fix a date.",
        ar: "والطريق نفسه هو الطريق الشرقي مقروءًا بالعكس: خروجًا بمحاذاة الساحل الإماراتي، ثم عبر المنفذ، فشمالًا غربًا على الحافة الشرقية للمملكة. والفارق الذي يُلمس فعلًا أن المنفذ السعودي في هذه الرحلة هو منفذ الدخول لا الخروج، ومتطلبات الدخول هي أكثر ما يخطئ فيه المسافرون. ولن نقدّم لك مشورة بشأنها — لكننا نقول بوضوح إنها جديرة بالتأكد منها قبل تثبيت تاريخ.",
      },
    ],
  },

  flyOrDrive: {
    fly: {
      heading: { en: "Two hours in the air", ar: "ساعتان جوًّا" },
      body: {
        en: "Dubai and Riyadh are among the busiest city pairs in the Gulf and the flight is short. Travelling alone with a cabin bag, fly — we will not pretend the road competes on time.",
        ar: "دبي والرياض من أكثر الثنائيات ازدحامًا في الخليج والرحلة قصيرة. فإن كنت مسافرًا بمفردك بحقيبة يد، فسافر جوًّا — ولن ندّعي أن الطريق ينافس في الزمن.",
      },
    },
    drive: {
      heading: { en: "Why people still drive this one", ar: "لماذا يسلك الناس هذا الطريق برًّا رغم ذلك" },
      body: {
        en: "Westbound in particular, the reasons tend to be about what is in the car rather than who is in it.",
        ar: "في الاتجاه غربًا خاصةً، تتعلق الأسباب بما في السيارة أكثر مما تتعلق بمن فيها.",
      },
      points: [
        {
          en: "People leave the Emirates with more than they arrived with, and none of it is weighed in a car.",
          ar: "يغادر الناس الإمارات بأكثر مما قدموا به، ولا شيء من ذلك يُوزن في سيارة.",
        },
        {
          en: "One fare covers the vehicle whether two travel or seven.",
          ar: "أجرة واحدة تغطي المركبة سواء سافر اثنان أو سبعة.",
        },
        {
          en: "The onward leg to Makkah or Madinah can be quoted in the same conversation.",
          ar: "والمرحلة التالية إلى مكة أو المدينة يمكن تسعيرها في المحادثة نفسها.",
        },
        {
          en: "Door to door at both ends, with no terminal, no check-in and no reclaim.",
          ar: "من الباب إلى الباب في الطرفين، بلا صالة ولا تسجيل ولا استلام حقائب.",
        },
      ],
    },
  },

  stages: {
    heading: { en: "The road west, stage by stage", ar: "الطريق غربًا مرحلة بمرحلة" },
    lead: {
      en: "Approximate positions measured west from central Dubai and rounded. The crossing sits at roughly the halfway mark, and it is the one stage without a predictable clock.",
      ar: "مواقع تقريبية محسوبة غربًا من وسط دبي ومقرّبة. ويقع المعبر قرابة المنتصف، وهو المرحلة الوحيدة بلا زمن متوقع.",
    },
    items: [
      {
        name: { en: "Dubai", ar: "دبي" },
        km: 0,
        detail: {
          en: "Pickup from a hotel, a residence, an office or Dubai International Airport. Leaving early is worth more on this route than on almost any other, because an early start is the only margin the border cannot take away from you.",
          ar: "الانطلاق من فندق أو سكن أو مكتب أو مطار دبي الدولي. والمغادرة مبكرًا أجدى في هذا المسار من أي مسار آخر تقريبًا، لأن البدء المبكر هو الهامش الوحيد الذي لا يستطيع المعبر انتزاعه منك.",
        },
      },
      {
        name: { en: "Abu Dhabi", ar: "أبوظبي" },
        km: 140,
        detail: {
          en: "On the way out rather than a detour, so a pickup here is a shorter day than one in Dubai. The coastal road continues west from the capital towards the border region.",
          ar: "تقع على طريق الخروج لا انعطافًا عنه، فالانطلاق منها يوم أقصر من الانطلاق من دبي. ويواصل الطريق الساحلي غربًا من العاصمة نحو منطقة الحدود.",
        },
      },
      {
        name: { en: "Ghuwaifat", ar: "الغويفات" },
        km: 490,
        detail: {
          en: "The Emirati border post, in the far west of Abu Dhabi emirate. Exit formalities happen here, before the Saudi side.",
          ar: "المنفذ الحدودي الإماراتي، في أقصى غرب إمارة أبوظبي. وتجري إجراءات الخروج هنا قبل الجانب السعودي.",
        },
      },
      {
        name: { en: "Al Batha", ar: "البطحاء" },
        km: 500,
        detail: {
          en: "The Saudi post, and the entry point on this run. It is the only land gate between the two countries. What it costs in time is set by the authorities and by the day, not by us.",
          ar: "المنفذ السعودي، وهو نقطة الدخول في هذه الرحلة. وهو البوابة البرية الوحيدة بين البلدين. وما يكلفه من وقت تحدده الجهات الرسمية وظرف اليوم لا نحن.",
        },
      },
      {
        name: { en: "Haradh", ar: "حرض" },
        km: 750,
        detail: {
          en: "Back on the eastern edge of the Kingdom with the Empty Quarter behind you to the south. The usual meal and prayer stop on the Saudi side.",
          ar: "عودة إلى الحافة الشرقية للمملكة والربع الخالي خلفك جنوبًا. وهي محطة الطعام والصلاة المعتادة في الجانب السعودي.",
        },
      },
      {
        name: { en: "Al Kharj", ar: "الخرج" },
        km: 945,
        detail: {
          en: "The last town before the capital's pull begins. From here the remaining time depends almost entirely on the hour you reach Riyadh's ring roads.",
          ar: "آخر بلدة قبل أن يبدأ نطاق العاصمة. ومن هنا يتوقف الوقت المتبقي كليًا تقريبًا على الساعة التي تبلغ فيها طرق الرياض الدائرية.",
        },
      },
      {
        name: { en: "Riyadh", ar: "الرياض" },
        km: 1030,
        detail: {
          en: "Drop-off at your address, hotel, office or King Khalid International Airport. If you are continuing to Makkah or Madinah, say so in the first message — that leg is quoted separately and is much easier to arrange before you arrive than after.",
          ar: "النزول عند عنوانك أو فندقك أو مكتبك أو مطار الملك خالد الدولي. وإن كنت ستكمل إلى مكة أو المدينة فاذكر ذلك في الرسالة الأولى — فتلك المرحلة تُسعَّر على حدة، وترتيبها قبل الوصول أيسر منه بعده بكثير.",
        },
      },
    ],
  },

  border: {
    heading: { en: "Entering Saudi Arabia by road", ar: "الدخول إلى السعودية برًّا" },
    lead: {
      en: "Al Batha and Ghuwaifat are the only land crossing between the two countries, so every private car on this journey passes through both posts — Emirati exit first, Saudi entry second.",
      ar: "البطحاء والغويفات هما المنفذ البري الوحيد بين البلدين، فكل سيارة خاصة في هذه الرحلة تمر بالمنفذين — الخروج الإماراتي أولًا ثم الدخول السعودي.",
    },
    crossing: {
      saudiSide: { en: "Al Batha", ar: "البطحاء" },
      otherSide: { en: "Ghuwaifat", ar: "الغويفات" },
    },
    paragraphs: [
      {
        en: "Going this way the Saudi post is an entry rather than an exit, and entry is where requirements bite hardest. Visas, permits and whatever documentation applies on your travel date are set by the authorities and vary by nationality and by the purpose of the trip. We do not advise on any of it and we cannot obtain anything on your behalf.",
        ar: "في هذا الاتجاه يكون المنفذ السعودي منفذ دخول لا خروج، والدخول هو موضع أشد المتطلبات. فالتأشيرات والتصاريح وأي مستندات تنطبق في تاريخ سفرك تحددها الجهات الرسمية، وتختلف بالجنسية وبغرض الرحلة. ونحن لا نقدّم مشورة في شيء من ذلك ولا نستطيع استخراج شيء نيابة عنك.",
      },
      {
        en: "What we do is hold the vehicle and the driver for the whole journey, including however long the posts take, and plan the driving either side of them. If your entry is refused or delayed by the authorities, that is a matter between you and them — we will not pretend to influence it, and we would rather say that before you book than after.",
        ar: "وما نفعله هو الاحتفاظ بالمركبة والسائق للرحلة كاملةً، بما في ذلك مهما طال وقت المنفذين، والتخطيط للقيادة على جانبيهما. وإن رُفض دخولك أو تأخر من قِبل الجهات الرسمية فذلك أمر بينك وبينها — ولن ندّعي تأثيرًا فيه، ونفضّل قول ذلك قبل الحجز لا بعده.",
      },
    ],
    note: {
      en: "We publish no opening hours, waiting times or procedures for Al Batha or Ghuwaifat. They change, they differ by vehicle and nationality, and the authorities on both sides are the place to confirm them.",
      ar: "لا ننشر مواعيد عمل ولا أزمنة انتظار ولا إجراءات للبطحاء أو الغويفات. فهي تتغيّر، وتختلف باختلاف المركبة والجنسية، والجهات الرسمية على الجانبين هي مرجع تأكيدها.",
    },
  },

  pickup: {
    heading: { en: "Leaving Dubai — or another emirate", ar: "المغادرة من دبي — أو من إمارة أخرى" },
    paragraphs: [
      {
        en: "We collect from any address in Dubai: a hotel, a residence, an office or Dubai International Airport. Abu Dhabi, Sharjah and Al Ain are all possible starts on this same road, and Abu Dhabi in particular makes for a shorter day because it sits further west already.",
        ar: "نستقبلك من أي عنوان في دبي: فندق أو سكن أو مكتب أو مطار دبي الدولي. وأبوظبي والشارقة والعين كلها نقاط انطلاق ممكنة على الطريق نفسه، وأبوظبي خاصةً تجعل اليوم أقصر لأنها أبعد غربًا أصلًا.",
      },
      {
        en: "Give us the district as well as the city. On a journey of this length the first hour is the one most often underestimated, and leaving Dubai at the wrong time of day can cost more than any stretch of open road later.",
        ar: "وأعطنا المنطقة إلى جانب المدينة. ففي رحلة بهذا الطول تكون الساعة الأولى أكثر ما يُستهان به، ومغادرة دبي في الوقت الخاطئ من اليوم قد تكلّف أكثر من أي امتداد مفتوح لاحقًا.",
      },
    ],
  },

  dropoff: {
    heading: { en: "Arriving in Riyadh — or going on", ar: "الوصول إلى الرياض — أو المواصلة" },
    paragraphs: [
      {
        en: "Door to door to a home, a hotel, an office or King Khalid International Airport. Riyadh is a wide city and the final stretch varies a great deal between Olaya, the diplomatic quarter and the far north, so we price against the address rather than the district.",
        ar: "من الباب إلى الباب: منزل أو فندق أو مكتب أو مطار الملك خالد الدولي. والرياض مدينة واسعة، ويتفاوت المشوار الأخير كثيرًا بين العليا والحي الدبلوماسي وأقصى الشمال، ولهذا نُسعّر على العنوان لا على الحي.",
      },
      {
        en: "If Riyadh is a waypoint rather than the destination, say so at the start. Onward journeys to Makkah and Madinah are separate legs with their own prices, and arranging them in the same conversation means you are not negotiating a second car at the end of a day that already had a border in it. Entry to Makkah is restricted to Muslims, and we will not carry a passenger who is not legally permitted to enter on the travel date. We arrange road transport only — we are not an official Hajj or Umrah operator and do not issue permits or visas.",
        ar: "وإن كانت الرياض محطة لا وجهة فاذكر ذلك من البداية. فالرحلات التالية إلى مكة والمدينة مراحل منفصلة لها أسعارها، وترتيبها في المحادثة نفسها يعني ألا تتفاوض على سيارة ثانية في ختام يوم فيه معبر أصلًا. ودخول مكة مقصور على المسلمين، ولا ننقل راكبًا لا يحق له نظامًا الدخول في تاريخ الرحلة. ونحن نرتّب النقل البري فقط — لسنا مشغّلاً رسميًا للحج أو العمرة ولا نُصدر تصاريح أو تأشيرات.",
      },
    ],
  },

  practical: {
    items: [
      {
        heading: {
          en: "Breaking the journey overnight",
          ar: "تقسيم الرحلة بمبيت",
        },
        paragraphs: [
          {
            en: "Ten hours of driving before the crossing is a long day, and a good number of travellers would rather split it with a night's stop on the way — particularly with children or elderly parents in the car. We arrange that. It is a different journey from the one priced above, so it carries a different quotation: say in your first message that you would like to break it and roughly where, and the legs are planned around that. You book the hotel yourself; we arrange the car and the driving, which keeps the choice and the receipt with you. No overnight figure is published here, because it depends on where you stop — it comes back to you in writing before you agree to anything.",
            ar: "عشر ساعات قيادة قبل المعبر يومٌ طويل، ويفضّل عدد غير قليل من المسافرين تقسيمها بمبيت في الطريق — ولا سيما مع أطفال أو والدين مسنّين. ونحن نرتّب ذلك. وهي رحلة غير المسعَّرة أعلاه، فلها عرض سعر مختلف: اذكر في رسالتك الأولى أنك تودّ تقسيمها وأين تقريبًا، وتُرتَّب المرحلتان حول ذلك. وتحجز الفندق بنفسك؛ ونحن نرتّب السيارة والقيادة، فيبقى الاختيار والإيصال لك. ولا يُنشر هنا رقمٌ للمبيت لأنه يتوقف على موضع توقفك — بل يصلك مكتوبًا قبل أن توافق على شيء.",
          },
        ],
      },
      {
        heading: { en: "Entry is the authorities' decision", ar: "الدخول قرار الجهات الرسمية" },
        paragraphs: [
          {
            en: "Everything about visas, permits and admissibility on the day belongs to the Saudi authorities. We do not advise on requirements, cannot obtain documents, and have no influence over a decision made at the post. Confirm your position before you fix a travel date around a vehicle.",
            ar: "كل ما يتعلق بالتأشيرات والتصاريح وأهلية الدخول في يوم السفر يعود إلى الجهات السعودية. ونحن لا نقدّم مشورة في المتطلبات، ولا نستطيع استخراج وثائق، ولا تأثير لنا في قرار يُتخذ في المنفذ. فتحقق من وضعك قبل تثبيت تاريخ سفر حول مركبة.",
          },
        ],
      },
      {
        heading: { en: "What you are bringing back", ar: "ما تحمله في العودة" },
        paragraphs: [
          {
            en: "There is no airline allowance to work around, and the practical limit is what the vehicle safely carries — so tell us roughly what is travelling with you and we will put you in a category that takes it. What may be brought across a border, and in what quantity, is a customs matter and theirs to rule on, not ours to summarise.",
            ar: "لا حد طيران تضطر للالتفاف حوله، والحد العملي هو ما تحمله المركبة بأمان — فأخبرنا تقريبًا بما يسافر معك ونضعك في فئة تستوعبه. أما ما يجوز إدخاله عبر الحدود وبأي كمية فمسألة جمركية من شأنها البتّ فيها لا من شأننا تلخيصها.",
          },
        ],
      },
      {
        heading: { en: "Continuing to the holy cities", ar: "المواصلة إلى الحرمين" },
        paragraphs: [
          {
            en: "Riyadh to Makkah and Riyadh to Madinah are long journeys in their own right, not short add-ons, and each is quoted separately. Mention the full trip in your first message and we will price the chain together so the schedule actually joins up.",
            ar: "الرياض إلى مكة والرياض إلى المدينة رحلتان طويلتان بحد ذاتهما لا إضافتين قصيرتين، وكل منهما تُسعَّر على حدة. اذكر الرحلة كاملةً في رسالتك الأولى ونُسعّر السلسلة معًا ليتصل الجدول فعلًا.",
          },
        ],
      },
      {
        heading: { en: "The outbound leg", ar: "رحلة الذهاب" },
        paragraphs: [
          {
            en: "Riyadh to Dubai is the same road and the same crossing eastbound, at the same starting prices, and it has its own page. Ask for both directions together if you need a return.",
            ar: "الرياض إلى دبي هي الطريق نفسه والمعبر نفسه شرقًا، بالأسعار الابتدائية ذاتها، ولها صفحتها. واطلب الاتجاهين معًا إن احتجت ذهابًا وإيابًا.",
          },
        ],
      },
    ],
  },

  faqHeading: {
    en: "Dubai to Riyadh by road: common questions",
    ar: "من دبي إلى الرياض برًّا: أسئلة شائعة",
  },

  faqs: [
    {
      question: {
        en: "Is Dubai to Riyadh the same price as the outbound journey?",
        ar: "هل سعر دبي إلى الرياض مثل سعر رحلة الذهاب؟",
      },
      answer: {
        en: "Yes. Our rate card prices this route identically in both directions: starting prices of 3,500 SAR for a sedan, 3,800 SAR for a mid-size SUV and 4,500 SAR for a full-size SUV, per vehicle and one way, with a van quoted per journey. Not every route works that way — Riyadh to Dammam and Dammam to Riyadh genuinely differ — but this one does. These are starting prices and can be discussed.",
        ar: "نعم. تُسعّر بطاقة أسعارنا هذا المسار بالقيمة ذاتها في الاتجاهين: أسعار تبدأ من 3,500 ريال لسيدان، و3,800 ريال لدفع رباعي متوسط، و4,500 ريال لدفع رباعي كبير، للمركبة وللاتجاه الواحد، والڤان يُسعَّر لكل رحلة. وليست كل المسارات كذلك — فالرياض إلى الدمام والدمام إلى الرياض يختلفان فعلًا — لكن هذا المسار كذلك. وهذه أسعار تبدأ منها وقابلة للنقاش.",
      },
    },
    {
      question: {
        en: "Can you collect us from our hotel in Dubai or from the airport?",
        ar: "هل يمكنكم استقبالنا من فندقنا في دبي أو من المطار؟",
      },
      answer: {
        en: "Both. We collect from any address in Dubai — hotel, residence or office — and from Dubai International Airport. If you are starting straight off an inbound flight, give the flight number rather than a clock time so the driver works from the aircraft rather than from an assumption. Give the district as well as the city, because the first hour out of Dubai varies more than people expect.",
        ar: "كلاهما. نستقبلك من أي عنوان في دبي — فندق أو سكن أو مكتب — ومن مطار دبي الدولي. وإن كنت تبدأ مباشرة بعد رحلة قادمة فزوّدنا برقم الرحلة بدل التوقيت الثابت ليعمل السائق على أساس وصول الطائرة لا على افتراض. وأعطنا المنطقة إلى جانب المدينة، فالساعة الأولى للخروج من دبي تتفاوت أكثر مما يتوقع الناس.",
      },
    },
    {
      question: {
        en: "Can you continue from Riyadh to Makkah or Madinah for Umrah?",
        ar: "هل تكملون من الرياض إلى مكة أو المدينة لأداء العمرة؟",
      },
      answer: {
        en: "Yes, as separate legs with their own prices — these are long journeys in their own right, not short add-ons. Mention the whole trip in your first message and we will quote the chain together, which is far easier than arranging a second car at the end of a day that already included a border. Entry to Makkah is restricted to Muslims and we will not carry a passenger not legally permitted to enter on the travel date. We arrange road transport only and are not an official Hajj or Umrah operator; we do not issue permits or visas.",
        ar: "نعم، كمراحل منفصلة لها أسعارها — فهي رحلات طويلة بحد ذاتها لا إضافات قصيرة. اذكر الرحلة كاملةً في رسالتك الأولى ونُسعّر السلسلة معًا، وهو أيسر بكثير من ترتيب سيارة ثانية في ختام يوم تضمّن معبرًا أصلًا. ودخول مكة مقصور على المسلمين، ولا ننقل راكبًا لا يحق له نظامًا الدخول في تاريخ الرحلة. ونحن نرتّب النقل البري فقط ولسنا مشغّلاً رسميًا للحج أو العمرة؛ ولا نُصدر تصاريح أو تأشيرات.",
      },
    },
    {
      question: {
        en: "What time should we leave Dubai to reach Riyadh the same day?",
        ar: "متى ينبغي أن نغادر دبي للوصول إلى الرياض في اليوم نفسه؟",
      },
      answer: {
        en: "Early, and earlier than most people first suggest. With ten hours or so of driving plus a crossing of unknown length, a start soon after dawn puts the border in the middle of the day and keeps the whole afternoon as margin. A late-morning start leaves a delay nowhere to go. We will tell you what we think your plan needs rather than simply agreeing to the time you name, and we will say if we think it does not work.",
        ar: "مبكرًا، وأبكر مما يقترحه معظم الناس أول الأمر. فمع نحو عشر ساعات قيادة ومعبر مجهول المدة، يضع الانطلاق بُعيد الفجر المعبرَ في منتصف النهار ويُبقي بعد الظهر كله هامشًا. أما الانطلاق في أواخر الصباح فلا يترك للتأخير مجالًا. وسنخبرك بما نراه لازمًا لخطتك بدل مجرد الموافقة على الوقت الذي تذكره، وسنقول رأينا إن رأيناها غير عملية.",
      },
    },
    {
      question: {
        en: "Can we bring shopping and extra luggage back with us?",
        ar: "هل يمكننا إحضار مشتريات وأمتعة إضافية معنا؟",
      },
      answer: {
        en: "From our side the only limit is what the vehicle safely carries — there is no allowance and nothing is weighed, which is one of the main reasons people drive this route rather than fly it. Tell us roughly what is travelling with you so the right category is sent. What may be taken across the border, and in what quantity, is a customs question for the authorities rather than something we are in a position to summarise.",
        ar: "من جانبنا الحد الوحيد هو ما تحمله المركبة بأمان — فلا حد مسموح ولا وزن، وهذا أحد أهم أسباب اختيار الناس لهذا الطريق برًّا بدل الطيران. فأخبرنا تقريبًا بما يسافر معك لتُرسَل الفئة المناسبة. أما ما يجوز نقله عبر الحدود وبأي كمية فسؤال جمركي يُوجَّه إلى الجهات الرسمية لا أمر نملك تلخيصه.",
      },
    },
    {
      question: {
        en: "Do you pick up in Abu Dhabi, Sharjah or Al Ain?",
        ar: "هل تستقبلون من أبوظبي أو الشارقة أو العين؟",
      },
      answer: {
        en: "Yes, all three. Abu Dhabi makes the shortest day of the four because it already sits west of Dubai on this road; Sharjah is slightly longer than Dubai; Al Ain joins the route further south. Name the emirate and the district in your enquiry and the quotation is worked from that address rather than from a city name.",
        ar: "نعم، الثلاث جميعًا. وأبوظبي تجعل اليوم الأقصر بينها لأنها تقع غرب دبي على هذا الطريق أصلًا؛ والشارقة أطول قليلًا من دبي؛ والعين تلتحق بالمسار أبعد جنوبًا. اذكر الإمارة والمنطقة في استفسارك ويُحسب عرض السعر من ذلك العنوان لا من اسم مدينة.",
      },
    },
    {
      question: {
        en: "What happens if the border is slow?",
        ar: "ماذا يحدث إذا تأخر المعبر؟",
      },
      answer: {
        en: "The vehicle and the driver are yours for the journey, so a slow post does not mean a new fare or a car leaving without you — you are not paying by the hour. What it does mean is that anything scheduled tightly at the Riyadh end may not hold, which is why we push for an early departure and tell you plainly when a connection sounds too tight to plan around. We do not estimate the crossing, and we would rather build margin than quote one.",
        ar: "المركبة والسائق لك طوال الرحلة، فتأخر المنفذ لا يعني أجرة جديدة ولا سيارة تنطلق دونك — فأنت لا تدفع بالساعة. لكنه يعني أن أي موعد ضيق في طرف الرياض قد لا يصمد، ولهذا نُلحّ على انطلاق مبكر ونخبرك بصراحة حين يبدو الربط أضيق من أن يُخطَّط حوله. ونحن لا نقدّر زمن المعبر، ونفضّل بناء هامش على تقدير رقم.",
      },
    },
  ],

  related: [
    {
      routeKey: "flightCancellation",
      label: { en: "Flight cancelled?", ar: "أُلغيت رحلتك؟" },
      note: {
        en: "Every journey we run, laid out by driving hours, and which ones are worth the road.",
        ar: "كل رحلة نسيّرها مرتّبةً بساعات القيادة، وأيّها يستحق الطريق.",
      },
    },
    {
      routeKey: "dubaiToDammam",
      label: { en: "Dubai to Dammam", ar: "دبي إلى الدمام" },
      note: {
        en: "The shorter way into the Kingdom, two hours less driving before the same crossing.",
        ar: "الطريق الأقصر إلى المملكة، بساعتي قيادة أقل قبل المعبر نفسه.",
      },
    },
    {
      routeKey: "riyadhToDubai",
      label: { en: "Riyadh to Dubai", ar: "من الرياض إلى دبي" },
      note: {
        en: "The same road and crossing eastbound, priced identically, with its own page.",
        ar: "الطريق نفسه والمعبر نفسه شرقًا، بالسعر ذاته، وله صفحته.",
      },
    },
    {
      routeKey: "saudiToUae",
      label: { en: "Saudi Arabia to the UAE", ar: "من السعودية إلى الإمارات" },
      note: {
        en: "The country page: the Al Batha crossing in full, and every Saudi origin we cover.",
        ar: "صفحة الدولة: منفذ البطحاء بالتفصيل، وكل نقاط الانطلاق السعودية التي نغطيها.",
      },
    },
    {
      routeKey: "umrahTransfers",
      label: { en: "Umrah transfers", ar: "نقل العمرة" },
      note: {
        en: "If Riyadh is a waypoint on the way to the holy cities, the whole chain can be quoted as one arrangement.",
        ar: "إن كانت الرياض محطة في الطريق إلى الحرمين، فيمكن تسعير السلسلة كاملةً ترتيبًا واحدًا.",
      },
    },
    {
      routeKey: "crossBorderTransfers",
      label: { en: "All cross-border transfers", ar: "كل الرحلات عبر الحدود" },
      note: {
        en: "Bahrain, Qatar, Kuwait, Oman and Jordan, and how a crossing changes the planning.",
        ar: "البحرين وقطر والكويت وعُمان والأردن، وكيف يغيّر المعبر طريقة التخطيط.",
      },
    },
    {
      routeKey: "riyadhAirport",
      label: { en: "Riyadh airport transfers", ar: "النقل من مطار الرياض" },
      note: {
        en: "King Khalid International at the far end, if the drive finishes with a flight.",
        ar: "مطار الملك خالد الدولي في الطرف الآخر، إن انتهت الرحلة برحلة جوية.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "Dubai, the border, Riyadh", ar: "دبي، المعبر، الرياض" },
    heading: {
      en: "Plan the road back to Riyadh",
      ar: "خطّط طريق العودة إلى الرياض",
    },
    body: {
      en: "Send your Dubai address, where you need to be in Riyadh, and whether the journey continues from there. We reply with the price for your vehicle and a departure time that leaves the crossing room to be slow — by WhatsApp if that is quicker.",
      ar: "أرسل عنوانك في دبي، وأين تريد أن تكون في الرياض، وهل تستمر الرحلة من هناك. ونرد بسعر مركبتك ووقت انطلاق يترك للمعبر متسعًا إن تأخر — عبر واتساب إن كان ذلك أسرع.",
    },
    button: { en: "Request a quotation", ar: "اطلب عرض سعر" },
  },
};
