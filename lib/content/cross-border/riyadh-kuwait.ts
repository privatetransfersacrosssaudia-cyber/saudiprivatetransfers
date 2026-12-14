import type { Bilingual } from "@/lib/i18n/config";
import type { RouteKey } from "@/lib/i18n/routes";
import type { SiteImageKey } from "@/lib/site-images";
import type { ClusterFaq, RelatedLink } from "@/lib/content/riyadh/types";
import type { RateKey, VehicleKey } from "@/lib/content/long-haul/fares";

/**
 * Riyadh to Kuwait.
 *
 * ## Why this is not the Dammam page with a bigger number
 *
 * `/dammam-to-kuwait/` is built around a road the rate card prices twice —
 * to the Khafji crossing and through to Kuwait City — and its whole argument
 * is the proportion between those two legs. None of that applies here. From
 * the capital the card prices one journey, to one destination, in one
 * vehicle, and the Eastern Province is not on the way.
 *
 * The country page `/saudi-arabia-to-kuwait/` already owns "two gates, and
 * which one you use follows where you start". This page must not re-argue
 * that, so it names both crossings as facts and points at the quotation for
 * which one a given journey is planned on, rather than deciding on the
 * reader's behalf.
 *
 * ## The organising idea — one car is priced, and it seats seven
 *
 * On most routes the vehicle table is a footnote to the road. Here it is the
 * story. The card publishes a single figure for this journey, against the
 * full-size SUV, and annotates it in Kuwaiti dinars — the only row on the
 * whole card quoted in another country's money. Those two facts together
 * decide what a reader needs to be told:
 *
 * - that three of the four categories are priced per journey, not missing;
 * - that the published figure buys a seven-seat car, so a couple should ask
 *   rather than assume;
 * - that the number they may be quoted in dinars and the number on this page
 *   are the same number.
 *
 * So the spine is `vehicles`, a plate built from the rate card's own rows,
 * and the road gets a shorter treatment than it would on a page that had
 * something new to say about it.
 *
 * ## What is deliberately absent
 *
 * No crossing times, opening hours or procedure, per the site's standing
 * rule. No exchange-rate advice: the card's dinar annotation is reported as
 * the card's, and the written quotation is named as the thing that states
 * what you will actually be charged. No claim that a particular gate will be
 * used on a particular day.
 */
export type RiyadhKuwaitPage = {
  routeKey: RouteKey;
  rateKey: RateKey;
  heroImageKey: SiteImageKey;
  /** The road north, shown beside the drive. */
  wayImageKey: SiteImageKey;

  seo: { title: Bilingual<string>; description: Bilingual<string> };
  crumbLabel: Bilingual<string>;

  hero: {
    eyebrow: Bilingual<string>;
    h1: Bilingual<string>;
    lead: Bilingual<string>;
    figures: { value: Bilingual<string>; label: Bilingual<string> }[];
  };

  /**
   * The page's spine. `priced` names the one category the rate card gives a
   * standing figure for; the rest are described as quoted per journey, which
   * is what the card means by "Ask us".
   *
   * The figures themselves are never repeated here — the fare panel reads
   * them from `rates`, so this block can only describe, never price.
   */
  vehicles: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    priced: VehicleKey;
    pricedNote: Bilingual<string>;
    /** The dinar annotation, reported as the card's own. */
    currency: { heading: Bilingual<string>; body: Bilingual<string> };
    others: { heading: Bilingual<string>; body: Bilingual<string> };
    footnote: Bilingual<string>;
  };

  drive: { heading: Bilingual<string>; paragraphs: Bilingual<string>[] };

  /** Both crossings named. Nothing published about how either operates. */
  crossings: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    gates: { saudiSide: Bilingual<string>; otherSide: Bilingual<string>; note: Bilingual<string> }[];
    paragraphs: Bilingual<string>[];
  };

  addresses: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    pickup: { heading: Bilingual<string>; body: Bilingual<string> };
    dropoff: { heading: Bilingual<string>; body: Bilingual<string> };
  };

  faqHeading: Bilingual<string>;
  faqs: ClusterFaq[];
  related: RelatedLink[];

  cta: {
    eyebrow: Bilingual<string>;
    heading: Bilingual<string>;
    body: Bilingual<string>;
    button: Bilingual<string>;
  };
};

