import type { Bilingual as B } from "@/lib/i18n/config";
import type { SiteImageKey } from "@/lib/site-images";
import type { ClusterFaq, RelatedLink } from "@/lib/content/riyadh/types";

/**
 * Makkah hotel transfers.
 *
 * ## The idea the page is built on
 *
 * Every other hotel page on this site is about getting to an address. In
 * Makkah the address is the easy part. Vehicle movement around the Grand
 * Mosque is controlled, and it is **not the same for every hotel** — some can
 * be reached at their entrance, others only on foot from the nearest point a
 * car is permitted. That is already the published position on the Makkah hub,
 * and it is the single most useful thing a visitor can know before they
 * arrive with three suitcases and an elderly parent.
 *
 * So the page is organised around **the last two hundred metres** rather than
 * around districts or distances. The ring sections describe how close a hotel
 * sits to the Haram and what that implies for the car; the planning section is
 * about the walk, the bags and the people who cannot manage either.
 *
 * ## Why it does not overlap the Jeddah or Riyadh hotel pages
 *
 * Those are about a car arriving at a door. This one is about what happens
 * when it cannot, which is a different service problem and a different page.
 * It also connects outward rather than inward: Makkah has no airport, so every
 * arrival here starts at Jeddah, Taif or the Haramain station, and the hotel
 * leg is the end of someone else's journey.
 *
 * ## What is deliberately withheld
 *
 * No hotel names, no distances to specific hotels, no walking times, no claim
 * that any particular hotel can or cannot be reached by car, and no statement
 * about what the access rules will be on a given date. Those are set by the
 * authorities and change with the season. The page says which *kinds* of
 * arrangement exist and that the applicable one is confirmed when the journey
 * is arranged — which is what the hub already promises.
 *
 * Entry to Makkah is restricted to Muslims. The page states it once, plainly,
 * in the same terms the rest of the site uses.
 */

export type AccessTier = {
  id: string;
  label: B<string>;
  body: B<string>;
};

