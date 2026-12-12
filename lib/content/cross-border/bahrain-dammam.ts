import type { Bilingual } from "@/lib/i18n/config";
import type { RouteKey } from "@/lib/i18n/routes";
import type { SiteImageKey } from "@/lib/site-images";
import type { ClusterFaq, RelatedLink } from "@/lib/content/riyadh/types";
import type { RateKey } from "@/lib/content/long-haul/fares";

/**
 * Bahrain to Dammam — the return leg of `dammam-bahrain.ts`.
 *
 * ## Why it is not a mirror of the outbound page
 *
 * Because the journey is not symmetrical, even though the price is. The
 * rate card marks this row `⇄`, so both directions cost the same and both
 * pages read one record. Everything else differs:
 *
 * - **Going out**, Dammam is a starting point and Bahrain is the
 *   destination. The outbound page is organised around *why* you cross —
 *   the weekend, the flight, the business day, the shopping.
 * - **Coming back**, Dammam is very often not the destination at all. It is
 *   where Saudi Arabia starts. People crossing this way are heading for a
 *   flight at King Fahd International, or Al Khobar, or Jubail, or on to
 *   Riyadh four hours further. The causeway is the first fifth of the day.
 *
 * So this page's organising element is **the onward leg** — an arrivals
 * board of where the car actually ends up — rather than the outbound page's
 * clock. Repeating the occasions list here would have produced two pages
 * answering the same question, which is how a cluster starts competing with
 * itself.
 *
 * ## Entity grounding
 *
 * The named places are real and checkable: the King Fahd Causeway, Manama,
 * Muharraq, Dammam, King Fahd International Airport (DMM), Al Khobar,
 * Dhahran, Jubail, Al Ahsa, Riyadh. They are emitted as `Place` entities in
 * the page's JSON-LD and linked internally wherever a page for them exists,
 * so the same entity is named consistently in prose, in markup and in the
 * link graph.
 */
export type BahrainDammamPage = {
  routeKey: RouteKey;
  reverseRouteKey: RouteKey;
  rateKey: RateKey;
  heroImageKey: SiteImageKey;
  bandImageKey: SiteImageKey;
  seo: { title: Bilingual<string>; description: Bilingual<string> };
  crumbLabel: Bilingual<string>;

  hero: {
    eyebrow: Bilingual<string>;
    h1: Bilingual<string>;
    lead: Bilingual<string>;
    priceNote: Bilingual<string>;
    figures: { value: Bilingual<string>; label: Bilingual<string> }[];
  };

  /** What is actually different about travelling this way. */
  direction: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    paragraphs: Bilingual<string>[];
  };

  /** The signature section: where the car ends up. */
  onward: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    items: {
      name: Bilingual<string>;
      meta: Bilingual<string>;
      body: Bilingual<string>;
      routeKey?: RouteKey;
    }[];
    footnote: Bilingual<string>;
  };

  /** Pickup inside Bahrain. */
  pickup: {
    heading: Bilingual<string>;
    paragraphs: Bilingual<string>[];
  };

  border: {
    heading: Bilingual<string>;
    paragraphs: Bilingual<string>[];
    guideNote: Bilingual<string>;
    guideRouteKey: RouteKey;
  };

  faqs: ClusterFaq[];

  cta: {
    eyebrow: Bilingual<string>;
    heading: Bilingual<string>;
    body: Bilingual<string>;
    button: Bilingual<string>;
  };

  related: RelatedLink[];
};

