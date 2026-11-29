import type { SiteImageKey } from "@/lib/site-images";
import type { ClusterFaq, RelatedLink } from "@/lib/content/riyadh/types";

/**
 * Makkah Haramain station transfers.
 *
 * ## The idea
 *
 * The station at al-Rusaifa is about 3 km from the Grand Mosque — closer to
 * the centre than Madinah's station is to the Prophet's Mosque, and far
 * closer than any airport. On paper it is the easiest arrival in the country.
 *
 * In practice the short distance is the whole point of the page, because the
 * difficulty is not the 3 km: it is what happens at the end of them. Vehicle
 * movement around the Grand Mosque is controlled and differs by hotel, so a
 * train arrival hands straight over to the access question the Makkah hotel
 * page exists to answer. This page's job is to make that handover explicit
 * rather than let someone discover it with luggage on a platform.
 *
 * Its sibling page in Madinah is built the other way round: there the station
 * is further out but the run is simple, so that page leads on departures and
 * the risk of missing a train. Arrivals here, departures there. No shared
 * paragraphs.
 *
 * ## Sourced facts, reused rather than reinvented
 *
 * ~3 km from the Grand Mosque, in al-Rusaifa; the line connects Jeddah, King
 * Abdulaziz airport, King Abdullah Economic City and Madinah; published
 * Makkah–Madinah figures run about 2¼ to 2¾ hours. All of this is already
 * published on the Makkah hub and is repeated here in the same terms.
 *
 * ## What is withheld
 *
 * No timetable, no fares, no platform or gate detail, no claim about how long
 * the road leg takes. The railway is run by Saudi Arabia Railways, an
 * independent operator — we provide the road leg, not the rail ticket, and
 * the page says so.
 */