export const makkahHotel = {
  routeKey: "makkahHotelTransfers" as const,
  imageKey: "svc-hotel" as SiteImageKey,

  seo: {
    title: {
      en: "Makkah Hotel Transfers | Private Car to Your Hotel",
      ar: "النقل إلى فنادق مكة المكرمة | سيارة خاصة إلى فندقك",
    },
    description: {
      en: "Private transfers to and from Makkah hotels — arrivals from Jeddah or Taif, the Haramain station, and hotel-to-hotel moves. Drop-off point confirmed before you travel.",
      ar: "نقل خاص من وإلى فنادق مكة المكرمة — الوصول من جدة أو الطائف، ومحطة قطار الحرمين، والانتقال بين الفنادق. ويُؤكَّد مكان النزول قبل سفرك.",
    },
  },

  crumbLabel: { en: "Makkah hotel transfers", ar: "النقل إلى فنادق مكة" },
  eyebrow: { en: "Makkah · Hotel transfers", ar: "مكة المكرمة · النقل إلى الفنادق" },

  title: {
    en: "Hotel transfers in Makkah",
    ar: "النقل إلى الفنادق في مكة المكرمة",
  },

  standfirst: {
    en: "Finding the hotel is rarely the difficulty here. Vehicle movement around the Grand Mosque is controlled, and how close a car may get is not the same for every hotel — so the part of this journey worth settling in advance is where the car actually stops.",
    ar: "نادرًا ما تكون الصعوبة في بلوغ الفندق. فحركة المركبات حول المسجد الحرام منظَّمة، ومدى اقتراب السيارة ليس واحدًا لكل فندق — لذا فإن ما يستحق الحسم مسبقًا في هذه الرحلة هو أين تقف السيارة فعلًا.",
  },

  primaryCta: { en: "Request a hotel transfer quote", ar: "اطلب عرض سعر للنقل إلى الفندق" },
  secondaryCta: { en: "How drop-off works", ar: "كيف يتم النزول" },

  access: {
    en: "Entry to Makkah is restricted to Muslims, and further restrictions are announced around the Hajj season. We only accept journeys into Makkah for passengers who may legally enter on the travel date.",
    ar: "دخول مكة المكرمة مقصور على المسلمين، وتُعلَن حول موسم الحج قيود إضافية. ولا نقبل رحلات إلى مكة إلا لركاب يحق لهم دخولها نظامًا في تاريخ الرحلة.",
  },

  /** The spine: the two arrangements, stated exactly as the hub states them. */
  lastStretch: {
    heading: {
      en: "The last two hundred metres",
      ar: "آخر مئتَي متر",
    },
    lead: {
      en: "There are two ways a hotel transfer in Makkah ends, and which one applies to yours is a fact about your hotel and the restrictions in force that day — not something a transport company decides.",
      ar: "تنتهي رحلة النقل إلى فندق في مكة المكرمة بإحدى طريقتين، وأيّهما ينطبق على رحلتك أمر يخصّ فندقك والقيود السارية ذلك اليوم — لا أمرًا تقرّره شركة نقل.",
    },
    tiers: [
      {
        id: "door",
        label: { en: "The car reaches the entrance", ar: "السيارة تبلغ المدخل" },
        body: {
          en: "Some hotels allow vehicles to reach their entrance, and the journey ends at the door with the luggage going straight in.",
          ar: "بعض الفنادق تسمح بوصول المركبات إلى مدخلها، فتنتهي الرحلة عند الباب وتدخل الأمتعة مباشرة.",
        },
      },
      {
        id: "permitted",
        label: {
          en: "The car stops at the nearest permitted point",
          ar: "السيارة تقف عند أقرب نقطة مسموح بها",
        },
        body: {
          en: "Others can only be reached on foot from the nearest point vehicles are permitted, so drop-off and pickup both happen there, and the last stretch is walked.",
          ar: "وفنادق أخرى لا يُوصَل إليها إلا مشيًا من أقرب نقطة يُسمح للمركبات بالوصول إليها، فيكون النزول والاستقبال هناك، ويُقطَع آخر الطريق مشيًا.",
        },
      },
    ] satisfies AccessTier[],
    note: {
      en: "Which one applies depends on the hotel and the access restrictions at the time, and it is confirmed when the journey is arranged — for arrivals and for return pickups alike. We do not promise vehicle access to the mosque grounds, to pedestrian areas, or to any particular hotel forecourt.",
      ar: "ويعتمد أيّهما ينطبق على الفندق وعلى قيود الدخول السارية حينها، ويُؤكَّد ذلك عند ترتيب الرحلة، للوصول ولرحلات العودة على حد سواء. ولا نَعِد بوصول المركبات إلى ساحات المسجد أو مناطق المشاة أو مدخل فندق بعينه.",
    },
    why: {
      en: "This matters more than it sounds. A party of two with cabin bags can absorb a walk; a family of six at two in the morning with a month's luggage and a grandmother cannot. Telling us which you are is the difference between a transfer that works and one that technically arrived.",
      ar: "وهذا أهمّ ممّا يبدو. فمسافران بحقيبتَي يد يحتملان مسافة مشي؛ أما عائلة من ستة في الثانية صباحًا بأمتعة شهر ومعهم جدّة فلا. وإخبارنا بأيّهما أنتم هو الفرق بين نقل ينجح ونقل وصل شكليًا.",
    },
  },

  /** Makkah has no airport: every arrival is the tail of another journey. */
  arrivals: {
    heading: { en: "Where the hotel leg begins", ar: "من أين تبدأ مرحلة الفندق" },
    lead: {
      en: "Makkah has no airport, so a hotel transfer here is almost always the last part of a longer journey. Each starting point changes what the quotation covers.",
      ar: "لا مطار في مكة المكرمة، فالنقل إلى فندق هنا هو غالبًا آخر جزء من رحلة أطول. ويغيّر كل منطلق ما يشمله عرض السعر.",
    },
    sources: [
      {
        label: { en: "From Jeddah airport", ar: "من مطار جدة" },
        body: {
          en: "The most common arrival by a wide margin. Give the flight number rather than a clock time, so the pickup is set from the flight instead of a guess.",
          ar: "أكثر الوصول شيوعًا بفارق كبير. اذكر رقم الرحلة لا الساعة، ليُضبط الاستقبال على الرحلة لا على تخمين.",
        },
        routeKey: "jeddahToMakkah" as const,
      },
      {
        label: { en: "From Taif airport", ar: "من مطار الطائف" },
        body: {
          en: "The quieter alternative, up in the highlands. A different road and a different length of day from the Jeddah run.",
          ar: "البديل الأهدأ، في المرتفعات. طريق مختلف وطول يوم مختلف عن طريق جدة.",
        },
        routeKey: "taif" as const,
      },
      {
        label: { en: "From the Haramain station", ar: "من محطة قطار الحرمين" },
        body: {
          en: "A short road leg from al-Rusaifa, about 3 km from the Grand Mosque — but it still ends in the same access question as every other arrival.",
          ar: "مرحلة برية قصيرة من الرصيفة، على نحو 3 كم من المسجد الحرام — لكنها تنتهي بسؤال الوصول نفسه الذي تنتهي به كل وصول آخر.",
        },
        routeKey: "makkahStation" as const,
      },
      {
        label: { en: "From Madinah", ar: "من المدينة المنورة" },
        body: {
          en: "The 440–450 km road south, usually after a stay there. Quoted as an intercity journey that happens to end at a hotel.",
          ar: "الطريق جنوبًا 440–450 كم، عادةً بعد إقامة هناك. ويُسعَّر رحلةً بين المدن تنتهي عند فندق.",
        },
        routeKey: "makkahToMadinah" as const,
      },
    ],
  },

  /** Hotel-to-hotel is unusually common here; worth its own section. */
  within: {
    heading: { en: "Moving hotels mid-stay", ar: "تغيير الفندق أثناء الإقامة" },
    lead: {
      en: "More common in Makkah than anywhere else we serve — rates near the Haram change with the season, and plenty of visitors book two hotels across one trip.",
      ar: "أكثر شيوعًا في مكة المكرمة من أي مكان نخدمه — فالأسعار قرب الحرم تتغيّر بالموسم، وكثير من الزوار يحجزون فندقين في رحلة واحدة.",
    },
    points: [
      {
        en: "Name both hotels. Each has its own access arrangement, so a move can be straightforward at one end and a walk at the other.",
        ar: "اذكر اسم الفندقين. فلكلٍّ ترتيب وصوله، وقد يكون الانتقال يسيرًا في طرف ومشيًا في الآخر.",
      },
      {
        en: "Say how much luggage is actually moving. A room change is not a day trip, and the vehicle is chosen for the bags rather than the passengers alone.",
        ar: "واذكر حجم الأمتعة المنقولة فعلًا. فتغيير الغرفة ليس رحلة يومية، وتُختار المركبة للحقائب لا للركاب وحدهم.",
      },
      {
        en: "Give a time you would like to move, and say how firm it is. Checkout and check-in rarely meet neatly, and the gap is easier to plan around than to discover.",
        ar: "وأعطِ وقتًا تودّ الانتقال فيه، واذكر مدى ثباته. فنادرًا ما يتطابق موعدا المغادرة والدخول، والفجوة بينهما التخطيط لها أيسر من اكتشافها.",
      },
    ],
  },

  planning: {
    heading: { en: "What to tell us", ar: "ما تخبرنا به" },
    lead: {
      en: "Four of these five are about the walk rather than the drive, which is the point.",
      ar: "أربعة من هذه الخمسة عن المشي لا عن القيادة، وهذا هو المقصود.",
    },
    items: [
      {
        label: { en: "The hotel's full name", ar: "اسم الفندق كاملًا" },
        body: {
          en: "Not the district, and not 'near the Haram' — a great many hotels are near the Haram and they do not share one access arrangement.",
          ar: "لا اسم الحي، ولا «قرب الحرم» — ففنادق كثيرة قرب الحرم ولا تشترك في ترتيب وصول واحد.",
        },
      },
      {
        label: { en: "How many bags, honestly", ar: "كم حقيبة، بصدق" },
        body: {
          en: "Zamzam and a month of shopping are real luggage. If the last stretch is on foot, the number of cases decides whether that is manageable.",
          ar: "فماء زمزم ومشتريات شهر أمتعة حقيقية. وإن كان آخر الطريق مشيًا، فعدد الحقائب هو ما يحدّد إمكان ذلك.",
        },
      },
      {
        label: { en: "Anyone who cannot walk far", ar: "من لا يقدر على المشي بعيدًا" },
        body: {
          en: "An elderly parent, a wheelchair, someone recovering, a sleeping child. Say so and the drop-off is planned around them rather than around the car.",
          ar: "والد مسنّ، أو كرسي متحرك، أو ناقه، أو طفل نائم. اذكر ذلك ليُخطَّط النزول حولهم لا حول السيارة.",
        },
      },
      {
        label: { en: "The time, and what sets it", ar: "الوقت، وما الذي يحدّده" },
        body: {
          en: "A flight, a train, a checkout, or a prayer you intend to make. Crowds around the Haram rise and fall with the prayer times, and the arrangement is better planned around that than against it.",
          ar: "رحلة طيران، أو قطار، أو موعد مغادرة، أو صلاة تنوي إدراكها. فالزحام حول الحرم يرتفع وينخفض مع أوقات الصلاة، والتخطيط مع ذلك خير من التخطيط ضده.",
        },
      },
      {
        label: { en: "Whether you need the return too", ar: "هل تحتاج العودة أيضًا" },
        body: {
          en: "Departure pickups meet the same access rules in reverse, and they are easier to arrange together with the arrival than separately afterwards.",
          ar: "فاستقبال المغادرة يواجه قيود الوصول نفسها معكوسة، وترتيبه مع الوصول أيسر من ترتيبه منفصلًا بعده.",
        },
      },
    ],
  },

  vehicles: {
    heading: { en: "Which vehicle", ar: "أي مركبة" },
    lead: {
      en: "Decided by the party and the luggage, as everywhere — with one Makkah-specific caveat: a bigger vehicle is not always the better answer, because the streets around the central area are narrow and busy and the permitted stopping points are not sized for everything.",
      ar: "تحدّدها المجموعة والأمتعة كما في كل مكان — مع تحفّظ خاص بمكة: فالمركبة الأكبر ليست دائمًا الجواب الأفضل، لأن شوارع المنطقة المركزية ضيّقة ومزدحمة، ونقاط الوقوف المسموح بها ليست بمقاس كل شيء.",
    },
    note: {
      en: "Parties larger than one vehicle's bracket travel as more than one car, subject to availability. Which category suits your hotel and the access on the day is confirmed with the quotation.",
      ar: "والمجموعات التي تتجاوز سعة مركبة واحدة تسافر بأكثر من سيارة، رهنًا بالتوافر. وتُؤكَّد الفئة المناسبة لفندقك وللوصول في حينه مع عرض السعر.",
    },
  },

  faqHeading: { en: "Common questions", ar: "أسئلة متكررة" },

  faqs: [
    {
      question: {
        en: "Can the car reach hotels inside the central area?",
        ar: "هل تصل السيارة إلى الفنادق داخل المنطقة المركزية؟",
      },
      answer: {
        en: "Sometimes, and it depends on the hotel and on the access restrictions in force that day. Some hotels can be reached at their entrance; others are reached on foot from the nearest point vehicles are permitted. We confirm which applies when the journey is arranged rather than promising the door in advance.",
        ar: "أحيانًا، ويعتمد ذلك على الفندق وعلى قيود الدخول السارية ذلك اليوم. فبعض الفنادق يُبلغ مدخلها؛ وأخرى تُبلغ مشيًا من أقرب نقطة يُسمح للمركبات بالوصول إليها. ونؤكّد ما ينطبق عند ترتيب الرحلة بدل الوعد بالباب مسبقًا.",
      },
    },
    {
      question: {
        en: "We have a lot of luggage and someone elderly. Can that be planned for?",
        ar: "لدينا أمتعة كثيرة ومعنا مسنّ. هل يمكن التخطيط لذلك؟",
      },
      answer: {
        en: "Say so in the enquiry and it shapes the arrangement — the vehicle, the drop-off point chosen where there is a choice, and the timing. It is the single most useful thing you can tell us, and it is far better raised before the journey than at the kerb.",
        ar: "اذكر ذلك في الطلب فيشكّل الترتيب — المركبة، ونقطة النزول حيث يوجد خيار، والتوقيت. وهو أنفع ما تخبرنا به، وذكره قبل الرحلة خير بكثير من ذكره عند الرصيف.",
      },
    },
    {
      question: {
        en: "Should we book the arrival and the hotel transfer together?",
        ar: "هل نحجز الوصول والنقل إلى الفندق معًا؟",
      },
      answer: {
        en: "If they are one trip, yes. There is no airport in Makkah, so a hotel transfer here is usually the last leg of an arrival through King Abdulaziz International in Jeddah, Taif International, or the Haramain train. Booked together it is quoted as one journey rather than two, and the pickup is set from the flight or the train instead of from a time you have to guess. Booked separately it still works — you simply confirm twice.",
        ar: "إن كانتا رحلة واحدة فنعم. فلا مطار في مكة المكرمة، والنقل إلى فندق هنا هو عادةً المرحلة الأخيرة من وصول عبر مطار الملك عبدالعزيز الدولي في جدة، أو مطار الطائف الدولي، أو قطار الحرمين. وحين تُحجزان معًا تُسعَّران رحلة واحدة لا رحلتين، ويُضبط الاستقبال على الرحلة أو القطار بدل وقت تخمّنه. وإن حُجزتا منفصلتين فلا بأس — غير أنك تؤكّد مرتين.",
      },
    },
    {
      question: {
        en: "Can you move us between two hotels during our stay?",
        ar: "هل تنقلوننا بين فندقين أثناء إقامتنا؟",
      },
      answer: {
        en: "Yes, and it is a common request here. Name both hotels, say how much luggage is moving and roughly when you want to go. Each hotel has its own access arrangement, so a move can be a door-to-door run at one end and a short walk at the other.",
        ar: "نعم، وهو طلب شائع هنا. اذكر اسم الفندقين، وحجم الأمتعة المنقولة، والوقت الذي تريده تقريبًا. فلكل فندق ترتيب وصوله، وقد يكون الانتقال من الباب إلى الباب في طرف ومشيًا قصيرًا في الآخر.",
      },
    },
    {
      question: {
        en: "Can non-Muslims be driven to a Makkah hotel?",
        ar: "هل يُنقل غير المسلمين إلى فندق في مكة؟",
      },
      answer: {
        en: "No. Entry to Makkah is restricted to Muslims, and we only accept journeys into the city for passengers who may legally enter on the travel date. For travel elsewhere in the region, Jeddah and Taif have their own pages.",
        ar: "لا. فدخول مكة المكرمة مقصور على المسلمين، ولا نقبل رحلات إلى المدينة إلا لركاب يحق لهم دخولها نظامًا في تاريخ الرحلة. وللسفر إلى مواضع أخرى في المنطقة، فلجدة والطائف صفحاتهما.",
      },
    },
    {
      question: {
        en: "Should we avoid prayer times?",
        ar: "هل نتجنب أوقات الصلاة؟",
      },
      answer: {
        en: "Not necessarily, but it is worth planning around rather than ignoring. Pedestrian crowds around the Haram rise sharply before and after each prayer, and that affects how traffic moves nearby. Tell us the time you have in mind and we will say honestly whether it is a comfortable one.",
        ar: "ليس بالضرورة، لكن يُستحسن التخطيط حولها لا تجاهلها. فزحام المشاة حول الحرم يرتفع بشدة قبل كل صلاة وبعدها، وذلك يؤثر في حركة المرور قربه. أخبرنا بالوقت الذي تتصوّره ونقول لك بصراحة هل هو وقت مريح.",
      },
    },
    {
      question: {
        en: "Do you book the hotel as well?",
        ar: "هل تحجزون الفندق أيضًا؟",
      },
      answer: {
        en: "No. We arrange road transport only — not accommodation, visas, permits or pilgrimage packages. You book the hotel; we get you and your luggage to it, as close as the rules that day allow.",
        ar: "لا. نحن نرتّب النقل البري فقط — لا الإقامة ولا التأشيرات ولا التصاريح ولا برامج الحج والعمرة. أنت تحجز الفندق؛ ونحن نوصلك وأمتعتك إليه، إلى أقرب ما تسمح به أنظمة ذلك اليوم.",
      },
    },
    {
      question: {
        en: "Our hotel changed after we asked for a quote. What now?",
        ar: "تغيّر فندقنا بعد طلب عرض السعر. ماذا نفعل؟",
      },
      answer: {
        en: "Tell us as soon as you know. In Makkah a change of hotel is not a detail: it can move the price, and it almost always moves the access point, because which hotels a vehicle can reach varies street by street. Send the new name and the journey is re-confirmed in writing against it. What nobody wants is a driver waiting at an address with nobody standing at it.",
        ar: "أخبرنا فور علمك. ففي مكة لا يُعدّ تغيير الفندق تفصيلًا: إذ قد يحرّك السعر، ويحرّك غالبًا نقطة الوصول، لأن الفنادق التي تبلغها المركبة تختلف من شارع إلى آخر. أرسل الاسم الجديد ويُعاد تأكيد الرحلة كتابةً عليه. وما لا يريده أحد هو سائق ينتظر عند عنوان لا يقف عنده أحد.",
      },
    },
  ] satisfies ClusterFaq[],

  cta: {
    eyebrow: { en: "Your hotel, your luggage", ar: "فندقك وأمتعتك" },
    heading: { en: "Tell us the hotel", ar: "أخبرنا باسم الفندق" },
    body: {
      en: "Send the hotel name, where you are travelling from, the date and time, and how many of you there are with how many bags. We will confirm how the drop-off works for that hotel and come back with a written quotation.",
      ar: "أرسل اسم الفندق، ومن أين ستأتي، والتاريخ والوقت، وعددكم وعدد حقائبكم. سنؤكّد كيف يتم النزول عند ذلك الفندق ونعود إليك بعرض سعر مكتوب.",
    },
    button: { en: "Request a hotel transfer quote", ar: "اطلب عرض سعر للنقل إلى الفندق" },
  },

  whatsappMessage: {
    en: "Hello, I would like a quotation for a hotel transfer in Makkah.",
    ar: "السلام عليكم، أرغب في عرض سعر للنقل إلى فندق في مكة المكرمة.",
  },
  whatsappCta: { en: "Ask on WhatsApp", ar: "اسأل عبر واتساب" },

  relatedHeading: { en: "Related pages", ar: "صفحات ذات صلة" },

  related: [
    {
      routeKey: "makkah",
      label: { en: "Makkah transfers", ar: "خدمات النقل في مكة المكرمة" },
      note: {
        en: "The city hub: arrivals, journeys inside Makkah, and the roads onward.",
        ar: "مركز المدينة: الوصول، والتنقل داخل مكة، والطرق إلى خارجها.",
      },
    },
    {
      routeKey: "makkahStation",
      label: { en: "Makkah Haramain station", ar: "محطة قطار الحرمين في مكة" },
      note: {
        en: "The short road leg from al-Rusaifa, and how it connects to your hotel.",
        ar: "المرحلة البرية القصيرة من الرصيفة، وكيف تتصل بفندقك.",
      },
    },
    {
      routeKey: "jeddahToMakkah",
      label: { en: "Jeddah to Makkah", ar: "من جدة إلى مكة المكرمة" },
      note: {
        en: "The arrival most hotel transfers here begin with, including the airport run.",
        ar: "الوصول الذي تبدأ به معظم رحلات النقل إلى الفنادق هنا، ومنه طريق المطار.",
      },
    },
    {
      routeKey: "hotelTransfers",
      label: { en: "Hotel transfers", ar: "النقل من وإلى الفنادق" },
      note: {
        en: "How hotel journeys are arranged across the rest of the country.",
        ar: "كيف تُرتَّب رحلات الفنادق في بقية أنحاء البلاد.",
      },
    },
    {
      routeKey: "umrahTransfers",
      label: { en: "Umrah transfers", ar: "نقل العمرة" },
      note: {
        en: "The whole trip rather than one leg: arrival, hotels, Madinah and the way home.",
        ar: "الرحلة كاملةً لا مرحلة واحدة: الوصول والفنادق والمدينة المنورة والعودة.",
      },
    },
    {
      routeKey: "makkahZiyarat",
      label: { en: "Makkah Ziyarat transfers", ar: "النقل للزيارة في مكة المكرمة" },
      note: {
        en: "A car for the sites around the city, quoted as its own journey.",
        ar: "سيارة لمزارات المدينة، تُسعَّر رحلةً قائمة بذاتها.",
      },
    },
  ] satisfies RelatedLink[],
};
