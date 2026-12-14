import type { Bilingual } from "@/lib/i18n/config";
import type { RouteKey } from "@/lib/i18n/routes";
import type { SiteImageKey } from "@/lib/site-images";
import type { ClusterFaq, RelatedLink } from "@/lib/content/riyadh/types";
import type { RateKey } from "@/lib/content/long-haul/fares";

/**
 * Dammam to Kuwait.
 *
 * ## The organising idea: how far you need the car to go
 *
 * The rate card prices this corridor **twice**, and that is the whole shape
 * of the page:
 *
 * - `dammamKhafjiBorder` — 185 km, to the Khafji crossing on the coast.
 * - `dammamKuwait` — 470 km, through to Kuwait City.
 *
 * Two priced legs on one road is unusual on the card, and it is a real
 * choice a reader has to make rather than a presentational device. So the
 * page is built around the distance you are actually buying, with both legs
 * given equal weight instead of treating the border run as a footnote to
 * the longer journey.
 *
 * ### Why not the other two ideas already used
 *
 * `dammam-bahrain.ts` is organised as a clock, because on an 80 km crossing
 * the only variable is time. `bahrain-dammam.ts` is an arrivals board,
 * because arriving in Dammam the variable is onward destination. Neither
 * fits here: at 470 km with a border in the middle, the variable is how far
 * the car goes. Reusing either would have made a third page that argues the
 * same way about a different road.
 *
 * ## What this page must not take from the country page
 *
 * `countries.ts` → `kuwait` is organised around the **choice of gate**:
 * Khafji on the coast versus Ar-Ruqi inland, and which suits your start.
 * That is its idea and it keeps it. From Dammam the coast road and Khafji
 * are the natural line, so this page follows that road and sends anyone
 * weighing the two gates — which is mostly people starting from Riyadh or
 * the north — to the country page rather than re-arguing it here.
 *
 * ## The two sedan figures
 *
 * The card gives **500 SAR for the sedan on both legs**, the 185 km one and
 * the 470 km one. That is what the card says and it is what is published.
 *
 * No explanation for it is offered anywhere in this file, because none is
 * known. The rate card is the source for prices, not for the arrangements
 * behind them, and inventing a reason — a car change, a surcharge absorbed,
 * a subsidised leg — would be a claim about how the service runs that
 * nobody has made. `arrangementNote` already tells readers honestly that
 * whether one vehicle runs the whole way depends on the route and is
 * written into the quotation. That is the accurate thing to say, so this
 * page says that and nothing more.
 *
 * ## Entity grounding
 *
 * Real and checkable: Dammam, Al Khobar, Jubail, Khafji, the Nuwaiseeb
 * crossing opposite it, Kuwait City, Highway 95 along the coast. Emitted as
 * `Place` entities and linked internally wherever a page exists, so prose,
 * markup and links name the same things.
 */
export type DammamKuwaitPage = {
  routeKey: RouteKey;
  /** Both legs the card prices, longest first. */
  throughRateKey: RateKey;
  borderRateKey: RateKey;
  heroImageKey: SiteImageKey;
  bandImageKey: SiteImageKey;
  seo: { title: Bilingual<string>; description: Bilingual<string> };
  crumbLabel: Bilingual<string>;

  hero: {
    eyebrow: Bilingual<string>;
    h1: Bilingual<string>;
    lead: Bilingual<string>;
    price: { value: Bilingual<string>; note: Bilingual<string> };
    /**
     * The road drawn to scale, in order.
     *
     * `km` is the length of the segment, not the running total, because the
     * hero renders each one with `flex-grow` set to it: the bar for the leg
     * to the border is then physically 185/470 of the line. That is the
     * page's argument made visible rather than restated, and it is why the
     * number lives here as a number instead of inside the label string.
     */
    segments: { label: Bilingual<string>; value: Bilingual<string>; km: number }[];
    total: Bilingual<string>;
  };

  /** The signature section: the two priced legs, side by side. */
  legs: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    items: {
      id: string;
      rateKey: RateKey;
      name: Bilingual<string>;
      endsAt: Bilingual<string>;
      body: Bilingual<string>;
      forWhom: Bilingual<string>;
    }[];
    footnote: Bilingual<string>;
  };

  /** The road itself, north from Dammam. */
  road: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    stages: {
      name: Bilingual<string>;
      detail: Bilingual<string>;
      routeKey?: RouteKey;
    }[];
  };

  /** Pickup and what to send. */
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