export const riyadhToKuwait: RiyadhKuwaitPage = {
  routeKey: "riyadhToKuwait",
  rateKey: "riyadhKuwait",
  heroImageKey: "kuwait-towers",
  wayImageKey: "route-highway65-north",

  seo: {
    title: {
      en: "Riyadh to Kuwait by Private Car | Seven-Seat Price",
      ar: "من الرياض إلى الكويت بسيارة خاصة | سعر السبعة مقاعد",
    },
    description: {
      en: "Private car and driver from Riyadh to Kuwait City — 680–715 km north-east, about 7½ hours of driving before the border. The rate card prices the seven-seat SUV; the rest are quoted per journey.",
      ar: "سيارة خاصة وسائق من الرياض إلى مدينة الكويت — 680–715 كم شمالًا شرقًا، ونحو 7½ ساعة قيادة قبل المعبر. تُسعّر القائمة سيارة السبعة مقاعد، وما سواها يُسعَّر لكل رحلة.",
    },
  },

  crumbLabel: { en: "Riyadh to Kuwait", ar: "الرياض إلى الكويت" },

  hero: {
    eyebrow: { en: "Riyadh · Kuwait", ar: "الرياض · الكويت" },
    h1: {
      en: "Riyadh to Kuwait City by private car",
      ar: "من الرياض إلى مدينة الكويت بسيارة خاصة",
    },
    lead: {
      en: "Seven hours and a half north-east across open country, then a border, then a capital on the water. It is a full day in one direction — and the one price the rate card publishes for it buys a seven-seat car, which is worth knowing before you work out what you are paying for.",
      ar: "سبع ساعات ونصف شمالًا شرقًا عبر بلاد مفتوحة، ثم معبر، ثم عاصمة على الماء. إنه يوم كامل في اتجاه واحد — والسعر الوحيد الذي تنشره القائمة له يشتري سيارة بسبعة مقاعد، وهو ما يحسن أن تعرفه قبل أن تحسب ما تدفع ثمنه.",
    },
    figures: [
      { value: { en: "680–715 km", ar: "680–715 كم" }, label: { en: "Riyadh to Kuwait City", ar: "الرياض إلى مدينة الكويت" } },
      { value: { en: "~7½ hrs", ar: "~7½ ساعة" }, label: { en: "Driving, before the border", ar: "قيادة، قبل المعبر" } },
      { value: { en: "1 of 4", ar: "1 من 4" }, label: { en: "Vehicle categories priced", ar: "فئات المركبات المسعّرة" } },
    ],
  },

  vehicles: {
    heading: { en: "One price, and what it is for", ar: "سعر واحد، وما هو ثمنه" },
    lead: {
      en: "Most route pages treat the vehicle as a detail. On this one it is the first thing to understand, because the rate card behaves differently here than almost anywhere else on it.",
      ar: "تعامل أكثر صفحات المسارات المركبةَ على أنها تفصيل. أما في هذه فهي أول ما ينبغي فهمه، لأن قائمة الأسعار تتصرف هنا على غير عادتها في عامة صفحاتها.",
    },
    priced: "fullSuv",
    pricedNote: {
      en: "This is the category the card gives a standing figure for on this journey. Seven seats, and the luggage room that goes with them — which is the shape of trip this route tends to be booked for: a family, or a group with enough baggage that a sedan was never the answer.",
      ar: "هذه هي الفئة التي تمنحها القائمة رقمًا ثابتًا في هذه الرحلة. سبعة مقاعد، ومساحة الأمتعة التي تأتي معها — وهو شكل الرحلة التي يُحجز لها هذا المسار عادةً: أسرة، أو مجموعة بأمتعة تكفي لألّا تكون السيارة الصغيرة جوابًا أصلًا.",
    },
    currency: {
      heading: { en: "The figure in dinars", ar: "الرقم بالدينار" },
      body: {
        en: "This is the only route on the whole rate card annotated in another country's currency: beside the riyal figure the card writes \"about 300 Kuwaiti dinars\". We report that because it is what the card says and because you may hear the journey described that way. It is not an exchange rate, and we are not offering one — the written quotation states the figure you will actually be charged, and that is the number to rely on.",
        ar: "هذا هو المسار الوحيد في قائمة الأسعار كلها المحشّى بعملة بلد آخر: فإلى جوار رقم الريال تكتب القائمة «نحو 300 دينار كويتي». وننقل ذلك لأنه ما تقوله القائمة، ولأنك قد تسمع الرحلة توصف هكذا. وليس سعر صرف، ولا نعرض سعر صرف — فعرض السعر المكتوب يذكر الرقم الذي ستُحاسَب عليه فعلًا، وهو الرقم الذي يُعتمد عليه.",
      },
    },
    others: {
      heading: { en: "The other three", ar: "الفئات الثلاث الأخرى" },
      body: {
        en: "Sedan, mid-size SUV and van all read \"Ask us\" on this route. That is an answer, not a gap: it means the card prices them per journey here instead of carrying a standing number. If there are two of you, say so — there is no sense in reasoning from a seven-seat figure to decide whether you can afford the trip.",
        ar: "السيدان والدفع الرباعي المتوسط والفان كلها تقرأ «اسألنا» في هذا المسار. وهذا جواب لا فراغ: فمعناه أن القائمة تُسعّرها هنا لكل رحلة بدل رقم ثابت. فإن كنتما اثنين فقل ذلك — فلا معنى للاستدلال برقم سبعة مقاعد لتقرر هل تقدر على الرحلة.",
      },
    },
    footnote: {
      en: "Every figure on this site is a starting price, per vehicle and one way, never per seat. The models named for a category are examples of what it may arrive as; no particular car is promised.",
      ar: "كل رقم في هذا الموقع سعر يبدأ منه، للمركبة وللاتجاه الواحد، لا لكل مقعد أبدًا. والطُرز المذكورة لفئة ما أمثلة على ما قد تصل به، ولا تُوعد سيارة بعينها.",
    },
  },

  drive: {
    heading: { en: "The day this takes", ar: "اليوم الذي تستغرقه" },
    paragraphs: [
      {
        en: "North-east out of Riyadh the country empties quickly and stays empty. This is not the busy Dammam corridor; it is a long, level run across open ground where the towns are further apart and the stops want a little planning rather than none. Seven and a half hours is the driving, and driving is not the whole day.",
        ar: "شمالًا شرقًا من الرياض تخلو البلاد سريعًا وتبقى خالية. وليس هذا ممر الدمام المزدحم؛ بل مسار طويل مستوٍ عبر أرض مفتوحة تتباعد فيها المدن، وتحتاج فيه محطات التوقف شيئًا من التخطيط لا عدمه. وسبع ساعات ونصف هي القيادة، والقيادة ليست اليوم كله.",
      },
      {
        en: "Add the border, which we will not put a figure on, and add the ordinary friction of a long drive — meals, prayer, fuel, a change of driver's concentration — and an early start stops being advice and becomes the only sensible plan. Leaving Riyadh at first light is what makes this a one-day journey instead of an arrival after dark in an unfamiliar city.",
        ar: "ثم أضف المعبر الذي لن نضع له رقمًا، وأضف احتكاك الرحلة الطويلة المعتاد — من طعام وصلاة ووقود وتجدّد تركيز السائق — فتكفّ الانطلاقة المبكرة عن كونها نصيحة وتصير الخطة المعقولة وحدها. فمغادرة الرياض مع أول الضوء هي ما يجعلها رحلة يوم واحد بدل وصول بعد المغيب إلى مدينة غير مألوفة.",
      },
      {
        en: "If your journey actually begins in the Eastern Province rather than the capital, it is a different and much shorter trip — Dammam to Kuwait is 470 km on the same card. It has its own page and its own price, and on that route the card prices the sedan too.",
        ar: "وإن كانت رحلتك تبدأ فعلًا في المنطقة الشرقية لا في العاصمة، فهي رحلة أخرى أقصر كثيرًا — فالدمام إلى الكويت 470 كم في القائمة نفسها. ولها صفحتها وسعرها، وفي ذلك المسار تُسعّر القائمة السيدان أيضًا.",
      },
    ],
  },

  crossings: {
    heading: { en: "Where the border is crossed", ar: "أين يُعبر الحد" },
    lead: {
      en: "Saudi Arabia and Kuwait have two road crossings between them. We name both because they are a matter of public record; which one a particular journey is planned on is written into the quotation, not decided here.",
      ar: "بين السعودية والكويت معبران بريّان. ونذكرهما لأنهما من المعلوم المنشور؛ أما أيّهما تُخطَّط عليه رحلة بعينها فيُكتب في عرض السعر، ولا يُقرَّر هنا.",
    },
    gates: [
      {
        saudiSide: { en: "Al Khafji", ar: "الخفجي" },
        otherSide: { en: "Nuwaiseeb", ar: "النويصيب" },
        note: {
          en: "The coastal crossing, on the Gulf side.",
          ar: "المعبر الساحلي، في جهة الخليج.",
        },
      },
      {
        saudiSide: { en: "Ar-Ruqi", ar: "الرقعي" },
        otherSide: { en: "Salmi", ar: "السالمي" },
        note: {
          en: "The inland crossing, west of the coast road.",
          ar: "المعبر الداخلي، غربي الطريق الساحلي.",
        },
      },
    ],
    paragraphs: [
      {
        en: "What any one passenger needs in order to be let through depends on their nationality, their documents and the regulations in force that day, and two people in the same car can have different answers. We do not advise on it, and booking a vehicle is not permission to cross. Check it with the official immigration and border authorities for both countries before you travel.",
        ar: "وما يحتاجه كل راكب ليُسمح له بالمرور يعتمد على جنسيته ووثائقه والأنظمة السارية ذلك اليوم، وقد يختلف الجواب بين شخصين في السيارة نفسها. ولا نُفتي في ذلك، وليس حجز المركبة إذنًا بالعبور. فتحقّق منه لدى جهات الجوازات والحدود الرسمية في البلدين قبل سفرك.",
      },
      {
        en: "We publish no opening hours, no waiting times and no account of the procedure, here or in a quotation. Those belong to the authorities to state and to us to plan around. What the quotation does tell you is when the car collects you, what the journey costs, and whether the same vehicle continues on the far side.",
        ar: "ولا ننشر أوقات عمل ولا مدد انتظار ولا وصفًا للإجراء، لا هنا ولا في عرض سعر. فتلك من شأن الجهات الرسمية أن تذكرها، ومن شأننا أن نخطط حولها. وما يذكره لك عرض السعر هو متى تستقبلك السيارة، وكم تكلّف الرحلة، وهل تُكمل المركبة نفسها في الجهة المقابلة.",
      },
    ],
  },

  addresses: {
    heading: { en: "Both ends of the journey", ar: "طرفا الرحلة" },
    lead: {
      en: "The further apart two cities are, the more the door-to-door part is what you are actually buying.",
      ar: "كلما تباعدت مدينتان كان ما تشتريه فعلًا هو الجزء الذي من الباب إلى الباب.",
    },
    pickup: {
      heading: { en: "Leaving Riyadh", ar: "المغادرة من الرياض" },
      body: {
        en: "A home or hotel address, an office, or King Khalid International — an airport costs the same as its city here as everywhere else on this site. Given the hour this journey wants to start at, say in the enquiry whether you are leaving from where you slept or straight off a flight, because the two are planned differently.",
        ar: "عنوان منزل أو فندق أو مكتب أو مطار الملك خالد الدولي — والمطار بسعر مدينته هنا كما في سائر هذا الموقع. وبالنظر إلى الساعة التي تريد هذه الرحلة أن تبدأ فيها، اذكر في الاستفسار هل تنطلق من حيث بتّ أم من طائرة للتو، فالحالتان تُخطَّطان على نحوين.",
      },
    },
    dropoff: {
      heading: { en: "Arriving in Kuwait", ar: "الوصول إلى الكويت" },
      body: {
        en: "Kuwait City is what the card prices, and the city is not the only address in the country. Name the district, the hotel or the street you actually want. After a day on the road, the difference between being set down at your door and being set down near it is not a small one.",
        ar: "مدينة الكويت هي ما تُسعّره القائمة، وليست المدينة كل عناوين البلد. فاذكر الحي أو الفندق أو الشارع الذي تريده فعلًا. فبعد يوم على الطريق، ليس الفرق بين أن تُنزَل عند بابك وأن تُنزَل قريبًا منه فرقًا صغيرًا.",
      },
    },
  },

  faqHeading: {
    en: "Riyadh to Kuwait: what people ask",
    ar: "من الرياض إلى الكويت: ما يسأل عنه الناس",
  },

  faqs: [
    {
      question: {
        en: "Why does only one vehicle have a price on this route?",
        ar: "لماذا لا يحمل سعرًا في هذا المسار إلا مركبة واحدة؟",
      },
      answer: {
        en: "Because that is how the owner's rate card is written for this journey. It gives a standing figure for the seven-seat SUV and marks the sedan, the mid-size SUV and the van \"Ask us\", meaning they are priced per journey rather than from a published number. All four can be asked for. We publish the card as it stands rather than filling the gaps with estimates of our own.",
        ar: "لأن هكذا كُتبت قائمة أسعار المالك لهذه الرحلة. فهي تمنح رقمًا ثابتًا لسيارة السبعة مقاعد، وتضع على السيدان والدفع الرباعي المتوسط والفان «اسألنا»، بمعنى أنها تُسعَّر لكل رحلة لا من رقم منشور. وكلها يمكن طلبها. وننشر القائمة كما هي ولا نملأ فراغاتها بتقديرات من عندنا.",
      },
    },
    {
      question: {
        en: "The price was quoted to me in Kuwaiti dinars. Is that the same journey?",
        ar: "سُعّرت لي الرحلة بالدينار الكويتي. أهي الرحلة نفسها؟",
      },
      answer: {
        en: "Very likely yes. The rate card writes this one route in both currencies, putting the riyal figure at about three hundred Kuwaiti dinars, so the journey gets described either way depending on who is describing it. Rather than reason from the conversion, ask for the written quotation: it states one figure, and that is the one that governs.",
        ar: "الأرجح نعم. فقائمة الأسعار تكتب هذا المسار وحده بالعملتين، فتضع رقم الريال عند نحو ثلاثمئة دينار كويتي، فتُوصف الرحلة بهذا أو بذاك بحسب الواصف. وبدل الاستدلال بالتحويل، اطلب عرض السعر المكتوب: فهو يذكر رقمًا واحدًا، وهو الحاكم.",
      },
    },
    {
      question: {
        en: "Would it be cheaper to travel to Dammam first and go on from there?",
        ar: "هل الأوفر أن نسافر إلى الدمام أولًا ثم نكمل منها؟",
      },
      answer: {
        en: "Only if you were going to the Eastern Province anyway. Dammam to Kuwait is a much shorter journey and priced accordingly, but Dammam is not on the road from Riyadh to Kuwait — going that way adds distance rather than saving it. Two legs bought separately also means two quotations and a handover in between. If the Eastern Province is genuinely part of your trip, tell us and we will plan it that way.",
        ar: "فقط إن كنت متجهًا إلى المنطقة الشرقية أصلًا. فالدمام إلى الكويت رحلة أقصر كثيرًا ومسعّرة على ذلك، لكن الدمام ليست على طريق الرياض إلى الكويت — فالذهاب من هناك يزيد المسافة ولا يوفرها. وشراء مرحلتين منفصلتين يعني أيضًا عرضَي سعر وانتقالًا بينهما. فإن كانت المنطقة الشرقية جزءًا حقيقيًّا من رحلتك فأخبرنا لنخطّطها كذلك.",
      },
    },
    {
      question: {
        en: "What time should we leave Riyadh to arrive in daylight?",
        ar: "متى ننطلق من الرياض لنصل في النهار؟",
      },
      answer: {
        en: "Work backwards from seven and a half hours of driving and then leave room for the border and for stopping, because neither is optional and only one of them is predictable. An early morning departure is what makes a daylight arrival realistic. We will not promise an arrival time, and you should be wary of anyone who does on a journey with a border in it.",
        ar: "احسب رجوعًا من سبع ساعات ونصف قيادة ثم اترك متسعًا للمعبر وللتوقف، فليس أيّهما اختياريًّا وليس إلا أحدهما متوقَّعًا. والانطلاق في أول الصباح هو ما يجعل الوصول نهارًا واقعيًّا. ولن نَعِد بساعة وصول، وحريّ بك أن تحذر من يَعِد بها في رحلة فيها معبر.",
      },
    },
    {
      question: {
        en: "There are six of us. Is the published figure the one that applies?",
        ar: "نحن ستة. هل الرقم المنشور هو ما ينطبق علينا؟",
      },
      answer: {
        en: "Six people fall inside the category the card prices here, which is listed at up to seven passengers, so that published figure is the starting price to reason from. Luggage is the part worth saying out loud: six passengers with a week's bags each is a different proposition from six travelling light, and on a journey this long it is what decides whether one vehicle is the right answer. Send the number of bags with the enquiry and the written quotation comes back against something that actually fits.",
        ar: "ستة أشخاص يقعون داخل الفئة التي تُسعّرها القائمة هنا، وهي مذكورة بحتى سبعة ركاب، فذلك الرقم المنشور هو سعر البداية الذي يُبنى عليه. والأمتعة هي ما يحسن التصريح به: فستة ركاب مع حقائب أسبوع لكل واحد غير ستة يسافرون بخفة، وفي رحلة بهذا الطول هي ما يحسم هل المركبة الواحدة هي الجواب. فأرسل عدد الحقائب مع الاستفسار ليعود عرض السعر المكتوب على ما يتسع فعلًا.",
      },
    },
  ],

  related: [
    {
      routeKey: "dammamToKuwait",
      label: { en: "Dammam to Kuwait", ar: "الدمام إلى الكويت" },
      note: {
        en: "The shorter way in, from the Eastern Province — 470 km, and the sedan carries a published price.",
        ar: "الطريق الأقصر من المنطقة الشرقية — 470 كم، وللسيدان سعر منشور.",
      },
    },
    {
      routeKey: "saudiToKuwait",
      label: { en: "Saudi Arabia to Kuwait", ar: "السعودية إلى الكويت" },
      note: {
        en: "The country page: both crossings, and the pickups available from elsewhere in the Kingdom.",
        ar: "صفحة البلد: المعبران، والاستقبال المتاح من مواضع أخرى في المملكة.",
      },
    },
    {
      routeKey: "riyadhToBahrain",
      label: { en: "Riyadh to Bahrain", ar: "الرياض إلى البحرين" },
      note: {
        en: "The capital's other Gulf crossing: east instead of north-east, and it ends on a causeway.",
        ar: "معبر العاصمة الخليجي الآخر: شرقًا بدل الشمال الشرقي، وينتهي على جسر.",
      },
    },
    {
      routeKey: "riyadhToDoha",
      label: { en: "Riyadh to Doha", ar: "الرياض إلى الدوحة" },
      note: {
        en: "The third capital-to-capital drive out of Riyadh, south-east through Salwa.",
        ar: "ثالث الرحلات بين العاصمتين انطلاقًا من الرياض، جنوبًا شرقًا عبر سلوى.",
      },
    },
    {
      routeKey: "crossBorderTransfers",
      label: { en: "All cross-border transfers", ar: "جميع الرحلات عبر الحدود" },
      note: {
        en: "Every country we drive to, and what each crossing is like before you commit to one.",
        ar: "كل بلد نقود إليه، وكيف هو كل معبر قبل أن تلتزم بواحد.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "A day north-east", ar: "يوم شمالًا شرقًا" },
    heading: {
      en: "Ask for a Riyadh to Kuwait price",
      ar: "اطلب سعر الرياض إلى الكويت",
    },
    body: {
      en: "Where we collect you in Riyadh, the address in Kuwait, the date, and — this one matters here — how many of you are travelling and how much luggage. We reply with a written starting price for the car that suits it.",
      ar: "من أين نستقبلك في الرياض، والعنوان في الكويت، والتاريخ، وهذا مهم هنا: كم عددكم وكم أمتعتكم. ونرد بسعر بداية مكتوب للسيارة التي تناسبها.",
    },
    button: { en: "Get a price for this journey", ar: "اطلب سعر هذه الرحلة" },
  },
};