export const bahrainToDammam: BahrainDammamPage = {
  routeKey: "bahrainToDammam",
  reverseRouteKey: "dammamToBahrain",
  // The card marks row 39 as ⇄, so the return leg reads the same record.
  rateKey: "dammamBahrain",
  heroImageKey: "svc-border",
  bandImageKey: "dest-dammam",

  seo: {
    title: {
      en: "Bahrain to Dammam Private Car | From 500 SAR",
      ar: "سيارة خاصة من البحرين إلى الدمام | من 500 ريال",
    },
    description: {
      en: "Private car and driver from Manama or Bahrain Airport across the King Fahd Causeway to Dammam, King Fahd International Airport, Al Khobar or onward. About 80 km, an hour of driving. From 500 SAR per vehicle, one way.",
      ar: "سيارة خاصة وسائق من المنامة أو مطار البحرين عبر جسر الملك فهد إلى الدمام أو مطار الملك فهد الدولي أو الخبر أو ما بعدها. نحو 80 كم وساعة قيادة. من 500 ريال للمركبة ذهابًا.",
    },
  },
  crumbLabel: { en: "Bahrain to Dammam", ar: "من البحرين إلى الدمام" },

  hero: {
    eyebrow: {
      en: "Cross-border · Bahrain → Saudi Arabia",
      ar: "عبر الحدود · البحرين ← السعودية",
    },
    h1: {
      en: "Private car from Bahrain to Dammam",
      ar: "سيارة خاصة من البحرين إلى الدمام",
    },
    lead: {
      en: "The same eighty kilometres as the outbound run, at the same price, and almost never the same day. Going this way, Dammam is usually where Saudi Arabia starts rather than where you are going — so the question worth settling first is not the crossing, it is what happens after it.",
      ar: "الثمانون كيلومترًا نفسها كرحلة الذهاب، وبالسعر نفسه، وقلّما يكون اليوم نفسه. فحين تمضي في هذا الاتجاه تكون الدمام غالبًا حيث تبدأ السعودية لا حيث تقصد — فالسؤال الأولى بالحسم ليس المعبر، بل ما يأتي بعده.",
    },
    priceNote: {
      en: "Per vehicle, one way. The rate card prices this crossing the same in both directions.",
      ar: "للمركبة، ذهابًا. وتُسعّر قائمة الأسعار هذا المعبر بالقيمة نفسها في الاتجاهين.",
    },
    figures: [
      {
        value: { en: "77–81 km", ar: "77–81 كم" },
        label: { en: "Manama to Dammam", ar: "من المنامة إلى الدمام" },
      },
      {
        value: { en: "1–1¼ hours", ar: "ساعة إلى ساعة وربع" },
        label: { en: "Driving, before the border", ar: "قيادة، قبل المعبر" },
      },
      {
        value: { en: "From 500 SAR", ar: "من 500 ريال" },
        label: { en: "Per vehicle, one way", ar: "للمركبة، ذهابًا" },
      },
    ],
  },

  direction: {
    heading: {
      en: "What changes when you travel this way",
      ar: "ما الذي يتغير حين تمضي في هذا الاتجاه",
    },
    lead: {
      en: "The road is identical and the price is identical. Three things are not.",
      ar: "الطريق واحد والسعر واحد. وثلاثة أمور ليست كذلك.",
    },
    paragraphs: [
      {
        en: "**The entry is into Saudi Arabia, and it is a different decision by a different authority.** Whatever let you into Bahrain says nothing about what lets you back into the Kingdom, and the two sets of rules do not mirror each other. They also differ between passengers sitting in the same car. Check them with the official authorities on both sides before you travel; we arrange the vehicle and nothing else.",
        ar: "**الدخول هنا إلى السعودية، وهو قرار آخر من جهة أخرى.** فما أدخلك البحرين لا يقول شيئًا عمّا يُدخلك المملكة ثانية، ولا تتطابق المجموعتان من الأنظمة. كما تختلفان بين ركاب يجلسون في السيارة نفسها. فتحقّق منهما لدى الجهات الرسمية في الجانبين قبل سفرك؛ فنحن نرتّب المركبة لا غير.",
      },
      {
        en: "**The journey usually does not end at the causeway.** Dammam is the first Saudi city you reach, but for a good share of this traffic it is a waypoint: a flight out of King Fahd International, a house in Al Khobar, a site in Jubail, or the four-hour run west to Riyadh. Say the real destination when you ask and it is quoted once, to that address, rather than as a crossing plus a mystery.",
        ar: "**والرحلة لا تنتهي عادةً عند الجسر.** فالدمام أول مدينة سعودية تبلغها، لكنها عند قسم غير قليل من هذه الحركة محطة عبور: رحلة من مطار الملك فهد الدولي، أو بيت في الخبر، أو موقع في الجبيل، أو الطريق الغربي إلى الرياض في أربع ساعات. فاذكر الوجهة الحقيقية حين تسأل ليُسعَّر الأمر مرة واحدة إلى ذلك العنوان، لا معبرًا يتبعه مجهول.",
      },
      {
        en: "**The timing pressure sits at the far end.** On the outbound leg a delay costs you an hour of your weekend. On this one it can cost you a flight, because the unpredictable part of the day — the border — now sits before the fixed part rather than after it. If you are connecting to anything with a departure time, that is the single most useful thing to tell us.",
        ar: "**وضغط التوقيت يقع في الطرف البعيد.** ففي رحلة الذهاب يكلّفك التأخير ساعة من عطلتك. أما هنا فقد يكلّفك رحلة جوية، لأن الجزء غير المتوقع من اليوم — المعبر — صار قبل الجزء الثابت لا بعده. فإن كنت متصلًا بشيء له موعد إقلاع فذلك أنفع ما تخبرنا به.",
      },
    ],
  },

  onward: {
    heading: {
      en: "Where this car actually takes you",
      ar: "إلى أين تأخذك هذه السيارة فعلًا",
    },
    lead: {
      en: "Every one of these starts with the same hour over the causeway and then keeps going. The price above is quoted to Dammam; anywhere further is reviewed on the extra distance and told to you before you accept it, never afterwards.",
      ar: "كلٌّ من هذه يبدأ بالساعة نفسها فوق الجسر ثم يواصل. والسعر أعلاه مُسعَّر إلى الدمام؛ وأما ما هو أبعد فيُراجَع بحسب الزيادة ويُقال لك قبل قبولك له، لا بعده.",
    },
    items: [
      {
        name: { en: "Dammam", ar: "الدمام" },
        meta: { en: "The quoted destination", ar: "الوجهة المُسعَّرة" },
        body: {
          en: "A hotel, a house or an office anywhere in the city. This is the address the 500 SAR is quoted to, and the shortest version of the journey.",
          ar: "فندق أو بيت أو مكتب في أي موضع من المدينة. وهذا هو العنوان الذي تُسعَّر إليه الخمسمائة ريال، وأقصر صور الرحلة.",
        },
        routeKey: "dammam",
      },
      {
        name: {
          en: "King Fahd International Airport",
          ar: "مطار الملك فهد الدولي",
        },
        meta: { en: "DMM · same price as the city", ar: "DMM · بسعر المدينة" },
        body: {
          en: "The card prices an airport at the same figure as its city, so a run to the DMM terminal costs no more than a run into Dammam. Give the flight number rather than a clock time and the car is set against the departure.",
          ar: "تُسعّر القائمة المطار بسعر مدينته، فالتنقل إلى صالة مطار الدمام لا يزيد على التنقل إلى الدمام. واذكر رقم الرحلة بدل الساعة ليُضبط موعد السيارة على الإقلاع.",
        },
        routeKey: "dammamAirport",
      },
      {
        name: { en: "Al Khobar and Dhahran", ar: "الخبر والظهران" },
        meta: { en: "Nearest to the causeway", ar: "الأقرب إلى الجسر" },
        body: {
          en: "Both sit closer to the crossing than Dammam does, and the rate card prices the three together rather than splitting them — so neither costs less. We would rather say that than let you expect a discount that is not there.",
          ar: "كلتاهما أقرب إلى المعبر من الدمام، وتُسعّر القائمة الثلاث جملةً لا منفصلةً — فلا تقلّ إحداهما. ونُفضّل قول ذلك على أن تنتظر خصمًا لا وجود له.",
        },
        routeKey: "dammam",
      },
      {
        name: { en: "Jubail", ar: "الجبيل" },
        meta: { en: "North up the coast", ar: "شمالًا على الساحل" },
        body: {
          en: "An industrial city an easy run north of Dammam, and a common destination for crossings tied to work rather than to a weekend. Quoted on the distance beyond Dammam.",
          ar: "مدينة صناعية على مسافة يسيرة شمال الدمام، ووجهة شائعة لعبورٍ متصل بالعمل لا بعطلة. وتُسعَّر بحسب المسافة بعد الدمام.",
        },
        routeKey: "jubail",
      },
      {
        name: { en: "Al Ahsa", ar: "الأحساء" },
        meta: { en: "Inland, south-west", ar: "داخلًا، جنوبًا غربًا" },
        body: {
          en: "Across the province rather than along the coast. A straightforward run, but long enough that it is priced on its own rather than treated as a Dammam drop-off.",
          ar: "عبر المنطقة لا على امتداد الساحل. تنقّل ميسور، لكنه من الطول بحيث يُسعَّر وحده لا يُعدّ نزولًا في الدمام.",
        },
        routeKey: "alAhsa",
      },
      {
        name: { en: "Onward to Riyadh", ar: "ومواصلةً إلى الرياض" },
        meta: { en: "A different kind of day", ar: "يوم من نوع آخر" },
        body: {
          en: "Four hours west of the causeway on the highway across the interior. Doing it in one go after a border crossing makes for a long day, and it is worth starting early rather than squeezing it. Tell us if that is the plan and it is quoted as one journey.",
          ar: "أربع ساعات غرب الجسر على الطريق العابر للداخل. وقطعها دفعةً واحدة بعد عبور الحدود يصنع يومًا طويلًا، ويُستحسن بدؤه مبكرًا لا حشره. فأخبرنا إن كانت تلك الخطة ليُسعَّر الأمر رحلة واحدة.",
        },
        routeKey: "riyadh",
      },
    ],
    footnote: {
      en: "Anywhere else in the Kingdom can be asked for and is reviewed on the distance. Nothing above is a fixed timetable — these are the destinations this crossing most often feeds, written down so you can say which one you mean in one word.",
      ar: "ويمكن طلب أي موضع آخر في المملكة ويُراجَع بحسب المسافة. ولا شيء ممّا سبق جدول ثابت — وإنما هي الوجهات التي يغذّيها هذا المعبر أكثر ما يغذّي، مكتوبةً لتقول أيّها تقصد بكلمة واحدة.",
    },
  },

  pickup: {
    heading: {
      en: "Where we collect you in Bahrain",
      ar: "من أين نستقبلك في البحرين",
    },
    paragraphs: [
      {
        en: "A hotel in Manama, a house in Riffa or Isa Town, an office in the Diplomatic Area, or Bahrain International Airport on Muharraq. All of them are addresses, not meeting points — nothing about this journey requires you to make your own way to the causeway first.",
        ar: "فندق في المنامة، أو بيت في الرفاع أو مدينة عيسى، أو مكتب في المنطقة الدبلوماسية، أو مطار البحرين الدولي في المحرّق. وكلها عناوين لا نقاط التقاء — ولا شيء في هذه الرحلة يُلزمك ببلوغ الجسر بنفسك أولًا.",
      },
      {
        en: "If you are being collected from the airport after a flight, give the flight number rather than an expected time. A car matched to a flight waits for the flight; a car matched to a clock does not.",
        ar: "وإن كان استقبالك من المطار بعد رحلة جوية فاذكر رقم الرحلة لا الوقت المتوقع. فالسيارة المطابَقة مع رحلة تنتظر الرحلة؛ والمطابَقة مع ساعة لا تنتظر.",
      },
    ],
  },

  border: {
    heading: { en: "The crossing", ar: "المعبر" },
    paragraphs: [
      {
        en: "The King Fahd Causeway is the only land link between the two countries, about twenty-five kilometres of road built across the Gulf with a man-made island at the midpoint. Travelling north-west you clear the Bahraini side and are then processed for entry into Saudi Arabia.",
        ar: "جسر الملك فهد هو الرابط البري الوحيد بين البلدين، نحو خمسة وعشرين كيلومترًا من الطريق المبني فوق الخليج، وفي منتصفه جزيرة مصنوعة. وحين تمضي شمالًا غربًا تُنهي الجانب البحريني ثم تُنجَز إجراءات دخولك إلى السعودية.",
      },
      {
        en: "We publish the driving time because it is ours to publish. We do not publish a figure for the formalities, because how long they take is set by the authorities on both sides and by how busy the crossing is on the day, and any number we printed would be a guess dressed up as information.",
        ar: "وننشر زمن القيادة لأنه ممّا نملك نشره. ولا ننشر رقمًا للإجراءات، لأن مدتها تحددها الجهات الرسمية في الجانبين ومقدار الازدحام في ذلك اليوم، وأي رقم نطبعه سيكون تخمينًا في ثوب معلومة.",
      },
      {
        en: "Whether the car you set off in is the car that arrives depends on what is arranged for your particular journey. Some crossings run the whole way on one vehicle and others change hands at the border. Which applies to yours is written into the quotation before you accept it.",
        ar: "وأما كون السيارة التي تنطلق بها هي التي تصل فيعتمد على ما رُتّب لرحلتك بعينها. فبعض العبور يمضي كاملًا بمركبة واحدة وبعضه ينتقل إلى يد أخرى عند الحدود. وما ينطبق على رحلتك يُكتب في عرض السعر قبل قبولك له.",
      },
    ],
    guideNote: {
      en: "Our separate crossing guide sets out what the Causeway Authority and the official portals actually publish — documents, insurance, fees — and marks clearly what could not be confirmed from an official source. Read it before you travel. This page is for arranging the car.",
      ar: "ويبيّن دليل العبور المستقل لدينا ما تنشره فعلًا المؤسسة العامة للجسر والبوابات الرسمية — من وثائق وتأمين ورسوم — ويوسم بوضوح ما تعذّر تأكيده من مصدر رسمي. فاقرأه قبل سفرك. أما هذه الصفحة فلترتيب السيارة.",
    },
    guideRouteKey: "saudiToBahrain",
  },

  faqs: [
    {
      question: {
        en: "What does a private car from Bahrain to Dammam cost?",
        ar: "كم تكلّف سيارة خاصة من البحرين إلى الدمام؟",
      },
      answer: {
        en: "From 500 SAR for a sedan and from 600 SAR for a full-size SUV, per vehicle and one way, not per person. The mid-size SUV and the van run the route but are priced per journey rather than from a published figure. The rate card prices this crossing identically in both directions, so it is the same as Dammam to Bahrain. Every figure is a starting price and the exact one is confirmed in writing before you book.",
        ar: "من 500 ريال للسيدان ومن 600 ريال للدفعة الكبيرة، للمركبة وللاتجاه الواحد، لا للشخص. أما الدفعة المتوسطة والفان فتعملان على المسار لكن تُسعَّران بحسب الرحلة لا برقم منشور. وتُسعّر القائمة هذا المعبر بالقيمة نفسها في الاتجاهين، فهو كالدمام إلى البحرين. وكل رقم سعر بداية، ويُعتمد الدقيق منه كتابةً قبل الحجز.",
      },
    },
    {
      question: {
        en: "Is Bahrain to Dammam the same price as Dammam to Bahrain?",
        ar: "هل البحرين إلى الدمام بسعر الدمام إلى البحرين نفسه؟",
      },
      answer: {
        en: "Yes. The rate card marks this crossing as costing the same in both directions, so neither leg is dearer than the other. That is not true of every route we run — Dammam to Dubai and Dubai to Dammam carry genuinely different prices — but it is true of this one.",
        ar: "نعم. توسم القائمة هذا المعبر بأنه بالقيمة نفسها في الاتجاهين، فلا تزيد رحلة على الأخرى. وليس ذلك صحيحًا في كل مسار نشغّله — فالدمام إلى دبي ودبي إلى الدمام يحملان سعرين مختلفين حقًا — لكنه صحيح في هذا.",
      },
    },
    {
      question: {
        en: "Can you take me straight to King Fahd International Airport?",
        ar: "هل يمكنكم أخذي مباشرة إلى مطار الملك فهد الدولي؟",
      },
      answer: {
        en: "Yes, and it costs the same as a drop-off in Dammam itself — the rate card prices an airport at its city's figure. Give the flight number when you ask. Because the border sits between you and a fixed departure time on this leg, the car is set to leave earlier than the driving time alone would suggest.",
        ar: "نعم، وبسعر النزول في الدمام نفسها — فالقائمة تُسعّر المطار بسعر مدينته. واذكر رقم الرحلة حين تسأل. ولأن المعبر يقع بينك وبين موعد إقلاع ثابت في هذه الرحلة، يُضبط انطلاق السيارة أبكر مما يقتضيه زمن القيادة وحده.",
      },
    },
    {
      question: {
        en: "How much time should I allow before a flight from Dammam?",
        ar: "كم من الوقت أترك قبل رحلة من الدمام؟",
      },
      answer: {
        en: "More than the hour of driving, and we cannot tell you exactly how much more. The driving is about an hour to an hour and a quarter; the border is decided by the authorities on both sides and by how busy the crossing is that day, and publishing a number for it would be a guess. What we can do is set the pickup against your flight rather than against a clock time, which is why we ask for the flight number.",
        ar: "أكثر من ساعة القيادة، ولا نستطيع أن نحدد لك كم أكثر بالضبط. فالقيادة نحو ساعة إلى ساعة وربع؛ أما المعبر فتحدده الجهات الرسمية في الجانبين ومقدار الازدحام في ذلك اليوم، ونشر رقم له سيكون تخمينًا. وما نستطيعه أن نضبط الاستقبال على رحلتك لا على ساعة، ولهذا نسأل عن رقم الرحلة.",
      },
    },
    {
      question: {
        en: "Can you collect me from Bahrain International Airport?",
        ar: "هل يمكن استقبالي من مطار البحرين الدولي؟",
      },
      answer: {
        en: "Yes. The airport is on Muharraq, across a second causeway from Manama, and a pickup there is arranged the same way as a pickup from a hotel. Give the flight number so the car is matched to the arrival rather than to an expected time.",
        ar: "نعم. فالمطار في المحرّق، عبر جسر ثانٍ من المنامة، ويُرتَّب الاستقبال منه كما يُرتَّب من فندق. واذكر رقم الرحلة لتُطابَق السيارة مع الوصول لا مع وقت متوقع.",
      },
    },
    {
      question: {
        en: "Can you continue past Dammam to Riyadh or Jubail?",
        ar: "هل يمكنكم المواصلة بعد الدمام إلى الرياض أو الجبيل؟",
      },
      answer: {
        en: "Yes, and it is better arranged as one journey than as a crossing followed by a second booking. Riyadh is about four hours west of the causeway, Jubail an easy run north, Al Ahsa inland across the province. The 500 SAR above is quoted to Dammam, so anywhere further is reviewed on the extra distance and the figure is given to you before you accept it.",
        ar: "نعم، ويُستحسن ترتيبه رحلة واحدة لا معبرًا يتبعه حجز ثانٍ. فالرياض نحو أربع ساعات غرب الجسر، والجبيل تنقّل يسير شمالًا، والأحساء داخلًا عبر المنطقة. والخمسمائة ريال أعلاه مُسعَّرة إلى الدمام، فما هو أبعد يُراجَع بحسب الزيادة ويُعطى لك الرقم قبل قبولك.",
      },
    },
    {
      question: {
        en: "What do I need in order to enter Saudi Arabia?",
        ar: "ما الذي أحتاجه لدخول السعودية؟",
      },
      answer: {
        en: "That depends on your nationality, your documents and the regulations in force on the day, and it differs between passengers in the same car — so check it with the official immigration and border authorities rather than with us. Note that entering Saudi Arabia is a separate decision from entering Bahrain: whatever let you across in the other direction does not settle this one. Booking a car is not permission to cross, and we do not give immigration advice.",
        ar: "يعتمد ذلك على جنسيتك ووثائقك والأنظمة السارية في حينه، ويختلف بين ركاب في السيارة نفسها — فتحقّق منه لدى جهات الجوازات والحدود الرسمية لا لدينا. وانتبه إلى أن دخول السعودية قرار منفصل عن دخول البحرين: فما أعبرك في الاتجاه الآخر لا يحسم هذا. وحجز السيارة ليس إذنًا بالعبور، ولا نقدّم استشارات جوازات.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "Bahrain → Dammam", ar: "البحرين ← الدمام" },
    heading: {
      en: "Get a price for the drive back",
      ar: "احصل على سعر لرحلة العودة",
    },
    body: {
      en: "Tell us where in Bahrain to collect you, where in the Kingdom you are actually going, the date, and how many of you are travelling. If a flight is involved, the flight number. You get a written price before anything is booked.",
      ar: "أخبرنا من أين نستقبلك في البحرين، وإلى أين تقصد فعلًا في المملكة، والتاريخ، وعددكم. وإن كانت ثمّة رحلة جوية فرقمها. وتحصل على سعر مكتوب قبل أي حجز.",
    },
    button: { en: "Request a price", ar: "اطلب سعرًا" },
  },

  related: [
    {
      routeKey: "dammamToBahrain",
      label: { en: "Dammam to Bahrain", ar: "من الدمام إلى البحرين" },
      note: {
        en: "The outbound leg, at the same price, written around why people cross rather than where they end up.",
        ar: "رحلة الذهاب، بالسعر نفسه، مكتوبة حول أسباب العبور لا حول وجهته.",
      },
    },
    {
      routeKey: "saudiToBahrain",
      label: {
        en: "The King Fahd Causeway crossing guide",
        ar: "دليل العبور عبر جسر الملك فهد",
      },
      note: {
        en: "Documents, insurance and fees as the official sources publish them, with the unconfirmed parts marked. Read this before you travel.",
        ar: "الوثائق والتأمين والرسوم كما تنشرها المصادر الرسمية، مع وسم ما لم يُؤكَّد. اقرأه قبل سفرك.",
      },
    },
    {
      routeKey: "dammamAirport",
      label: {
        en: "King Fahd International Airport transfers",
        ar: "النقل من مطار الملك فهد الدولي",
      },
      note: {
        en: "Arrivals and departures at DMM, priced the same as the city and matched to the flight.",
        ar: "الوصول والمغادرة في مطار الدمام، بسعر المدينة نفسه ومطابَقة مع الرحلة.",
      },
    },
    {
      routeKey: "dammam",
      label: { en: "Dammam, Dhahran and Al Khobar", ar: "الدمام والظهران والخبر" },
      note: {
        en: "Everything we run across the Eastern Province, with the three cities the causeway feeds into.",
        ar: "كل ما نشغّله في المنطقة الشرقية، مع المدن الثلاث التي يصبّ فيها الجسر.",
      },
    },
    {
      routeKey: "saudiToBahrainTransfers",
      label: {
        en: "Saudi Arabia and Bahrain, every route we price",
        ar: "السعودية والبحرين، كل مسار نُسعّره",
      },
      note: {
        en: "The same crossing from Riyadh and elsewhere in the Kingdom, with the published price for each leg.",
        ar: "المعبر نفسه من الرياض وغيرها من المملكة، مع السعر المنشور لكل رحلة.",
      },
    },
  ],
};
