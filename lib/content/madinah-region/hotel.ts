import type { SiteImageKey } from "@/lib/site-images";
import type { ClusterFaq, RelatedLink } from "@/lib/content/riyadh/types";

/**
 * Madinah hotel transfers.
 *
 * ## Why this is not the Makkah page with a name swapped
 *
 * Both cities restrict vehicle movement near the mosque, but the question a
 * visitor actually faces is different in each. In Makkah it is **where**: the
 * access arrangement differs hotel by hotel, and some hotels simply cannot be
 * reached by car. In Madinah the central area is compact and largely walkable,
 * and what varies is **when** — the hub's published position is that streets
 * carry heavy pedestrian traffic and vehicle movement is managed, *especially
 * around prayer times and in busy seasons*.
 *
 * So the Makkah page is organised around two access tiers, and this one is
 * organised around the rhythm of the day. Same underlying honesty, opposite
 * axis, and no shared paragraphs.
 *
 * The other structural difference: Madinah has its own airport about 20 km
 * out, so most arrivals here are local rather than the tail of a journey from
 * another city. Makkah has no airport at all. That alone changes what the
 * arrivals section is for.
 *
 * ## What is withheld
 *
 * No hotel names, no walking times, no prayer timetable — those move daily and
 * are not ours to publish — and no promise of vehicle access to the mosque
 * grounds, pedestrian areas or any hotel forecourt, which is the hub's exact
 * wording and is repeated here rather than softened.
 */

