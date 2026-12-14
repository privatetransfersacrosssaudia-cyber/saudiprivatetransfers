import type { LongHaulPage } from "@/lib/content/long-haul/types";

/**
 * Riyadh to Doha — south-east across the Kingdom and into the peninsula.
 *
 * Three things govern this page.
 *
 * 1. **Salwa / Abu Samra is Qatar's only land border.** The peninsula has no
 *    other road approach, so the journey is two drives stacked around one
 *    gate, and the page is built that way rather than as a single run.
 * 2. **The crossing was closed between 2017 and January 2021.** It has
 *    operated since, and people still ask whether it is open. The page
 *    answers that plainly — it is the single most searched question on this
 *    route — without implying we can speak for its current state on any
 *    given day.
 * 3. **The sedan has no published price here.** The rate card reads "Ask us"
 *    for sedan and van on this route, so the lowest published figure is the
 *    mid-size SUV at 1,500. The page must not imply the sedan is unavailable
 *    — it is available, it is quoted per journey — and must not invent a
 *    number for it.
 *
 * The rate card marks this route ⇄, so both directions read one record.
 */
export const riyadhToDoha: LongHaulPage = {
  routeKey: "riyadhToDoha",
  reverseRouteKey: "dohaToRiyadh",
  imageKey: "guide-desert",
  midImageKey: "dest-riyadh",

  from: { en: "Riyadh", ar: "الرياض" },
  to: { en: "Doha", ar: "الدوحة" },
  distanceLabel: { en: "570–600 km", ar: "570–600 كم" },
  durationLabel: { en: "5.5–6.5 hrs + border", ar: "5.5–6.5 ساعة + المعبر" },

  seo: {
    title: {
      en: "Riyadh to Doha by Road | Private Car via Salwa Crossing",
      ar: "من الرياض إلى الدوحة برًّا | سيارة خاصة عبر منفذ سلوى",
    },
    description: {
      en: "Private car with driver from Riyadh to Doha through the Salwa–Abu Samra crossing — 570–600 km and 5.5–6.5 hours of driving plus the border. Mid-size SUV from 1,500 SAR per vehicle. Book on WhatsApp.",
      ar: "سيارة خاصة بسائق من الرياض إلى الدوحة عبر منفذ سلوى–أبو سمرة — 570–600 كم و5.5–6.5 ساعة قيادة إضافة إلى المعبر. دفع رباعي متوسط من 1,500 ريال للمركبة. احجز عبر واتساب.",
    },
  },

  crumbLabel: { en: "Riyadh to Doha", ar: "الرياض إلى الدوحة" },

  hero: {
    eyebrow: { en: "Cross-border · South-east", ar: "عبر الحدود · جنوبًا شرقًا" },
    h1: {
      en: "Riyadh to Doha by private car",
      ar: "من الرياض إلى الدوحة بسيارة خاصة",
    },
    lead: {
      en: "The shortest of the Gulf crossings we run, and the one most shaped by a single gate. Qatar is a peninsula with one land border, so this journey is really two drives with Salwa in between — and the middle part is the one nobody can schedule.",
      ar: "أقصر العبور الخليجي الذي نشغّله، وأكثره تأثرًا ببوابة واحدة. فقطر شبه جزيرة بحدود برية واحدة، ولذا فهذه الرحلة في حقيقتها رحلتان بينهما سلوى — والجزء الأوسط هو ما لا يستطيع أحد جدولته.",
    },
  },

  stats: [
    {
      label: { en: "Approximate distance", ar: "المسافة التقريبية" },
      value: { en: "570–600 km", ar: "570–600 كم" },
      note: {
        en: "Roughly 460–500 km from Riyadh to Salwa, then about 100 km north-east from Abu Samra up to Doha.",
        ar: "نحو 460–500 كم من الرياض إلى سلوى، ثم نحو 100 كم شمالًا شرقًا من أبو سمرة إلى الدوحة.",
      },
    },
    {
      label: { en: "Driving time", ar: "زمن القيادة" },
      value: { en: "5.5–6.5 hours", ar: "5.5–6.5 ساعة" },
      note: {
        en: "Driving only, both legs added together. The border sits between them and is not included — we do not estimate it.",
        ar: "زمن القيادة وحده، بجمع المرحلتين. ويقع المعبر بينهما ولا يُحتسب — ولا نقدّر زمنه.",
      },
    },
    {
      label: { en: "Fares from", ar: "الأسعار تبدأ من" },
      value: { en: "1,500 SAR", ar: "1,500 ريال" },
      note: {
        en: "Mid-size SUV, one way, per vehicle. The sedan and the van are available on this route but are quoted per journey rather than from a list.",
        ar: "دفع رباعي متوسط، للاتجاه الواحد وللمركبة. والسيدان والڤان متاحان على هذا المسار لكن يُسعَّران لكل رحلة لا من قائمة.",
      },
    },
    {
      label: { en: "The crossing", ar: "المعبر" },
      value: { en: "Salwa", ar: "سلوى" },
      note: {
        en: "Abu Samra on the Qatari side. It is Qatar's only land border, and it has been operating since January 2021.",
        ar: "وأبو سمرة على الجانب القطري. وهو حدود قطر البرية الوحيدة، وهو عامل منذ يناير 2021.",
      },
    },
  ],

  fareLead: {
    en: "Two categories carry published starting prices on this route; the sedan and the van are available but quoted per journey. That is worth saying plainly rather than leaving a blank — a sedan is not off the table here, it simply is not priced from a list.",
    ar: "فئتان لهما أسعار ابتدائية منشورة على هذا المسار؛ أما السيدان والڤان فمتاحان لكن يُسعَّران لكل رحلة. ويستحق هذا قولًا صريحًا بدل ترك فراغ — فالسيدان ليست مستبعدة هنا، وإنما غير مسعَّرة من قائمة.",
  },
  rateKey: "riyadhDoha",
  vehicleNotes: {
    sedan: {
      en: "Available, and quoted per journey rather than from the list. For one or two people with light bags it is usually the right answer on a drive this length — ask and we will price it.",
      ar: "متاحة، وتُسعَّر لكل رحلة لا من القائمة. ولشخص أو اثنين بأمتعة خفيفة تكون عادةً الخيار الصحيح في رحلة بهذا الطول — اسألنا ونُسعّرها.",
    },
    midSuv: {
      en: "Five seats and the cheapest published figure on this route. The usual booking, and comfortable for six hours of driving plus whatever the gate takes.",
      ar: "خمسة مقاعد وأقل رقم منشور على هذا المسار. وهي الحجز المعتاد، ومريحة لست ساعات قيادة مع ما يستغرقه المعبر.",
    },
    fullSuv: {
      en: "Seven seats and the most luggage room. A thousand riyals above the mid-size, so it is worth taking only if you need the seats or the space rather than by default.",
      ar: "سبعة مقاعد وأكبر مساحة أمتعة. وتزيد ألف ريال على المتوسط، فلا تستحق إلا إن كنت تحتاج المقاعد أو المساحة لا بصفة افتراضية.",
    },
    van: {
      en: "Available on request and priced per journey. Ask if you are a group of seven with full cases and we will quote against what you are actually moving.",
      ar: "متاح عند الطلب ويُسعَّر لكل رحلة. اسألنا إن كنتم مجموعة من سبعة بحقائب ممتلئة ونُسعّر وفق ما تنقلونه فعلًا.",
    },
  },
  noFareNote: {
    en: "We publish no fixed fare for this route. Send the two addresses and the date and a price comes back in writing.",
    ar: "لا ننشر سعرًا ثابتًا لهذا المسار. أرسل العنوانين والتاريخ ويصلك السعر مكتوبًا.",
  },

  overview: {
    heading: {
      en: "Two drives and one gate",
      ar: "رحلتان وبوابة واحدة",
    },
    paragraphs: [
      {
        en: "Qatar is a peninsula, and it shares a land border with exactly one country. Everything about driving there follows from that. There is no choice of route and no quicker crossing to pick: you go to Salwa on the Saudi side, through to Abu Samra on the Qatari side, and then north-east up to Doha. The long leg is the Saudi one, at roughly 460 to 500 kilometres; the Qatari leg is short, around a hundred.",
        ar: "قطر شبه جزيرة، ولها حدود برية مع دولة واحدة لا غير. وكل ما يتعلق بالسفر إليها برًّا ينبني على ذلك. فلا خيار في المسار ولا معبر أسرع يُنتقى: تقصد سلوى في الجانب السعودي، ثم تعبر إلى أبو سمرة في الجانب القطري، ثم شمالًا شرقًا إلى الدوحة. والمرحلة الطويلة هي السعودية، نحو 460 إلى 500 كيلومتر؛ أما القطرية فقصيرة، نحو مئة.",
      },
      {
        en: "At five and a half to six and a half hours of driving, this is the shortest of the Gulf crossings we run — noticeably shorter than Riyadh to Dubai. It is short enough that people routinely do it as a same-day journey, and short enough that the border is a larger share of the day than it is on longer routes. On a ten-hour drive an hour at a gate is a rounding error. On this one it is not.",
        ar: "وبزمن قيادة من خمس ساعات ونصف إلى ست ونصف، يكون هذا أقصر العبور الخليجي الذي نشغّله — أقصر بوضوح من الرياض إلى دبي. وهو قصير بما يكفي ليقطعه الناس عادةً في يوم واحد، وقصير بما يجعل المعبر حصة أكبر من اليوم مما هو عليه في المسارات الأطول. ففي رحلة من عشر ساعات تكون ساعة عند بوابة خطأً مهملًا. أما هنا فلا.",
      },
      {
        en: "The honest framing is that we are good at the parts with a steering wheel in them and have no say over the part in the middle. We hold the car and the driver for the whole journey, including the wait, and we plan the driving on both sides. What happens inside the two posts belongs to the authorities, and we would rather build margin into your departure time than sell you a door-to-door figure that quietly contains a guess.",
        ar: "والتأطير الصادق أننا نُحسن الأجزاء التي فيها مقود، ولا رأي لنا في الجزء الأوسط. فنحن نحتفظ بالسيارة والسائق للرحلة كاملةً بما في ذلك الانتظار، ونخطّط للقيادة على الجانبين. أما ما يجري داخل المنفذين فيعود إلى الجهات الرسمية، ونفضّل بناء هامش في وقت انطلاقك على أن نبيعك رقمًا من الباب إلى الباب يحوي تخمينًا بصمت.",
      },
    ],
  },

  flyOrDrive: {
    fly: {
      heading: { en: "The flight is about an hour", ar: "الرحلة الجوية نحو ساعة" },
      body: {
        en: "Riyadh to Doha is a short hop and there are plenty of them. For one person with a cabin bag the plane wins easily, and we have no reason to say otherwise — we do not sell flights.",
        ar: "الرياض إلى الدوحة قفزة قصيرة ورحلاتها كثيرة. ولشخص واحد بحقيبة يد تتفوق الطائرة بسهولة، ولا سبب يدعونا لقول غير ذلك — فنحن لا نبيع تذاكر طيران.",
      },
    },
    drive: {
      heading: { en: "Where the car still wins", ar: "أين تتفوق السيارة مع ذلك" },
      body: {
        en: "On a route this short the drive competes better than people expect, because the airport overhead at both ends eats much of the hour the aircraft saves.",
        ar: "في مسار بهذا القصر ينافس الطريق البري أكثر مما يتوقع الناس، لأن زمن إجراءات المطارين في الطرفين يلتهم كثيرًا من الساعة التي توفّرها الطائرة.",
      },
      points: [
        {
          en: "A family of five pays one fare rather than five tickets, with nothing weighed.",
          ar: "عائلة من خمسة تدفع أجرة واحدة لا خمس تذاكر، ودون وزن أي شيء.",
        },
        {
          en: "Door to door at both ends — no check-in, no gate, no baggage reclaim in Doha.",
          ar: "من الباب إلى الباب في الطرفين — لا تسجيل وصول ولا بوابة ولا استلام حقائب في الدوحة.",
        },
        {
          en: "Equipment, samples and trade goods travel in the car with you.",
          ar: "المعدات والعينات والبضائع التجارية تسافر معك في السيارة.",
        },
        {
          en: "You can stop at Hofuf or Salwa on the way without rebooking anything.",
          ar: "يمكنك التوقف في الهفوف أو سلوى في الطريق دون إعادة حجز أي شيء.",
        },
      ],
    },
  },

  stages: {
    heading: { en: "The route, stage by stage", ar: "المسار مرحلة بمرحلة" },
    lead: {
      en: "Approximate positions measured south-east from central Riyadh and rounded. The two posts sit back to back at roughly the 470 km mark, and that is where the clock stops being predictable.",
      ar: "مواقع تقريبية محسوبة جنوبًا شرقًا من وسط الرياض ومقرّبة. ويقع المنفذان متقابلين عند نحو الكيلومتر 470، وعندها يكف الزمن عن كونه متوقعًا.",
    },
    items: [
      {
        name: { en: "Riyadh", ar: "الرياض" },
        km: 0,
        detail: {
          en: "Pickup from your address, hotel or King Khalid International Airport. On a same-day crossing the departure time is the whole plan, so it is agreed rather than left open.",
          ar: "الانطلاق من عنوانك أو فندقك أو مطار الملك خالد الدولي. وفي عبور يتم في اليوم نفسه يكون وقت الانطلاق هو الخطة كلها، فيُتفق عليه ولا يُترك مفتوحًا.",
        },
      },
      {
        name: { en: "Al Kharj", ar: "الخرج" },
        km: 85,
        detail: {
          en: "The first town south-east of the capital, and the point the road settles into its direction towards the Eastern Province.",
          ar: "أول بلدة جنوب شرق العاصمة، والنقطة التي يستقر عندها الطريق على اتجاهه نحو المنطقة الشرقية.",
        },
      },
      {
        name: { en: "Hofuf", ar: "الهفوف" },
        km: 330,
        detail: {
          en: "Al Ahsa's main city and the natural meal and prayer stop before the run to the border. If you want a proper break on this journey, this is where it belongs.",
          ar: "مدينة الأحساء الرئيسية ومحطة الطعام والصلاة الطبيعية قبل الاندفاع إلى الحدود. وإن أردت استراحة حقيقية في هذه الرحلة فهنا موضعها.",
        },
      },
      {
        name: { en: "Salwa", ar: "سلوى" },
        km: 470,
        detail: {
          en: "The Saudi border post, on the coast at the base of the peninsula. Qatar's only land gate, so there is no alternative to route you through.",
          ar: "المنفذ الحدودي السعودي، على الساحل عند قاعدة شبه الجزيرة. وهو بوابة قطر البرية الوحيدة، فلا بديل نوجهك عبره.",
        },
      },
      {
        name: { en: "Abu Samra", ar: "أبو سمرة" },
        km: 480,
        detail: {
          en: "The Qatari post facing Salwa, in the far south-west of the peninsula. From here the road runs north-east and the driving becomes straightforward again.",
          ar: "المنفذ القطري المقابل لسلوى، في أقصى جنوب غرب شبه الجزيرة. ومنه يمتد الطريق شمالًا شرقًا وتعود القيادة إلى اليسر.",
        },
      },
      {
        name: { en: "Doha", ar: "الدوحة" },
        km: 585,
        detail: {
          en: "Arrival at your hotel, residence or office — the Corniche, West Bay, Lusail or anywhere else you name. The Qatari leg is short, so what is left of the day after the border is mostly yours.",
          ar: "الوصول إلى فندقك أو سكنك أو مكتبك — الكورنيش أو الخليج الغربي أو لوسيل أو أي موضع تذكره. والمرحلة القطرية قصيرة، فما يتبقى من اليوم بعد المعبر لك في معظمه.",
        },
      },
    ],
  },

  border: {
    heading: { en: "Salwa, and what we will not put a number on", ar: "سلوى، وما لا نضع له رقمًا" },
    lead: {
      en: "Qatar shares a land border with Saudi Arabia and with no one else. Salwa on the Saudi side and Abu Samra on the Qatari side are the whole of it, so every private car driving to Doha passes through both.",
      ar: "تشترك قطر في حدود برية مع السعودية وحدها دون غيرها. وسلوى في الجانب السعودي وأبو سمرة في الجانب القطري هما الحدود كلها، فكل سيارة خاصة تقصد الدوحة برًّا تمر بهما.",
    },
    crossing: {
      saudiSide: { en: "Salwa", ar: "سلوى" },
      otherSide: { en: "Abu Samra", ar: "أبو سمرة" },
    },
    paragraphs: [
      {
        en: "The crossing was closed between 2017 and January 2021 and has been operating since. It is the question we are asked most often about this route, and the honest answer has two halves: yes, the land border reopened, and no, we are not the right source for its state on your particular travel date. Conditions at a border post are the authorities' to publish and ours to plan around.",
        ar: "أُغلق المعبر بين 2017 ويناير 2021، وهو عامل منذئذ. وهذا أكثر ما يُسأل عنه في هذا المسار، والجواب الصادق شقّان: نعم، أُعيد فتح الحدود البرية؛ ولا، لسنا المرجع الصحيح لحالتها في تاريخ سفرك بعينه. فأحوال المنفذ الحدودي من شأن الجهات الرسمية نشرها ومن شأننا التخطيط حولها.",
      },
      {
        en: "Visas, permits and entry permission are yours to arrange and the authorities' to decide, on both sides. We are a road transport operator, not an immigration adviser: we will not tell you what you need to carry or what will be accepted, because it differs by nationality and changes. Confirm your position with the Saudi and Qatari authorities, or your embassy, before you fix a date around a car.",
        ar: "والتأشيرات والتصاريح وإذن الدخول من شأنك ترتيبها ومن شأن الجهات الرسمية إقرارها، على الجانبين. ونحن مشغّل نقل بري لا مستشار هجرة: لن نخبرك بما يلزمك حمله ولا بما سيُقبل، لأن ذلك يختلف بالجنسية ويتغير. فتحقق من وضعك لدى الجهات السعودية والقطرية أو سفارتك قبل تثبيت تاريخ حول سيارة.",
      },
    ],
    note: {
      en: "We publish no opening hours, lanes, waiting times or procedures for Salwa or Abu Samra. They change, they differ by vehicle and nationality, and the authorities on both sides are the place to confirm them.",
      ar: "لا ننشر مواعيد عمل ولا مسارات ولا أزمنة انتظار ولا إجراءات لسلوى أو أبو سمرة. فهي تتغيّر، وتختلف باختلاف المركبة والجنسية، والجهات الرسمية على الجانبين هي مرجع تأكيدها.",
    },
  },

  pickup: {
    heading: { en: "Leaving Riyadh", ar: "المغادرة من الرياض" },
    paragraphs: [
      {
        en: "We collect from any address in the capital — home, office, hotel or King Khalid International Airport. If you are connecting straight off a flight, give the flight number rather than a clock time so the driver works from the aircraft.",
        ar: "نستقبلك من أي عنوان في العاصمة — منزل أو مكتب أو فندق أو مطار الملك خالد الدولي. وإن كنت قادمًا مباشرة من رحلة جوية فزوّدنا برقمها بدل التوقيت الثابت ليعمل السائق على أساس وصول الطائرة.",
      },
      {
        en: "Because this is a same-day journey for most people, we will push for an earlier start than you might think necessary. Six hours of driving plus an unknown at the gate wants the whole afternoon in reserve, not the last of it. If the time you name does not leave that margin, we will say so.",
        ar: "ولأن هذه رحلة يوم واحد لمعظم الناس، سنُلحّ على انطلاق أبكر مما قد تراه لازمًا. فست ساعات قيادة ومجهول عند البوابة تستدعي إبقاء بعد الظهر كله احتياطًا لا آخره. وإن كان الوقت الذي تذكره لا يترك هذا الهامش فسنقول ذلك.",
      },
    ],
  },

  dropoff: {
    heading: { en: "Arriving in Doha", ar: "الوصول إلى الدوحة" },
    paragraphs: [
      {
        en: "Door to door to a hotel, a residence, an office or Hamad International Airport. Name the district — the Corniche, West Bay, Lusail, Al Wakrah and the Education City area are all very different final approaches, and the short Qatari leg means the address does more work here than the city name.",
        ar: "من الباب إلى الباب: فندق أو سكن أو مكتب أو مطار حمد الدولي. واذكر المنطقة — فالكورنيش والخليج الغربي ولوسيل والوكرة ومنطقة المدينة التعليمية مداخل أخيرة شديدة الاختلاف، وقِصَر المرحلة القطرية يجعل العنوان أهم هنا من اسم المدينة.",
      },
      {
        en: "If the drive ends at the airport for an onward flight, tell us the departure time and treat this route as needing a wider margin than an internal one. The border is the single part of the day neither of us can compress, and we will say plainly if a connection sounds too tight to plan around.",
        ar: "وإن انتهت الرحلة في المطار لرحلة جوية تالية فأخبرنا بوقت الإقلاع، وتعامل مع هذا المسار على أنه يحتاج هامشًا أوسع من مسار داخلي. فالمعبر هو الجزء الوحيد من اليوم الذي لا يستطيع أي منا اختصاره، وسنقول بصراحة إن بدا الربط أضيق من أن يُخطَّط حوله.",
      },
    ],
  },

  practical: {
    items: [
      {
        heading: { en: "A short route with a big variable", ar: "مسار قصير بمتغير كبير" },
        paragraphs: [
          {
            en: "Six hours of driving is an easy day by the standards of this site. The reason we still treat this as a long-haul journey is the gate: on a route this short, time spent at the border is a far larger share of the total than it would be on the road to Dubai. Plan the day around that rather than around the driving figure.",
            ar: "ست ساعات قيادة يوم سهل بمقاييس هذا الموقع. وسبب معاملتنا لهذه الرحلة بوصفها رحلة طويلة هو البوابة: ففي مسار بهذا القصر يكون الوقت المقضي عند الحدود حصة أكبر بكثير من الإجمالي مما لو كان على طريق دبي. فخطّط اليوم حول ذلك لا حول رقم القيادة.",
          },
        ],
      },
      {
        heading: { en: "One car the whole way", ar: "سيارة واحدة طوال الطريق" },
        paragraphs: [
          {
            en: "The same vehicle and driver continue through both posts, so your luggage is not unloaded and reloaded at the border. That is not true of every cross-border route we run, so it is worth having confirmed in your quotation rather than assumed.",
            ar: "تكمل المركبة نفسها والسائق نفسه عبر المنفذين، فلا تُفرَّغ أمتعتك وتُعاد تحميلها عند الحدود. وهذا ليس صحيحًا في كل مساراتنا العابرة للحدود، فيستحق تأكيده في عرض سعرك لا افتراضه.",
          },
        ],
      },
      {
        heading: { en: "Stopping at Hofuf or Al Ahsa", ar: "التوقف في الهفوف أو الأحساء" },
        paragraphs: [
          {
            en: "Hofuf sits almost exactly on the way and is the obvious meal and prayer stop. If you want a longer stop there — the oasis, the Qaysariyah souq — say so in the enquiry, because that turns a transfer into a longer day and the quotation should reflect it rather than being discovered on the road.",
            ar: "تقع الهفوف على الطريق تمامًا تقريبًا وهي محطة الطعام والصلاة البديهية. وإن أردت توقفًا أطول هناك — الواحة أو سوق القيصرية — فاذكر ذلك في الاستفسار، لأن ذلك يحوّل النقلة إلى يوم أطول وينبغي أن ينعكس في عرض السعر لا أن يُكتشف على الطريق.",
          },
        ],
      },
      {
        heading: { en: "Coming back", ar: "العودة" },
        paragraphs: [
          {
            en: "Doha to Riyadh is priced the same and has its own page. Ask for both directions in one message if you need a return, so a single vehicle can be planned around the pair of dates.",
            ar: "الدوحة إلى الرياض بالسعر نفسه ولها صفحتها. واطلب الاتجاهين في رسالة واحدة إن احتجت ذهابًا وإيابًا، ليُخطَّط لمركبة واحدة حول التاريخين.",
          },
        ],
      },
    ],
  },

  checklist: {
    heading: {
      en: "Before you travel to Doha by road",
      ar: "قبل سفرك إلى الدوحة برًّا",
    },
    lead: {
      en: "Nothing on this list is us telling you what the rules are — the rules belong to the authorities. It is the set of things that, in our experience, decide whether this journey goes smoothly or turns into a wasted day.",
      ar: "لا شيء في هذه القائمة إخبارٌ منا بما هي الأنظمة — فالأنظمة من شأن الجهات الرسمية. وإنما هي مجموعة الأمور التي تحدد، بحسب خبرتنا، أتمضي هذه الرحلة بيسر أم تتحول إلى يوم ضائع.",
    },
    groups: [
      {
        title: { en: "Confirm with the authorities", ar: "تأكّد لدى الجهات الرسمية" },
        caption: {
          en: "Not with us — we cannot answer these",
          ar: "لا معنا — فنحن لا نملك جواب هذه",
        },
        items: [
          {
            en: "What entry permission applies to your nationality on your travel date, on both sides.",
            ar: "ما إذن الدخول المنطبق على جنسيتك في تاريخ سفرك، على الجانبين.",
          },
          {
            en: "Whether anything about your documents expires close to the date — passports in particular.",
            ar: "هل تنتهي صلاحية أي من وثائقك قرب التاريخ — الجوازات خاصةً.",
          },
          {
            en: "The current operating position at Salwa and Abu Samra for the day you plan to cross.",
            ar: "الوضع التشغيلي الحالي في سلوى وأبو سمرة لليوم الذي تنوي العبور فيه.",
          },
          {
            en: "What you may carry across, and in what quantity — a customs question, not a transport one.",
            ar: "ما يجوز لك نقله عبر الحدود وبأي كمية — وهو سؤال جمركي لا سؤال نقل.",
          },
        ],
      },
      {
        title: { en: "Tell us when you enquire", ar: "أخبرنا عند الاستفسار" },
        caption: {
          en: "These change the vehicle or the price",
          ar: "فهذه تغيّر المركبة أو السعر",
        },
        items: [
          {
            en: "Both full addresses, not just the two city names — the Doha district matters on a short final leg.",
            ar: "العنوانين كاملين لا اسمي المدينتين فحسب — فمنطقة الدوحة مهمة في مرحلة أخيرة قصيرة.",
          },
          {
            en: "How many travelling, their ages, and roughly how many large cases.",
            ar: "عدد المسافرين وأعمارهم وعدد الحقائب الكبيرة تقريبًا.",
          },
          {
            en: "Whether anyone needs a front seat, a car seat, or help with a wheelchair.",
            ar: "هل يحتاج أحدكم مقعدًا أماميًا أو مقعد أطفال أو مساعدة بكرسي متحرك.",
          },
          {
            en: "Whether you want a longer stop at Hofuf, and whether you need the return leg quoted too.",
            ar: "هل تريد توقفًا أطول في الهفوف، وهل تحتاج تسعير رحلة العودة كذلك.",
          },
          {
            en: "Any flight at either end, with its number and time, so the day is built around it.",
            ar: "أي رحلة جوية في أي من الطرفين، برقمها ووقتها، ليُبنى اليوم حولها.",
          },
        ],
      },
      {
        title: { en: "Plan into the day", ar: "خطّط لليوم" },
        caption: {
          en: "What experience on this road suggests",
          ar: "ما توحي به الخبرة على هذا الطريق",
        },
        items: [
          {
            en: "Leave earlier than the driving time alone suggests — the margin is for the gate.",
            ar: "انطلق أبكر مما يوحي به زمن القيادة وحده — فالهامش من أجل البوابة.",
          },
          {
            en: "Treat any onward flight from Doha as needing a wider gap than an internal journey would.",
            ar: "تعامل مع أي رحلة جوية تالية من الدوحة على أنها تحتاج فاصلًا أوسع مما تحتاجه رحلة داخلية.",
          },
          {
            en: "Expect one real break around Hofuf, with fuel and prayer facilities.",
            ar: "توقع استراحة حقيقية واحدة قرب الهفوف، فيها وقود ومصلى.",
          },
          {
            en: "Agree the price in writing before the day rather than at the kerb.",
            ar: "اتفق على السعر كتابةً قبل الموعد لا عند الرصيف.",
          },
        ],
      },
    ],
    footnote: {
      en: "We will hold the car and driver for the whole journey including the wait at the border, and we will tell you plainly if a plan you describe does not leave enough room. What we will not do is predict the crossing or advise on entry requirements — both belong to the authorities.",
      ar: "سنحتفظ بالسيارة والسائق للرحلة كاملةً بما في ذلك الانتظار عند الحدود، وسنخبرك بصراحة إن كانت خطة تصفها لا تترك متسعًا كافيًا. وما لن نفعله هو التنبؤ بالمعبر أو إسداء المشورة في متطلبات الدخول — فكلاهما من شأن الجهات الرسمية.",
    },
  },

  faqHeading: {
    en: "Riyadh to Doha by road: common questions",
    ar: "من الرياض إلى الدوحة برًّا: أسئلة شائعة",
  },

  faqs: [
    {
      question: {
        en: "Is the Saudi–Qatar land border open?",
        ar: "هل الحدود البرية بين السعودية وقطر مفتوحة؟",
      },
      answer: {
        en: "The Salwa crossing was closed between 2017 and January 2021 and has been operating since. That said, we are not the right source for its state on your particular travel date — conditions at a border post change, and the Saudi and Qatari authorities are the place to confirm the current position before you commit to a date. What we can tell you is that we run the route and plan the driving on both sides of the gate.",
        ar: "أُغلق منفذ سلوى بين 2017 ويناير 2021، وهو عامل منذئذ. ومع ذلك فلسنا المرجع الصحيح لحالته في تاريخ سفرك بعينه — فأحوال المنافذ الحدودية تتغير، والجهات السعودية والقطرية هي مرجع تأكيد الوضع الحالي قبل أن تلتزم بتاريخ. وما نستطيع إخبارك به أننا نشغّل هذا المسار ونخطّط للقيادة على جانبي البوابة.",
      },
    },
    {
      question: {
        en: "How much does a private car from Riyadh to Doha cost?",
        ar: "كم تكلفة سيارة خاصة من الرياض إلى الدوحة؟",
      },
      answer: {
        en: "A mid-size SUV starts at 1,500 SAR one way and a full-size SUV at 2,500 SAR, per vehicle rather than per passenger. The sedan and the van are both available on this route but are quoted per journey instead of from a list, so ask and we will price them. These are starting prices and can be discussed; the confirmed figure is sent in writing against your two addresses and your date.",
        ar: "يبدأ الدفع الرباعي المتوسط من 1,500 ريال للاتجاه الواحد، والدفع الرباعي الكبير من 2,500 ريال، للمركبة لا للراكب. والسيدان والڤان متاحان على هذا المسار لكن يُسعَّران لكل رحلة لا من قائمة، فاسألنا ونُسعّرهما. وهذه أسعار تبدأ منها وقابلة للنقاش؛ والرقم المعتمد يُرسَل مكتوبًا مقابل عنوانيك وتاريخك.",
      },
    },
    {
      question: {
        en: "How far is Riyadh from Doha by road?",
        ar: "كم تبعد الرياض عن الدوحة برًّا؟",
      },
      answer: {
        en: "Roughly 570 to 600 km in total, which splits into two unequal halves: about 460 to 500 km from Riyadh down to Salwa, then around 100 km from Abu Samra north-east into Doha. Driving time is five and a half to six and a half hours for the two legs combined. The border sits between them and is not included in that figure, because it is not ours to estimate.",
        ar: "نحو 570 إلى 600 كم إجمالًا، تنقسم نصفين غير متساويين: نحو 460 إلى 500 كم من الرياض نزولًا إلى سلوى، ثم نحو 100 كم من أبو سمرة شمالًا شرقًا إلى الدوحة. وزمن القيادة من خمس ساعات ونصف إلى ست ونصف للمرحلتين معًا. ويقع المعبر بينهما ولا يدخل في هذا الرقم، لأن تقديره ليس من شأننا.",
      },
    },
    {
      question: {
        en: "Can this be done as a day trip to Doha and back?",
        ar: "هل يمكن جعلها رحلة يوم واحد إلى الدوحة والعودة؟",
      },
      answer: {
        en: "Six hours of driving each way plus two border crossings makes a return in one day a very long and fairly punishing plan, and we would rather talk you through it honestly than simply take the booking. It is more usual to travel one way, stay, and return on another date. If you genuinely need same-day return, say so when you enquire and we will tell you what would have to be true for it to work.",
        ar: "ست ساعات قيادة في كل اتجاه مع عبور حدودي مرتين تجعل العودة في يوم واحد خطة طويلة جدًّا ومرهقة إلى حد بعيد، ونحن نفضّل مناقشتها معك بصراحة على مجرد قبول الحجز. والمعتاد أكثر هو السفر باتجاه واحد والإقامة ثم العودة في تاريخ آخر. وإن كنت تحتاج العودة في اليوم نفسه فعلًا فاذكر ذلك عند الاستفسار ونخبرك بما يلزم تحققه ليكون ذلك ممكنًا.",
      },
    },
    {
      question: {
        en: "Why is there no sedan price listed for this route?",
        ar: "لماذا لا يوجد سعر سيدان مدرج لهذا المسار؟",
      },
      answer: {
        en: "Because our rate card quotes the sedan per journey on this particular route rather than from the list, and we would rather show that honestly than invent a figure to fill the gap. The sedan is available — nothing about this route rules it out — so if that is the category you want, ask and you will get a written price for it like any other.",
        ar: "لأن بطاقة أسعارنا تُسعّر السيدان لكل رحلة على هذا المسار تحديدًا لا من القائمة، ونحن نفضّل إظهار ذلك بصدق على اختلاق رقم لسد الفراغ. والسيدان متاحة — ولا شيء في هذا المسار يستبعدها — فإن كانت الفئة التي تريدها فاسأل وستحصل على سعر مكتوب لها كغيرها.",
      },
    },
    {
      question: {
        en: "Can we stop at Hofuf or Al Ahsa on the way?",
        ar: "هل يمكننا التوقف في الهفوف أو الأحساء في الطريق؟",
      },
      answer: {
        en: "Yes — Hofuf sits almost exactly on the route and is the natural meal and prayer stop anyway. A short break there is simply part of the journey. If you want a longer visit, the oasis or the Qaysariyah souq for instance, mention it in the enquiry: that makes the day meaningfully longer and the quotation should account for it rather than you discovering the difference on the road.",
        ar: "نعم — فالهفوف تقع على المسار تمامًا تقريبًا وهي محطة الطعام والصلاة الطبيعية أصلًا. واستراحة قصيرة فيها جزء من الرحلة ببساطة. وإن أردت زيارة أطول، كالواحة أو سوق القيصرية مثلًا، فاذكر ذلك في الاستفسار: فذلك يُطيل اليوم بقدر ملموس وينبغي أن يحسبه عرض السعر بدل أن تكتشف الفارق على الطريق.",
      },
    },
    {
      question: {
        en: "Do you also drive to Al Khobar or Dammam for Qatar journeys?",
        ar: "هل تنطلقون أيضًا من الخبر أو الدمام لرحلات قطر؟",
      },
      answer: {
        en: "Yes, and from the Eastern Province the journey is considerably shorter — those cities sit much closer to Salwa than Riyadh does, so the Saudi leg is a fraction of the length. If your trip starts in Dammam, Al Khobar, Dhahran or Al Ahsa rather than the capital, say so in your enquiry and it is quoted as its own route rather than as this one.",
        ar: "نعم، ومن المنطقة الشرقية تكون الرحلة أقصر بكثير — فتلك المدن أقرب إلى سلوى من الرياض بكثير، فتكون المرحلة السعودية جزءًا يسيرًا من الطول. وإن بدأت رحلتك من الدمام أو الخبر أو الظهران أو الأحساء بدل العاصمة فاذكر ذلك في استفسارك، وتُسعَّر مسارًا مستقلًا لا هذا المسار.",
      },
    },
  ],

  related: [
    {
      routeKey: "dammamToDoha",
      label: { en: "Dammam to Doha", ar: "من الدمام إلى الدوحة" },
      note: {
        en: "The same gate approached from the Eastern Province instead, 420 km rather than 570–600, and priced lower.",
        ar: "البوابة نفسها مقارَبةً من المنطقة الشرقية، 420 كم لا 570–600، وبسعر أقل.",
      },
    },
    {
      routeKey: "dohaToRiyadh",
      label: { en: "Doha to Riyadh", ar: "من الدوحة إلى الرياض" },
      note: {
        en: "The same road and crossing westbound, priced identically, with its own page.",
        ar: "الطريق نفسه والمعبر نفسه غربًا، بالسعر ذاته، وله صفحته.",
      },
    },
    {
      routeKey: "saudiToQatar",
      label: { en: "Saudi Arabia to Qatar", ar: "من السعودية إلى قطر" },
      note: {
        en: "The country page: the Salwa crossing in full, and every Saudi origin we cover.",
        ar: "صفحة الدولة: منفذ سلوى بالتفصيل، وكل نقاط الانطلاق السعودية التي نغطيها.",
      },
    },
    {
      routeKey: "riyadhToDubai",
      label: { en: "Riyadh to Dubai", ar: "من الرياض إلى دبي" },
      note: {
        en: "The other Gulf crossing from the capital — longer, and through a different gate.",
        ar: "العبور الخليجي الآخر من العاصمة — أطول، وعبر بوابة مختلفة.",
      },
    },
    {
      routeKey: "riyadhToBahrain",
      label: { en: "Riyadh to Bahrain", ar: "الرياض إلى البحرين" },
      note: {
        en: "East from the capital instead of south-east, and the last stretch runs over the sea.",
        ar: "شرقًا من العاصمة بدل الجنوب الشرقي، وآخر مسافة فيها فوق البحر.",
      },
    },
    {
      routeKey: "riyadhToKuwait",
      label: { en: "Riyadh to Kuwait", ar: "الرياض إلى الكويت" },
      note: {
        en: "The fourth capital-to-capital drive out of Riyadh, north-east across open country.",
        ar: "رابع الرحلات بين العاصمتين من الرياض، شمالًا شرقًا عبر بلاد مفتوحة.",
      },
    },
    {
      routeKey: "alAhsa",
      label: { en: "Al Ahsa transfers", ar: "خدمات النقل في الأحساء" },
      note: {
        en: "Hofuf and the oasis sit on this route, and make the natural stop halfway.",
        ar: "الهفوف والواحة تقعان على هذا المسار، وتشكّلان محطة المنتصف الطبيعية.",
      },
    },
    {
      routeKey: "crossBorderTransfers",
      label: { en: "All cross-border transfers", ar: "كل الرحلات عبر الحدود" },
      note: {
        en: "Bahrain, the UAE, Kuwait, Oman and Jordan, and how a crossing changes the planning.",
        ar: "البحرين والإمارات والكويت وعُمان والأردن، وكيف يغيّر المعبر طريقة التخطيط.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "Two drives, one gate", ar: "رحلتان وبوابة واحدة" },
    heading: {
      en: "Plan the road to Doha",
      ar: "خطّط الطريق إلى الدوحة",
    },
    body: {
      en: "Send your Riyadh address, your Doha district and the date. We reply with the price for your vehicle and a departure time that leaves the crossing room to be slow — by WhatsApp if that is quicker.",
      ar: "أرسل عنوانك في الرياض ومنطقتك في الدوحة والتاريخ. ونرد بسعر مركبتك ووقت انطلاق يترك للمعبر متسعًا إن تأخر — عبر واتساب إن كان ذلك أسرع.",
    },
    button: { en: "Request a quotation", ar: "اطلب عرض سعر" },
  },
};