export const makkahStation = {
  routeKey: "makkahStation" as const,
  imageKey: "makkah-haramain-train" as SiteImageKey,

  seo: {
    title: {
      en: "Makkah Haramain Station Transfers | Station to Hotel",
      ar: "النقل من محطة قطار الحرمين في مكة | من المحطة إلى الفندق",
    },
    description: {
      en: "Private transfers between Makkah's Haramain station at al-Rusaifa and your hotel — about 3 km. Give us your train and we set the pickup from it. Written quotation first.",
      ar: "نقل خاص بين محطة قطار الحرمين في الرصيفة بمكة وفندقك — نحو 3 كم. أعطنا رقم القطار ونضبط الاستقبال عليه. عرض سعر مكتوب أولًا.",
    },
  },

  crumbLabel: { en: "Makkah Haramain station", ar: "محطة قطار الحرمين بمكة" },
  eyebrow: { en: "Makkah · Haramain station", ar: "مكة المكرمة · محطة الحرمين" },

  title: {
    en: "Makkah Haramain station transfers",
    ar: "النقل من محطة قطار الحرمين في مكة المكرمة",
  },

  standfirst: {
    en: "The station sits in al-Rusaifa, about three kilometres from the Grand Mosque — the shortest arrival into Makkah there is. The three kilometres are easy. What is worth arranging in advance is the end of them, because how close a car may get to your hotel is not the same for every hotel.",
    ar: "تقع المحطة في الرصيفة، على نحو ثلاثة كيلومترات من المسجد الحرام — وهو أقصر وصول إلى مكة المكرمة. والكيلومترات الثلاثة يسيرة. أما ما يستحق الترتيب مسبقًا فنهايتها، لأن مدى اقتراب السيارة من فندقك ليس واحدًا لكل فندق.",
  },

  primaryCta: { en: "Request a station transfer quote", ar: "اطلب عرض سعر للنقل من المحطة" },
  secondaryCta: { en: "What to send us", ar: "ما ترسله إلينا" },

  access: {
    en: "Entry to Makkah is restricted to Muslims, and further restrictions are announced around the Hajj season. We only accept journeys into Makkah for passengers who may legally enter on the travel date.",
    ar: "دخول مكة المكرمة مقصور على المسلمين، وتُعلَن حول موسم الحج قيود إضافية. ولا نقبل رحلات إلى مكة إلا لركاب يحق لهم دخولها نظامًا في تاريخ الرحلة.",
  },

  station: {
    heading: { en: "Where the station is", ar: "أين تقع المحطة" },
    paragraphs: [
      {
        en: "Makkah's Haramain station is in al-Rusaifa, about 3 km from the Grand Mosque. The line connects it with Jeddah, King Abdulaziz airport, King Abdullah Economic City and Madinah — published figures for the Madinah journey range from about two and a quarter to two and three-quarter hours.",
        ar: "محطة قطار الحرمين في مكة بالرصيفة، على نحو 3 كم من المسجد الحرام. ويربطها الخط بجدة ومطار الملك عبدالعزيز ومدينة الملك عبدالله الاقتصادية والمدينة المنورة — وتتراوح الأرقام المنشورة لرحلة المدينة بين نحو ساعتين وربع وساعتين وثلاثة أرباع.",
      },
      {
        en: "The railway is run by Saudi Arabia Railways, an independent operator. We provide the road leg at either end — not the rail ticket, the timetable or anything that happens on the platform.",
        ar: "ويشغّل السكة الخطوط الحديدية السعودية، وهي جهة مستقلة. ونحن نوفّر المرحلة البرية في الطرفين — لا تذكرة القطار ولا الجدول ولا ما يجري على الرصيف.",
      },
    ],
  },

  /** The spine: a short drive that ends in the city's access question. */
  handover: {
    heading: {
      en: "Three kilometres, and then the part that varies",
      ar: "ثلاثة كيلومترات، ثم الجزء المتغيّر",
    },
    lead: {
      en: "A train arrival in Makkah is unusual in that the drive is trivial and the arrival is not. Vehicle movement around the Grand Mosque is controlled, so the journey ends in one of two ways.",
      ar: "الوصول بالقطار إلى مكة المكرمة غير معتاد في أن القيادة فيه يسيرة والوصول ليس كذلك. فحركة المركبات حول المسجد الحرام منظَّمة، لذا تنتهي الرحلة بإحدى طريقتين.",
    },
    points: [
      {
        en: "Some hotels allow vehicles to reach their entrance, and the car takes you and the luggage to the door.",
        ar: "بعض الفنادق تسمح بوصول المركبات إلى مدخلها، فتوصلك السيارة بأمتعتك إلى الباب.",
      },
      {
        en: "Others are reached on foot from the nearest point vehicles are permitted, so drop-off happens there and the last stretch is walked.",
        ar: "وأخرى تُبلغ مشيًا من أقرب نقطة يُسمح للمركبات بالوصول إليها، فيكون النزول هناك ويُقطَع آخر الطريق مشيًا.",
      },
      {
        en: "Which applies depends on the hotel and the restrictions in force at the time, and it is confirmed when the journey is arranged — for the arrival and for the return pickup alike.",
        ar: "وأيّهما ينطبق يعتمد على الفندق وعلى القيود السارية حينها، ويُؤكَّد عند ترتيب الرحلة — للوصول ولاستقبال العودة على حد سواء.",
      },
    ],
    note: {
      en: "This is why we ask for the hotel name rather than a district. Three kilometres in a car and two hundred metres on foot with four suitcases are very different arrivals, and the second one is much better known about beforehand.",
      ar: "ولهذا نسأل عن اسم الفندق لا عن اسم الحي. فثلاثة كيلومترات بالسيارة ومئتا متر مشيًا بأربع حقائب وصولان مختلفان جدًّا، ومعرفة الثاني مسبقًا خير بكثير.",
    },
  },

  directions: {
    heading: { en: "Both directions", ar: "الاتجاهان" },
    items: [
      {
        label: { en: "Train in, hotel after", ar: "قطار إلى المحطة، ثم الفندق" },
        body: {
          en: "Send the train and its arrival time, the hotel name, and how many passengers and suitcases. The pickup is set from the train rather than a clock time you guessed at.",
          ar: "أرسل رقم القطار وموعد وصوله، واسم الفندق، وعدد الركاب والحقائب. ويُضبط الاستقبال على القطار لا على ساعة خمّنتها.",
        },
      },
      {
        label: { en: "Hotel first, train after", ar: "الفندق أولًا، ثم القطار" },
        body: {
          en: "Give us the departure time and we set the hotel pickup back from it. Departures are the direction worth leaving margin on: the train runs to its own timetable and will not wait for traffic.",
          ar: "أعطنا موعد المغادرة ونحدّد استقبال الفندق رجوعًا منه. والمغادرة هي الاتجاه الذي يستحق هامشًا: فالقطار يسير وفق جدوله ولا ينتظر الزحام.",
        },
      },
    ],
  },

  checklist: {
    heading: { en: "What to send us", ar: "ما ترسله إلينا" },
    items: [
      {
        en: "The train number and its time — arrival for a pickup, departure for a drop-off.",
        ar: "رقم القطار وموعده — الوصول للاستقبال، والمغادرة للتوصيل.",
      },
      {
        en: "The hotel's full name, not the district. It is what decides where the car can stop.",
        ar: "اسم الفندق كاملًا لا اسم الحي. فهو ما يحدّد أين تقف السيارة.",
      },
      {
        en: "How many passengers, and how many suitcases between them.",
        ar: "عدد الركاب، وعدد الحقائب بينهم.",
      },
      {
        en: "Anyone who should not be walking far, or carrying anything.",
        ar: "من ينبغي ألا يمشي بعيدًا أو يحمل شيئًا.",
      },
      {
        en: "Whether you want the return leg quoted at the same time.",
        ar: "هل تريد تسعير رحلة العودة في الوقت نفسه.",
      },
    ],
  },

  faqHeading: { en: "Common questions", ar: "أسئلة متكررة" },

  faqs: [
    {
      question: {
        en: "How far is Makkah's station from the Haram?",
        ar: "كم تبعد محطة مكة عن الحرم؟",
      },
      answer: {
        en: "About 3 km. The station is in al-Rusaifa, and the last stretch to a hotel is by road — tell us the train and the hotel and we quote that leg. It is the closest station to a city centre on the line.",
        ar: "نحو 3 كم. فالمحطة في الرصيفة، وآخر الطريق إلى الفندق برًّا — أخبرنا بالقطار والفندق ونسعّر تلك المرحلة. وهي أقرب محطة إلى وسط مدينة على الخط.",
      },
    },
    {
      question: {
        en: "Do you sell the train tickets as well?",
        ar: "هل تبيعون تذاكر القطار أيضًا؟",
      },
      answer: {
        en: "No. The Haramain railway is run by Saudi Arabia Railways, an independent operator, and tickets, timetables and anything on the platform are theirs. We arrange the road journey at either end of your train.",
        ar: "لا. فقطار الحرمين تشغّله الخطوط الحديدية السعودية، وهي جهة مستقلة، والتذاكر والجداول وكل ما على الرصيف شأنها. ونحن نرتّب الرحلة البرية في طرفَي قطارك.",
      },
    },
    {
      question: {
        en: "How early should the hotel pickup be for a departure?",
        ar: "متى يكون استقبال الفندق للمغادرة؟",
      },
      answer: {
        en: "Give us the train time and we will propose one, with the reasoning. We do not publish a fixed number of minutes, because the sensible margin depends on the hotel, where the car can collect you from, the time of day and the season. What we will not do is cut it fine.",
        ar: "أعطنا موعد القطار ونقترح موعدًا مع تعليله. ولا ننشر عددًا ثابتًا من الدقائق، لأن الهامش المعقول يعتمد على الفندق، ومن أين تستطيع السيارة استقبالك، ووقت اليوم، والموسم. وما لن نفعله هو تضييق الهامش.",
      },
    },
    {
      question: {
        en: "Which cities does the line reach from here?",
        ar: "أي المدن يبلغها الخط من هنا؟",
      },
      answer: {
        en: "Jeddah, King Abdulaziz airport, King Abdullah Economic City and Madinah. Published figures for Makkah to Madinah range from about two and a quarter to two and three-quarter hours. If you would rather make that journey by road, it is around 440–450 km and has a page of its own.",
        ar: "جدة، ومطار الملك عبدالعزيز، ومدينة الملك عبدالله الاقتصادية، والمدينة المنورة. وتتراوح الأرقام المنشورة من مكة إلى المدينة بين نحو ساعتين وربع وساعتين وثلاثة أرباع. وإن فضّلت تلك الرحلة برًّا فهي نحو 440–450 كم ولها صفحتها الخاصة.",
      },
    },
    {
      question: {
        en: "Can you meet us inside the station?",
        ar: "هل تقابلوننا داخل المحطة؟",
      },
      answer: {
        en: "The meeting point is agreed when the journey is arranged and confirmed before the day, and it follows the station's own arrangements rather than ours. Tell us if anyone in the party would struggle to reach a vehicle pickup area unaided and we plan around that.",
        ar: "يُتفق على نقطة اللقاء عند ترتيب الرحلة وتُؤكَّد قبل اليوم، وهي تتبع ترتيبات المحطة نفسها لا ترتيباتنا. وأخبرنا إن كان في المجموعة من يشقّ عليه بلوغ موضع استقبال المركبات وحده، فنخطّط لذلك.",
      },
    },
    {
      question: {
        en: "Is the train better than the car to Madinah?",
        ar: "أيّهما أفضل إلى المدينة: القطار أم السيارة؟",
      },
      answer: {
        en: "For one or two people travelling light, usually yes — published figures put it at about two and a quarter to two and three-quarter hours. The car suits families, real luggage and door-to-door plans, and it does not require getting to and from two stations. Our Makkah to Madinah page compares the two honestly.",
        ar: "لمسافر أو مسافرَين بأمتعة خفيفة، نعم عادةً — فالأرقام المنشورة تضعه بين نحو ساعتين وربع وساعتين وثلاثة أرباع. أما السيارة فتناسب العائلات والأمتعة الحقيقية والخطط من الباب إلى الباب، ولا تتطلب الوصول إلى محطتين والخروج منهما. وتقارن صفحة «من مكة إلى المدينة» بينهما بصدق.",
      },
    },
  ] satisfies ClusterFaq[],

  cta: {
    eyebrow: { en: "Train in, car on", ar: "قطار ثم سيارة" },
    heading: { en: "Send us the train and the hotel", ar: "أرسل لنا القطار والفندق" },
    body: {
      en: "Give us the train number and time, the hotel name, and how many of you there are with how many bags. We will confirm how the drop-off works at that hotel and reply with a written quotation.",
      ar: "أعطنا رقم القطار وموعده، واسم الفندق، وعددكم وعدد حقائبكم. سنؤكّد كيف يتم النزول عند ذلك الفندق ونرد بعرض سعر مكتوب.",
    },
    button: { en: "Request a station transfer quote", ar: "اطلب عرض سعر للنقل من المحطة" },
  },

  whatsappMessage: {
    en: "Hello, I would like a quotation for a transfer from Makkah Haramain station.",
    ar: "السلام عليكم، أرغب في عرض سعر للنقل من محطة قطار الحرمين في مكة المكرمة.",
  },
  whatsappCta: { en: "Ask on WhatsApp", ar: "اسأل عبر واتساب" },

  relatedHeading: { en: "Related pages", ar: "صفحات ذات صلة" },

  related: [
    {
      routeKey: "makkahHotelTransfers",
      label: { en: "Makkah hotel transfers", ar: "النقل إلى فنادق مكة" },
      note: {
        en: "The access question in full: where a car may stop, and what that means for your luggage.",
        ar: "مسألة الوصول كاملةً: أين تقف السيارة، وما يعنيه ذلك لأمتعتك.",
      },
    },
    {
      routeKey: "makkah",
      label: { en: "Makkah transfers", ar: "خدمات النقل في مكة المكرمة" },
      note: {
        en: "The city hub: the three ways into Makkah, journeys inside it, and the roads onward.",
        ar: "مركز المدينة: ثلاث طرق للوصول إلى مكة، والتنقل داخلها، والطرق إلى خارجها.",
      },
    },
    {
      routeKey: "madinahStation",
      label: { en: "Madinah Haramain station", ar: "محطة قطار الحرمين في المدينة" },
      note: {
        en: "The other end of the line, about 7 km out in Knowledge Economic City.",
        ar: "الطرف الآخر من الخط، على نحو 7 كم في مدينة المعرفة الاقتصادية.",
      },
    },
    {
      routeKey: "makkahToMadinah",
      label: { en: "Makkah to Madinah by road", ar: "من مكة إلى المدينة برًّا" },
      note: {
        en: "The 440–450 km alternative, compared honestly against the train.",
        ar: "البديل 440–450 كم، مقارَنًا بصدق بالقطار.",
      },
    },
    {
      routeKey: "jeddahStation",
      label: { en: "Jeddah Haramain station", ar: "محطة قطار الحرمين في جدة" },
      note: {
        en: "The other end of most Makkah train journeys, including the airport station.",
        ar: "الطرف الآخر لمعظم رحلات القطار إلى مكة، ومنه محطة المطار.",
      },
    },
  ] satisfies RelatedLink[],
};