export const madinahHotel = {
  routeKey: "madinahHotelTransfers" as const,
  imageKey: "pilgrimage" as SiteImageKey,

  seo: {
    title: {
      en: "Madinah Hotel Transfers | Private Car to the Central Area",
      ar: "النقل إلى فنادق المدينة المنورة | سيارة خاصة إلى المنطقة المركزية",
    },
    description: {
      en: "Private transfers to and from Madinah hotels — airport and Haramain station arrivals, central-area drop-off and hotel moves. Written quotation before booking.",
      ar: "نقل خاص من وإلى فنادق المدينة المنورة — الوصول من المطار ومحطة قطار الحرمين، والنزول في المنطقة المركزية، وتغيير الفنادق. عرض سعر مكتوب قبل الحجز.",
    },
  },

  crumbLabel: { en: "Madinah hotel transfers", ar: "النقل إلى فنادق المدينة" },
  eyebrow: { en: "Madinah · Hotel transfers", ar: "المدينة المنورة · النقل إلى الفنادق" },

  title: {
    en: "Hotel transfers in Madinah",
    ar: "النقل إلى الفنادق في المدينة المنورة",
  },

  standfirst: {
    en: "Most visitors stay in the central area, within walking distance of the Prophet's Mosque. The distances are short — but the streets fill and empty with the prayer times, and a transfer that is simple at ten in the morning is a different proposition twenty minutes before Maghrib.",
    ar: "يقيم معظم الزوار في المنطقة المركزية، على مسافة مشي من المسجد النبوي. والمسافات قصيرة — لكن الشوارع تمتلئ وتخلو مع أوقات الصلاة، ورحلةٌ يسيرة في العاشرة صباحًا تكون أمرًا آخر قبل المغرب بعشرين دقيقة.",
  },

  primaryCta: { en: "Request a hotel transfer quote", ar: "اطلب عرض سعر للنقل إلى الفندق" },
  secondaryCta: { en: "How the day moves", ar: "كيف يتحرك اليوم" },

  /** The spine: timing rather than access tiers. */
  rhythm: {
    heading: {
      en: "The city has a timetable, and it is not ours",
      ar: "للمدينة جدول، وليس جدولنا",
    },
    lead: {
      en: "Five times a day the area around the Prophet's Mosque fills and then empties again. Nothing about that is a problem — it is the reason people are here — but it is the single biggest influence on a short road journey in the central area, and it is easier to plan with than against.",
      ar: "خمس مرات في اليوم يمتلئ محيط المسجد النبوي ثم يخلو من جديد. وليس في ذلك ما يُشكل — فهو سبب وجود الناس هنا — لكنه أكبر مؤثر في رحلة برية قصيرة داخل المنطقة المركزية، والتخطيط معه أيسر من التخطيط ضده.",
    },
    phases: [
      {
        id: "before",
        label: { en: "The half hour before a prayer", ar: "نصف الساعة قبل الصلاة" },
        body: {
          en: "Pedestrian movement towards the mosque is at its heaviest and vehicle access nearby is at its most managed. A pickup set for this window is the one most likely to need a different meeting point.",
          ar: "تبلغ حركة المشاة نحو المسجد ذروتها، ويكون تنظيم حركة المركبات قربه في أشدّه. والاستقبال المحدَّد في هذه الفترة أكثر ما يحتاج إلى نقطة لقاء مختلفة.",
        },
      },
      {
        id: "during",
        label: { en: "During the prayer", ar: "أثناء الصلاة" },
        body: {
          en: "The streets are quiet, but a driver waiting through it is waiting, and a passenger praying is not at the kerb. Neither is a problem if we know in advance which is happening.",
          ar: "تهدأ الشوارع، لكن السائق المنتظر منتظر، والراكب المصلّي ليس عند الرصيف. وليس في أيٍّ من ذلك إشكال إن عرفنا مسبقًا أيّهما يجري.",
        },
      },
      {
        id: "after",
        label: { en: "The half hour after", ar: "نصف الساعة بعدها" },
        body: {
          en: "The heaviest outflow of the cycle, in every direction at once. For an airport run with a fixed check-in, this is the window worth leaving a margin around.",
          ar: "أكثف تدفّق في الدورة، في كل اتجاه دفعةً واحدة. وللرحلة إلى المطار بموعد إنهاء إجراءات ثابت، هذه هي الفترة التي يُستحسن ترك هامش حولها.",
        },
      },
    ],
    note: {
      en: "The exact pickup and drop-off point depends on the hotel and the traffic arrangements on the day, and it is confirmed for each journey. We do not promise vehicle access to the mosque grounds, pedestrian areas or any hotel forecourt.",
      ar: "ويعتمد مكان الاستقبال والنزول تحديدًا على الفندق والترتيبات المرورية يومها، ويُؤكَّد لكل رحلة. ولا نَعِد بوصول المركبات إلى ساحات المسجد أو مناطق المشاة أو مدخل أي فندق.",
    },
    honest: {
      en: "We do not publish a prayer timetable here. It moves through the year and it is published far better elsewhere — tell us the hour you have in mind and we will say plainly whether it is a comfortable one for the journey you want.",
      ar: "ولا ننشر هنا جدول الصلاة. فهو يتغيّر على مدار السنة ويُنشَر في مواضع أوثق — أخبرنا بالساعة التي تتصوّرها ونقول لك بصراحة هل هي مريحة للرحلة التي تريدها.",
    },
  },

  arrivals: {
    heading: { en: "Arriving in Madinah", ar: "الوصول إلى المدينة المنورة" },
    lead: {
      en: "Unlike Makkah, Madinah has its own airport — so most hotel transfers here are a short local journey rather than the end of a long one.",
      ar: "خلافًا لمكة المكرمة، للمدينة المنورة مطارها — فمعظم رحلات النقل إلى الفنادق هنا رحلة محلية قصيرة لا نهاية رحلة طويلة.",
    },
    sources: [
      {
        label: { en: "Prince Mohammad bin Abdulaziz Airport", ar: "مطار الأمير محمد بن عبدالعزيز" },
        detail: {
          en: "About 20 km from the Prophet's Mosque — around 25 minutes by published estimates, longer at busy times. Give the flight number so the pickup follows the flight rather than the clock.",
          ar: "على نحو 20 كم من المسجد النبوي — قرابة 25 دقيقة بحسب التقديرات المنشورة، وأطول في أوقات الزحام. اذكر رقم الرحلة ليتبع الاستقبال الرحلة لا الساعة.",
        },
        routeKey: "madinahAirport" as const,
      },
      {
        label: { en: "The Haramain station", ar: "محطة قطار الحرمين" },
        detail: {
          en: "About 7 km out, in Knowledge Economic City. Further from the centre than the station in Makkah, but a simpler run once you are in the car.",
          ar: "على نحو 7 كم، في مدينة المعرفة الاقتصادية. أبعد عن المركز من محطة مكة، لكن الطريق منها أيسر بعد ركوب السيارة.",
        },
        routeKey: "madinahStation" as const,
      },
      {
        label: { en: "From Makkah by road", ar: "من مكة المكرمة برًّا" },
        detail: {
          en: "The 440–450 km journey north, usually the second half of an Umrah trip. Quoted as an intercity journey ending at your hotel door where that is possible.",
          ar: "الرحلة شمالًا 440–450 كم، وهي عادةً النصف الثاني من رحلة عمرة. وتُسعَّر رحلةً بين المدن تنتهي عند باب فندقك حيث يتيسّر ذلك.",
        },
        routeKey: "makkahToMadinah" as const,
      },
    ],
  },

  planning: {
    heading: { en: "What makes a Madinah transfer go smoothly", ar: "ما يجعل النقل في المدينة ميسورًا" },
    lead: {
      en: "The journeys are short. Almost everything that goes wrong on one is a timing or a meeting-point problem, and both are solved in the enquiry.",
      ar: "الرحلات قصيرة. وكل ما يعترضها تقريبًا مشكلة توقيت أو نقطة لقاء، وكلتاهما تُحلّان في الطلب.",
    },
    items: [
      {
        label: { en: "The hotel's full name", ar: "اسم الفندق كاملًا" },
        body: {
          en: "The central area holds a great many hotels within a few streets of each other, and several share a brand. The full name settles which door we are talking about.",
          ar: "تضمّ المنطقة المركزية فنادق كثيرة في شوارع متجاورة، ويشترك عدد منها في اسم تجاري. والاسم الكامل يحسم أي باب نقصد.",
        },
      },
      {
        label: { en: "The time, and what fixes it", ar: "الوقت، وما الذي يثبّته" },
        body: {
          en: "A flight, a train, a checkout — or a prayer you intend to pray first. All four are good reasons; they just produce different plans.",
          ar: "رحلة طيران، أو قطار، أو موعد مغادرة — أو صلاة تنوي أداءها أولًا. وكلها أسباب وجيهة؛ غير أنها تنتج خططًا مختلفة.",
        },
      },
      {
        label: { en: "Passengers and luggage", ar: "الركاب والأمتعة" },
        body: {
          en: "Short journey, same arithmetic: the bags decide the vehicle as much as the people do.",
          ar: "رحلة قصيرة والحساب نفسه: فالحقائب تحدّد المركبة كما يحدّدها الركاب.",
        },
      },
      {
        label: { en: "Anyone who should not be walking far", ar: "من ينبغي ألا يمشي بعيدًا" },
        body: {
          en: "If the meeting point has to be moved on the day, knowing this in advance is what decides where it moves to.",
          ar: "فإن لزم تغيير نقطة اللقاء في حينه، فمعرفة ذلك مسبقًا هي ما يحدّد إلى أين تنتقل.",
        },
      },
    ],
  },

  moving: {
    heading: { en: "Changing hotels, and going on to Makkah", ar: "تغيير الفندق، والمضي إلى مكة" },
    body: {
      en: "Hotel-to-hotel moves inside the central area are short and common, and they are quoted like any other journey — name both hotels and say how much luggage is moving. The more frequent request, though, is the onward one: a pickup from your Madinah hotel for the road south to Makkah, often with the bags for the whole trip. That is quoted as an intercity journey rather than a hotel transfer, and it is worth booking together with the hotel leg so the timing of the two is planned once rather than twice.",
      ar: "الانتقال بين فنادق المنطقة المركزية قصير وشائع، ويُسعَّر كأي رحلة أخرى — اذكر اسم الفندقين وحجم الأمتعة المنقولة. غير أن الطلب الأكثر ورودًا هو المضيّ قدمًا: استقبال من فندقك في المدينة للطريق جنوبًا إلى مكة، وغالبًا بأمتعة الرحلة كلها. ويُسعَّر ذلك رحلةً بين المدن لا نقلًا إلى فندق، ويُستحسن حجزه مع مرحلة الفندق ليُخطَّط توقيتهما مرة واحدة لا مرتين.",
    },
  },

  vehicles: {
    heading: { en: "Which vehicle", ar: "أي مركبة" },
    lead: {
      en: "Chosen for the party and the luggage. On a short central-area run the deciding factor is usually the suitcases rather than the seats — most families are moving a trip's worth of bags, not a day's.",
      ar: "تُختار للمجموعة وللأمتعة. وفي رحلة قصيرة داخل المنطقة المركزية يكون الفاصل عادةً الحقائب لا المقاعد — فمعظم العائلات تنقل أمتعة رحلة كاملة لا أمتعة يوم.",
    },
    note: {
      en: "Parties larger than one vehicle's bracket travel as more than one car, subject to availability. Which category suits the journey and the meeting point is confirmed with the quotation.",
      ar: "والمجموعات التي تتجاوز سعة مركبة واحدة تسافر بأكثر من سيارة، رهنًا بالتوافر. وتُؤكَّد الفئة المناسبة للرحلة ولنقطة اللقاء مع عرض السعر.",
    },
  },

  faqHeading: { en: "Common questions", ar: "أسئلة متكررة" },

  faqs: [
    {
      question: {
        en: "Can the car stop at our hotel entrance?",
        ar: "هل تقف السيارة عند مدخل فندقنا؟",
      },
      answer: {
        en: "Often, but it depends on the hotel and on the traffic arrangements that day — vehicle movement in the central area is managed, particularly around prayer times and in busy seasons. We confirm the pickup and drop-off point for each journey, and we do not promise access to the mosque grounds, pedestrian areas or any hotel forecourt.",
        ar: "غالبًا، لكن ذلك يعتمد على الفندق وعلى الترتيبات المرورية ذلك اليوم — فحركة المركبات في المنطقة المركزية منظَّمة، خصوصًا قرب أوقات الصلاة وفي المواسم المزدحمة. ونؤكّد نقطة الاستقبال والنزول لكل رحلة، ولا نَعِد بالوصول إلى ساحات المسجد أو مناطق المشاة أو مدخل أي فندق.",
      },
    },
    {
      question: {
        en: "What time should we book to avoid the crowds?",
        ar: "في أي وقت نحجز لتفادي الزحام؟",
      },
      answer: {
        en: "Tell us the window you are working with and we will give you a straight answer for that day. As a rule the half hour either side of a prayer is the busiest around the central area, and a journey with a fixed end — a flight, a train — is better given a margin than squeezed against one.",
        ar: "أخبرنا بالمدى الزمني المتاح لك ونعطيك جوابًا صريحًا لذلك اليوم. والقاعدة أن نصف الساعة قبل الصلاة وبعدها أكثف ما يكون حول المنطقة المركزية، والرحلة ذات النهاية الثابتة — طيران أو قطار — يُستحسن منحها هامشًا لا حشرها.",
      },
    },
    {
      question: {
        en: "How far is the airport from the central area?",
        ar: "كم يبعد المطار عن المنطقة المركزية؟",
      },
      answer: {
        en: "About 20 km from the Prophet's Mosque, around 25 minutes by published estimates and longer when the roads are busy. Give us the flight number rather than a clock time and the pickup is set from the flight itself.",
        ar: "نحو 20 كم من المسجد النبوي، قرابة 25 دقيقة بحسب التقديرات المنشورة، وأطول حين تزدحم الطرق. أعطنا رقم الرحلة بدل الساعة ليُضبط الاستقبال على الرحلة نفسها.",
      },
    },
    {
      question: {
        en: "Is the station closer than the airport?",
        ar: "هل المحطة أقرب من المطار؟",
      },
      answer: {
        en: "Yes — the Haramain station is about 7 km from the Prophet's Mosque against the airport's 20. It sits in Knowledge Economic City, and the road leg from it is short and straightforward. It is further out than Makkah's station, which is about 3 km from the Grand Mosque.",
        ar: "نعم — فمحطة قطار الحرمين على نحو 7 كم من المسجد النبوي مقابل 20 للمطار. وتقع في مدينة المعرفة الاقتصادية، والمرحلة البرية منها قصيرة ميسورة. وهي أبعد من محطة مكة التي تبعد نحو 3 كم عن المسجد الحرام.",
      },
    },
    {
      question: {
        en: "Can non-Muslims travel to a Madinah hotel?",
        ar: "هل يسافر غير المسلمين إلى فندق في المدينة المنورة؟",
      },
      answer: {
        en: "Madinah welcomes visitors from around the world, and access to certain sacred areas — including Al Masjid an Nabawi — is restricted to Muslims. That is a different rule from Makkah's, which restricts entry to the city itself. We arrange the road journey; where you may then go is set by those rules rather than by us.",
        ar: "ترحّب المدينة المنورة بالزوار من أنحاء العالم، والدخول إلى مواضع مقدّسة بعينها — ومنها المسجد النبوي — مقصور على المسلمين. وهي قاعدة تختلف عن قاعدة مكة التي تقصر دخول المدينة نفسها. ونحن نرتّب الرحلة البرية؛ أما إلى أين تمضي بعدها فتحدّده تلك الأنظمة لا نحن.",
      },
    },
    {
      question: {
        en: "Can you pick us up for the road to Makkah?",
        ar: "هل تستقبلوننا للطريق إلى مكة المكرمة؟",
      },
      answer: {
        en: "Yes, and it is the most common onward request from a Madinah hotel. It is quoted as an intercity journey of roughly 440–450 km rather than as a hotel transfer. Entry to Makkah is restricted to Muslims, and we only accept journeys there for passengers who may legally enter on the travel date.",
        ar: "نعم، وهو أكثر طلبات المضيّ ورودًا من فندق في المدينة. ويُسعَّر رحلةً بين المدن نحو 440–450 كم لا نقلًا إلى فندق. ودخول مكة المكرمة مقصور على المسلمين، ولا نقبل رحلات إليها إلا لركاب يحق لهم دخولها نظامًا في تاريخ الرحلة.",
      },
    },
    {
      question: {
        en: "How do we get a price for a hotel journey?",
        ar: "كيف نحصل على سعر لرحلة من الفندق؟",
      },
      answer: {
        en: "Send the hotel name, where you are coming from, the date and time, and how many passengers and suitcases. You receive a written quotation for that journey, and nothing is confirmed until you accept it — the form sends an enquiry, not a booking.",
        ar: "أرسل اسم الفندق، ومن أين تأتي، والتاريخ والوقت، وعدد الركاب والحقائب. تصلك عرض سعر مكتوب لتلك الرحلة، ولا يُؤكَّد شيء حتى تقبله — فالنموذج يرسل طلبًا لا حجزًا.",
      },
    },
  ] satisfies ClusterFaq[],

  cta: {
    eyebrow: { en: "Short journey, right timing", ar: "رحلة قصيرة، وتوقيت صحيح" },
    heading: { en: "Tell us the hotel and the hour", ar: "أخبرنا بالفندق والساعة" },
    body: {
      en: "Send the hotel name, where you are travelling from, the date and the time you have in mind, and how many of you there are with how many bags. We will tell you honestly whether that hour works and come back with a written quotation.",
      ar: "أرسل اسم الفندق، ومن أين ستأتي، والتاريخ والوقت الذي تتصوّره، وعددكم وعدد حقائبكم. سنخبرك بصراحة هل تصلح تلك الساعة، ونعود إليك بعرض سعر مكتوب.",
    },
    button: { en: "Request a hotel transfer quote", ar: "اطلب عرض سعر للنقل إلى الفندق" },
  },

  whatsappMessage: {
    en: "Hello, I would like a quotation for a hotel transfer in Madinah.",
    ar: "السلام عليكم، أرغب في عرض سعر للنقل إلى فندق في المدينة المنورة.",
  },
  whatsappCta: { en: "Ask on WhatsApp", ar: "اسأل عبر واتساب" },

  relatedHeading: { en: "Related pages", ar: "صفحات ذات صلة" },

  related: [
    {
      routeKey: "madinah",
      label: { en: "Madinah transfers", ar: "خدمات النقل في المدينة المنورة" },
      note: {
        en: "The city hub: arrivals, the central area, Ziyarat and the roads onward.",
        ar: "مركز المدينة: الوصول، والمنطقة المركزية، والزيارة، والطرق إلى خارجها.",
      },
    },
    {
      routeKey: "madinahAirport",
      label: { en: "Madinah airport transfers", ar: "النقل من مطار المدينة المنورة" },
      note: {
        en: "The 20 km run in from the airport, matched to your flight rather than the clock.",
        ar: "الطريق 20 كم من المطار، مضبوطًا على رحلتك لا على الساعة.",
      },
    },
    {
      routeKey: "madinahStation",
      label: { en: "Madinah Haramain station", ar: "محطة قطار الحرمين في المدينة" },
      note: {
        en: "The shorter arrival, from Knowledge Economic City about 7 km out.",
        ar: "الوصول الأقصر، من مدينة المعرفة الاقتصادية على نحو 7 كم.",
      },
    },
    {
      routeKey: "makkahToMadinah",
      label: { en: "Makkah to Madinah", ar: "من مكة المكرمة إلى المدينة المنورة" },
      note: {
        en: "The road between the two holy cities, in both directions, with the train compared honestly.",
        ar: "الطريق بين الحرمين في الاتجاهين، مع مقارنة صادقة بالقطار.",
      },
    },
    {
      routeKey: "madinahZiyarat",
      label: { en: "Madinah Ziyarat transfers", ar: "النقل للزيارة في المدينة المنورة" },
      note: {
        en: "Quba, Uhud and the rest, arranged as one journey rather than several.",
        ar: "قباء وأحد وسائرها، تُرتَّب رحلةً واحدة لا رحلات.",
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
  ] satisfies RelatedLink[],
};