export const dammamToKuwait: DammamKuwaitPage = {
  routeKey: "dammamToKuwait",
  throughRateKey: "dammamKuwait",
  borderRateKey: "dammamKhafjiBorder",
  heroImageKey: "dest-kuwait-city",
  bandImageKey: "svc-intercity",

  seo: {
    title: {
      en: "Dammam to Kuwait Private Car | From 500 SAR",
      ar: "سيارة خاصة من الدمام إلى الكويت | من 500 ريال",
    },
    description: {
      en: "Private car and driver from Dammam or Al Khobar north to Khafji or through to Kuwait City. 470 km, about five hours plus the border. From 500 SAR per vehicle, one way, quoted in writing.",
      ar: "سيارة خاصة وسائق من الدمام أو الخبر شمالًا إلى الخفجي أو متابعةً إلى مدينة الكويت. 470 كم، نحو خمس ساعات إضافة إلى المعبر. من 500 ريال للمركبة ذهابًا، بعرض سعر مكتوب.",
    },
  },
  crumbLabel: { en: "Dammam to Kuwait", ar: "من الدمام إلى الكويت" },

  hero: {
    eyebrow: {
      en: "Cross-border · Saudi Arabia → Kuwait",
      ar: "عبر الحدود · السعودية ← الكويت",
    },
    h1: {
      en: "Private car from Dammam to Kuwait",
      ar: "سيارة خاصة من الدمام إلى الكويت",
    },
    lead: {
      en: "North up the coast through Jubail and Khafji, then across to Kuwait City. The rate card prices this road twice — once to the border and once the whole way — so the first thing to settle is not the vehicle, it is how far you need the car to take you.",
      ar: "شمالًا على الساحل عبر الجبيل والخفجي، ثم عبورًا إلى مدينة الكويت. وتُسعّر قائمة الأسعار هذا الطريق مرّتين — مرّة إلى الحدود ومرّة طوال المسافة — فأول ما يُحسم ليس المركبة، بل إلى أين تحتاج أن تبلغ بك السيارة.",
    },
    price: {
      value: { en: "From 500 SAR", ar: "من 500 ريال" },
      note: {
        en: "Per vehicle, one way. The sedan starts at this figure on both legs; the full-size SUV is 1,000 to the border and 1,200 through to Kuwait City.",
        ar: "للمركبة، ذهابًا. ويبدأ السيدان من هذا الرقم في الرحلتين؛ أما الدفع الرباعي الكبير فـ 1000 إلى الحدود و 1200 متابعةً إلى مدينة الكويت.",
      },
    },
    segments: [
      {
        label: { en: "Dammam to Khafji", ar: "من الدمام إلى الخفجي" },
        value: { en: "185 km", ar: "185 كم" },
        km: 185,
      },
      {
        label: { en: "Khafji to Kuwait City", ar: "من الخفجي إلى مدينة الكويت" },
        value: { en: "285 km", ar: "285 كم" },
        km: 285,
      },
    ],
    total: {
      en: "470 km in all, about five hours of driving before the border is counted",
      ar: "470 كم إجمالًا، ونحو خمس ساعات قيادة قبل حساب المعبر",
    },
  },

  legs: {
    heading: {
      en: "Two journeys, one road",
      ar: "رحلتان على طريق واحد",
    },
    lead: {
      en: "The card prices the border run and the full run to Kuwait City as separate journeys, because for a good many people they are. Both are published below with the same four vehicle categories. Pick the one that matches what you actually need and the enquiry arrives naming it.",
      ar: "تُسعّر القائمة رحلة الحدود والرحلة الكاملة إلى مدينة الكويت رحلتين منفصلتين، لأنهما كذلك فعلًا لكثير من الناس. وكلتاهما منشورة أدناه بفئات المركبات الأربع نفسها. فاختر ما يطابق حاجتك ليصل الطلب باسمها.",
    },
    items: [
      {
        id: "through",
        rateKey: "dammamKuwait",
        name: { en: "Through to Kuwait City", ar: "متابعةً إلى مدينة الكويت" },
        endsAt: { en: "An address in Kuwait", ar: "عنوان في الكويت" },
        body: {
          en: "The full run: collection in Dammam, Al Khobar or Dhahran, north along the coast, the crossing at Khafji, and on to the address you give us in Kuwait City or the governorates around it.",
          ar: "الرحلة الكاملة: استقبال في الدمام أو الخبر أو الظهران، وشمالًا على الساحل، والعبور عند الخفجي، ثم إلى العنوان الذي تعطينا إياه في مدينة الكويت أو المحافظات حولها.",
        },
        forWhom: {
          en: "Right when you want one booking from your door to the door at the other end.",
          ar: "المناسب حين تريد حجزًا واحدًا من بابك إلى الباب الآخر.",
        },
      },
      {
        id: "border",
        rateKey: "dammamKhafjiBorder",
        name: { en: "As far as the Khafji crossing", ar: "حتى منفذ الخفجي" },
        endsAt: { en: "The border at Khafji", ar: "الحدود عند الخفجي" },
        body: {
          en: "The Saudi leg on its own, ending at the crossing on the coast north of Jubail. A shorter, separately priced journey rather than a discount on the long one.",
          ar: "الشقّ السعودي وحده، وينتهي عند المنفذ الساحلي شمال الجبيل. رحلة أقصر مُسعّرة على حدة، لا خصمًا على الرحلة الطويلة.",
        },
        forWhom: {
          en: "Right when something is meeting you on the other side, or when Khafji itself is where you are going.",
          ar: "المناسب حين ينتظرك شيء على الجانب الآخر، أو حين تكون الخفجي نفسها وجهتك.",
        },
      },
    ],
    footnote: {
      en: "Every figure is a starting price for the whole vehicle, one way, in Saudi riyals — not per person. The exact price depends on the two addresses, the date and the vehicle, and it is confirmed in writing before anything is booked.",
      ar: "كل رقم سعر ابتدائي للمركبة كاملة ذهابًا بالريال السعودي — لا للفرد. ويعتمد السعر الدقيق على العنوانين والتاريخ والمركبة، ويُؤكَّد كتابةً قبل أي حجز.",
    },
  },

  road: {
    heading: { en: "The road north", ar: "الطريق شمالًا" },
    lead: {
      en: "One line up the Gulf coast, and most of it is inside Saudi Arabia. Naming what it passes is useful mainly because several of those places are pickups in their own right.",
      ar: "خطٌّ واحد صاعد على ساحل الخليج، وأكثره داخل السعودية. وتسمية ما يمرّ به مفيدة أساسًا لأن عدّة منها نقاط استقبال قائمة بذاتها.",
    },
    stages: [
      {
        name: { en: "Dammam, Al Khobar and Dhahran", ar: "الدمام والخبر والظهران" },
        detail: {
          en: "The three cities are quoted together rather than split, so a pickup in any of them starts the same journey at the same figure.",
          ar: "تُسعَّر المدن الثلاث معًا لا منفصلة، فالاستقبال في أيٍّ منها يبدأ الرحلة نفسها بالرقم نفسه.",
        },
        routeKey: "dammam",
      },
      {
        name: { en: "Jubail", ar: "الجبيل" },
        detail: {
          en: "About an hour up the coast and the last large city before the border. A common pickup for this route rather than a stop on it.",
          ar: "نحو ساعة شمالًا على الساحل، وآخر مدينة كبيرة قبل الحدود. ونقطة استقبال شائعة لهذا المسار لا محطة فيه.",
        },
        routeKey: "jubail",
      },
      {
        name: { en: "Khafji", ar: "الخفجي" },
        detail: {
          en: "The coastal crossing, facing Nuwaiseeb on the Kuwaiti side. From Dammam this is the natural gate; the inland one at Ar-Ruqi suits journeys starting further west.",
          ar: "المنفذ الساحلي، ويقابله النويصيب من الجانب الكويتي. ومن الدمام هو البوابة الطبيعية؛ أما الداخلي عند الرقعي فيناسب الانطلاق من الغرب.",
        },
      },
      {
        name: { en: "Kuwait City", ar: "مدينة الكويت" },
        detail: {
          en: "The usual destination, and the one the 470 km figure is measured to. Addresses in the governorates around it are quoted on the distance beyond.",
          ar: "الوجهة المعتادة، وإليها يُقاس رقم الـ470 كم. أما العناوين في المحافظات حولها فتُسعَّر على المسافة الزائدة.",
        },
      },
    ],
  },

  pickup: {
    heading: { en: "Where we collect you", ar: "من أين نستقبلك" },
    paragraphs: [
      {
        en: "A hotel, a house or an office anywhere in Dammam, Al Khobar, Dhahran or Jubail. A pickup at King Fahd International costs the same as one in the city, so a flight landing at DMM and continuing north is one booking rather than two.",
        ar: "فندق أو منزل أو مكتب في أي مكان بالدمام أو الخبر أو الظهران أو الجبيل. والاستقبال في مطار الملك فهد الدولي بسعر المدينة نفسه، فالرحلة التي تهبط في الدمام وتواصل شمالًا حجزٌ واحد لا حجزان.",
      },
      {
        en: "Send the pickup address, the address in Kuwait or the fact that you are stopping at the border, the date and the number of passengers with luggage. That is enough for a written quotation. If you are nine travelling together, say nine — the vehicle is chosen from that number, not adjusted to it afterwards.",
        ar: "أرسل عنوان الاستقبال، والعنوان في الكويت أو كونك تقف عند الحدود، والتاريخ، وعدد الركاب مع الأمتعة. وهذا يكفي لعرض سعر مكتوب. وإن كنتم تسعة مسافرين فقل تسعة — فالمركبة تُختار من هذا العدد لا تُعدَّل عليه لاحقًا.",
      },
    ],
  },

  border: {
    heading: { en: "At the crossing", ar: "عند المعبر" },
    paragraphs: [
      {
        en: "The crossing from Saudi Arabia into Kuwait at Khafji is run by the two countries' own authorities, and what happens there is theirs to decide, not ours to predict. We name the gate the journey uses and leave the procedure to the people who run it.",
        ar: "المعبر من السعودية إلى الكويت عند الخفجي تديره الجهات الرسمية في البلدين، وما يجري فيه قرارها لا توقُّعنا. فنحن نسمّي البوابة التي تسلكها الرحلة، ونترك الإجراء لمن يتولّاه.",
      },
      {
        en: "Entry rules depend on your nationality, your documents and the regulations in force on the day, and they differ between passengers sitting in the same car. Check them with the official immigration and border authorities for both countries. Booking a vehicle is not permission to cross, and we do not advise on entry requirements.",
        ar: "تعتمد أنظمة الدخول على جنسيتك ووثائقك والأنظمة السارية في حينه، وتختلف بين ركاب يجلسون في السيارة نفسها. فتحقّق منها لدى جهات الجوازات والحدود الرسمية في البلدين. وحجز المركبة ليس إذنًا بالعبور، ونحن لا نفتي في شروط الدخول.",
      },
      {
        en: "Whether the car you set off in is the car that arrives depends on the route and on what is arranged for it. Some journeys run the whole way on one vehicle; others change hands after the border. Which applies to yours is written into the quotation before you accept it, not left to be discovered on the day.",
        ar: "أما كون السيارة التي تنطلق بها هي التي تصل، فيعتمد على المسار وعلى ما رُتّب له. فبعض الرحلات تمضي كاملةً بمركبة واحدة؛ وأخرى تنتقل إلى يد أخرى بعد الحدود. وما ينطبق على رحلتك يُكتب في عرض السعر قبل قبولك له، لا يُترك لتكتشفه يوم السفر.",
      },
    ],
    guideNote: {
      en: "Starting somewhere other than the Eastern Province, or weighing Khafji against the inland gate at Ar-Ruqi? The Saudi Arabia to Kuwait page sets out both crossings and which suits which start.",
      ar: "أتنطلق من غير المنطقة الشرقية، أو توازن بين الخفجي والبوابة الداخلية عند الرقعي؟ صفحة من السعودية إلى الكويت تعرض المعبرين وأيّهما يناسب أي انطلاق.",
    },
    guideRouteKey: "saudiToKuwait",
  },

  faqs: [
    {
      question: {
        en: "What does a private car from Dammam to Kuwait cost?",
        ar: "كم تكلّف سيارة خاصة من الدمام إلى الكويت؟",
      },
      answer: {
        en: "From 500 SAR for a sedan and from 1,200 SAR for a full-size SUV, per vehicle and one way, through to Kuwait City. The mid-size SUV and the van run the route but are priced per journey rather than from a published figure. Every figure is a starting price and the exact one is confirmed in writing before you book.",
        ar: "من 500 ريال للسيدان ومن 1200 ريال لسيارة الدفع الرباعي الكبيرة، للمركبة ذهابًا، متابعةً إلى مدينة الكويت. أما الدفع الرباعي المتوسط والفان فيعملان على المسار لكن يُسعَّران لكل رحلة لا من رقم منشور. وكل رقم سعر ابتدائي، ويُؤكَّد الدقيق كتابةً قبل الحجز.",
      },
    },
    {
      question: {
        en: "Why is the sedan the same price to the border as it is all the way to Kuwait City?",
        ar: "لماذا سعر السيدان إلى الحدود هو نفسه إلى مدينة الكويت كاملةً؟",
      },
      answer: {
        en: "That is how the rate card prices the two journeys, and we publish what the card says rather than reinterpreting it. What we will not do is invent a reason for it. If you want to know exactly what the sedan covers on your date and your route, ask and it will be set out in the written quotation before you accept anything — including whether one vehicle runs the whole way.",
        ar: "هكذا تُسعّر قائمة الأسعار الرحلتين، ونحن ننشر ما تقوله القائمة لا ما نؤوّله. والذي لن نفعله هو اختلاق سبب لذلك. فإن أردت أن تعرف تحديدًا ما يشمله السيدان في تاريخك ومسارك، فاسأل ليُبيَّن في عرض السعر المكتوب قبل قبولك لأي شيء — بما في ذلك هل تمضي مركبة واحدة طوال الطريق.",
      },
    },
    {
      question: {
        en: "Can you take us only as far as Khafji?",
        ar: "هل يمكنكم إيصالنا إلى الخفجي فقط؟",
      },
      answer: {
        en: "Yes. The rate card prices Dammam to the Khafji crossing as its own journey, 185 km and about two and a quarter hours of driving, from 500 SAR for a sedan and from 1,000 SAR for a full-size SUV. Say in the enquiry that you are stopping at the border and it is quoted on that basis.",
        ar: "نعم. تُسعّر قائمة الأسعار الدمام إلى منفذ الخفجي رحلةً قائمة بذاتها، 185 كم ونحو ساعتين وربع قيادة، من 500 ريال للسيدان ومن 1000 ريال لسيارة الدفع الرباعي الكبيرة. فاذكر في الطلب أنك تقف عند الحدود ليُسعَّر على هذا الأساس.",
      },
    },
    {
      question: {
        en: "How long does the drive to Kuwait take?",
        ar: "كم تستغرق القيادة إلى الكويت؟",
      },
      answer: {
        en: "About five hours of driving to Kuwait City, and about two and a quarter to the crossing at Khafji. Those are driving times on the road and they do not include the border, because how long that takes is decided by the authorities on the day and is not ours to promise.",
        ar: "نحو خمس ساعات قيادة إلى مدينة الكويت، ونحو ساعتين وربع إلى منفذ الخفجي. وهذه أزمنة قيادة على الطريق لا تشمل المعبر، لأن مدّته تقرّرها الجهات الرسمية في حينه وليست مما نَعِد به.",
      },
    },
    {
      question: {
        en: "Can you collect us in Jubail rather than Dammam?",
        ar: "هل تستقبلوننا في الجبيل بدل الدمام؟",
      },
      answer: {
        en: "Yes. Jubail is on the road north and is a common pickup for this route. Send the Jubail address with the enquiry and the quotation is worked from there rather than from Dammam.",
        ar: "نعم. فالجبيل على الطريق شمالًا، وهي نقطة استقبال شائعة لهذا المسار. أرسل عنوان الجبيل مع الطلب ليُحسب عرض السعر منه لا من الدمام.",
      },
    },
    {
      question: {
        en: "Which crossing does this route use?",
        ar: "أي منفذ يسلكه هذا المسار؟",
      },
      answer: {
        en: "Khafji, the coastal gate north of Jubail, facing Nuwaiseeb on the Kuwaiti side. Saudi Arabia and Kuwait also share an inland crossing at Ar-Ruqi near Hafr Al-Batin, which generally suits journeys starting from Riyadh or further west rather than from the Eastern Province.",
        ar: "الخفجي، البوابة الساحلية شمال الجبيل، ويقابلها النويصيب من الجانب الكويتي. وبين السعودية والكويت أيضًا معبر داخلي عند الرقعي قرب حفر الباطن، وهو يناسب عمومًا الانطلاق من الرياض أو غربها لا من المنطقة الشرقية.",
      },
    },
    {
      question: {
        en: "Can you collect us at King Fahd International Airport and drive straight on to Kuwait?",
        ar: "هل تستقبلوننا في مطار الملك فهد الدولي وتواصلون مباشرة إلى الكويت؟",
      },
      answer: {
        en: "Yes, and a pickup at the airport is priced the same as one in the city. Give the flight number rather than a clock time and the car is set against the arrival, so a delay moves the pickup instead of wasting it.",
        ar: "نعم، والاستقبال في المطار بسعر المدينة نفسه. وأعطِ رقم الرحلة بدل توقيت الساعة لتُضبط السيارة على الوصول، فيُزيح التأخير موعد الاستقبال بدل أن يُهدره.",
      },
    },
    {
      question: {
        en: "What do we need in order to enter Kuwait?",
        ar: "ماذا نحتاج لدخول الكويت؟",
      },
      answer: {
        en: "That depends on your nationality, your documents and the regulations in force on the day, and it differs between passengers in the same car. Check it with the official immigration and border authorities for Saudi Arabia and Kuwait. Booking a vehicle is not permission to cross, and we do not advise on entry requirements.",
        ar: "يعتمد ذلك على جنسيتك ووثائقك والأنظمة السارية في حينه، ويختلف بين ركاب في السيارة نفسها. فتحقّق منه لدى جهات الجوازات والحدود الرسمية في السعودية والكويت. وحجز المركبة ليس إذنًا بالعبور، ونحن لا نفتي في شروط الدخول.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "One road, two prices", ar: "طريق واحد، سعران" },
    heading: {
      en: "Tell us how far you need the car to go",
      ar: "أخبرنا إلى أين تحتاج أن تبلغ بك السيارة",
    },
    body: {
      en: "Send the pickup address, whether you are stopping at Khafji or continuing to Kuwait, the date and how many of you are travelling. You will get a written quotation naming the vehicle and the figure before anything is confirmed.",
      ar: "أرسل عنوان الاستقبال، وهل تقف عند الخفجي أم تواصل إلى الكويت، والتاريخ، وعددكم. وستصلك عرض سعر مكتوب يسمّي المركبة والرقم قبل أي تأكيد.",
    },
    button: { en: "Request a price", ar: "اطلب سعرًا" },
  },

  related: [
    {
      routeKey: "saudiToKuwait",
      label: {
        en: "Saudi Arabia to Kuwait, from anywhere",
        ar: "من السعودية إلى الكويت، من أي مكان",
      },
      note: {
        en: "Both gates — Khafji on the coast and Ar-Ruqi inland — and which suits a start in Riyadh or the north rather than the Eastern Province.",
        ar: "البوابتان — الخفجي على الساحل والرقعي في الداخل — وأيّهما يناسب الانطلاق من الرياض أو الشمال لا من المنطقة الشرقية.",
      },
    },
    {
      routeKey: "dammam",
      label: { en: "Dammam, Al Khobar & Dhahran", ar: "الدمام والخبر والظهران" },
      note: {
        en: "The hub for the three cities: hotels and addresses, journeys between them, and everything else we run from here.",
        ar: "الصفحة الرئيسية للمدن الثلاث: الفنادق والعناوين، والتنقل بينها، وكل ما نشغّله من هنا.",
      },
    },
    {
      routeKey: "jubail",
      label: { en: "Jubail transfers", ar: "النقل في الجبيل" },
      note: {
        en: "An hour up the same coast road, and a pickup point for this route rather than a stop on it.",
        ar: "ساعة على طريق الساحل نفسه، ونقطة استقبال لهذا المسار لا محطة فيه.",
      },
    },
    {
      routeKey: "dammamAirport",
      label: {
        en: "King Fahd International Airport transfers",
        ar: "النقل من مطار الملك فهد الدولي",
      },
      note: {
        en: "Arrivals and departures at DMM, priced the same as the city and matched to the flight rather than to a clock time.",
        ar: "الوصول والمغادرة في مطار الدمام، بسعر المدينة نفسه ومطابَقة مع الرحلة لا مع توقيت الساعة.",
      },
    },
    {
      routeKey: "riyadhToKuwait",
      label: { en: "Riyadh to Kuwait", ar: "الرياض إلى الكويت" },
      note: {
        en: "The same destination from the capital: longer, and priced for one vehicle rather than two legs.",
        ar: "الوجهة نفسها من العاصمة: أطول، ومسعّرة لمركبة واحدة لا لمرحلتين.",
      },
    },
    {
      routeKey: "dammamToBahrain",
      label: { en: "Dammam to Bahrain, from 500 SAR", ar: "من الدمام إلى البحرين، من 500 ريال" },
      note: {
        en: "The other border run from the same three cities, and a much shorter one: eighty kilometres over the King Fahd Causeway.",
        ar: "رحلة الحدود الأخرى من المدن الثلاث نفسها، وهي أقصر بكثير: ثمانون كيلومترًا عبر جسر الملك فهد.",
      },
    },
    {
      routeKey: "crossBorderTransfers",
      label: { en: "Cross-border transfers", ar: "النقل عبر الحدود" },
      note: {
        en: "How these journeys are arranged, and the other countries served from Saudi Arabia.",
        ar: "كيف تُرتَّب هذه الرحلات، وبقية الدول المخدومة من السعودية.",
      },
    },
  ],
};
