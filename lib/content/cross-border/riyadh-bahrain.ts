import type { Bilingual } from "@/lib/i18n/config";
import type { RouteKey } from "@/lib/i18n/routes";
import type { SiteImageKey } from "@/lib/site-images";
import type { ClusterFaq, RelatedLink } from "@/lib/content/riyadh/types";
import type { RateKey } from "@/lib/content/long-haul/fares";

/**
 * Riyadh to Bahrain.
 *
 * ## Why this page exists alongside the two that already cover Bahrain
 *
 * `/dammam-to-bahrain/` answers an hour's drive from the Eastern Province and
 * is built as a clock. `/saudi-arabia-to-bahrain/` is the country page: it
 * chooses between pickups anywhere in the Kingdom and cannot commit to one
 * figure. Neither answers the capital, which is a different journey by an
 * order of magnitude — 458–482 km against 77–81, and most of a working day
 * each way rather than an afternoon.
 *
 * ## The organising idea — the land runs out
 *
 * Almost all of this journey is a road the site already documents. The rate
 * card puts Riyadh–Al Khobar at 405 km and this route at 458–482, and the
 * causeway is about 25 km of it. So roughly nine tenths of the drive is the
 * Eastern Province road, and the part that makes it an international journey
 * is a sliver at the end.
 *
 * The page is built to show that proportion rather than assert it: the
 * `approach` legs carry real kilometres and the component sizes them by those
 * numbers, so the sea segment is as thin on the screen as it is on the map.
 *
 * It also explains the rate card's own range honestly. 405 + 25 leaves
 * roughly 30–50 km on the Bahraini side, which is the difference between a
 * Manama address and one further out. That arithmetic is the page's one real
 * insight and nothing else on the site makes it.
 *
 * ## What is deliberately absent
 *
 * No crossing times, opening hours, lane guidance or procedure — the site's
 * standing rule on borders, and `/saudi-to-bahrain/` is the guide that sets
 * out what the authorities actually publish. No claim about which vehicle
 * makes the crossing: the rate card prices one category here and the page
 * says so rather than implying a fleet.
 */
export type RiyadhBahrainPage = {
  routeKey: RouteKey;
  rateKey: RateKey;
  /** The portrait hero: the causeway roadway, from the car. */
  heroImageKey: SiteImageKey;
  /** The destination, shown where the page arrives. */
  cityImageKey: SiteImageKey;
  /** The Eastern Province, where the land part of the drive ends. */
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
   * The page's spine. `km` is a real distance and the component lays the
   * legs out in proportion to it, so the drawing cannot disagree with the
   * numbers printed beneath it.
   *
   * `surface` decides how a leg is drawn, not what it claims: `sea` is the
   * causeway, which is the only part of any journey on this site that is not
   * on land.
   */
  approach: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    legs: {
      name: Bilingual<string>;
      km: number;
      surface: "land" | "sea";
      detail: Bilingual<string>;
    }[];
    /** The arithmetic behind the rate card's range, shown rather than hidden. */
    arithmetic: Bilingual<string>;
    footnote: Bilingual<string>;
  };

  drive: { heading: Bilingual<string>; paragraphs: Bilingual<string>[] };

  /** Which category the card prices here, stated plainly. */
  vehicle: {
    heading: Bilingual<string>;
    paragraphs: Bilingual<string>[];
  };

  addresses: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    pickup: { heading: Bilingual<string>; body: Bilingual<string> };
    dropoff: { heading: Bilingual<string>; body: Bilingual<string> };
  };

  border: {
    heading: Bilingual<string>;
    paragraphs: Bilingual<string>[];
    guideNote: Bilingual<string>;
    guideRouteKey: RouteKey;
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

export const riyadhToBahrain: RiyadhBahrainPage = {
  routeKey: "riyadhToBahrain",
  rateKey: "riyadhBahrain",
  heroImageKey: "causeway-approach",
  cityImageKey: "dest-manama",
  wayImageKey: "dest-khobar",

  seo: {
    title: {
      en: "Riyadh to Bahrain by Private Car | Across the Causeway",
      ar: "من الرياض إلى البحرين بسيارة خاصة | عبر الجسر",
    },
    description: {
      en: "Private car and driver from Riyadh to Manama and other Bahrain addresses — 458–482 km east, then the King Fahd Causeway. Starting prices per vehicle, confirmed in writing.",
      ar: "سيارة خاصة وسائق من الرياض إلى المنامة وعناوين البحرين — 458–482 كم شرقًا ثم جسر الملك فهد. أسعار بداية للمركبة تُعتمد كتابةً.",
    },
  },

  crumbLabel: { en: "Riyadh to Bahrain", ar: "الرياض إلى البحرين" },

  hero: {
    eyebrow: { en: "Riyadh · Bahrain", ar: "الرياض · البحرين" },
    h1: {
      en: "Riyadh to Bahrain by private car",
      ar: "من الرياض إلى البحرين بسيارة خاصة",
    },
    lead: {
      en: "You leave the capital heading east and spend most of the day on a road you could take to Al Khobar. Then the road runs out of land, lifts onto the causeway, and you finish the journey over open water in another country.",
      ar: "تغادر العاصمة شرقًا فتقضي معظم النهار على طريق يمكن أن يأخذك إلى الخبر. ثم تنتهي اليابسة بالطريق فيرتفع على الجسر، وتُتمّ الرحلة فوق الماء المفتوح في بلد آخر.",
    },
    figures: [
      { value: { en: "458–482 km", ar: "458–482 كم" }, label: { en: "Door to door", ar: "من الباب إلى الباب" } },
      { value: { en: "4½–5 hrs", ar: "4½–5 ساعات" }, label: { en: "Driving, before the border", ar: "قيادة، قبل المعبر" } },
      { value: { en: "~25 km", ar: "~25 كم" }, label: { en: "Of it over the sea", ar: "منها فوق البحر" } },
    ],
  },

  approach: {
    heading: {
      en: "Where the land runs out",
      ar: "حيث تنتهي اليابسة",
    },
    lead: {
      en: "This journey is not really one road. It is a long Saudi drive you could make for its own sake, a short bridge that changes the country you are in, and a last stretch on the far side. Drawn in proportion, the part that makes it international barely registers.",
      ar: "ليست هذه الرحلة طريقًا واحدًا في الحقيقة. بل هي رحلة سعودية طويلة تستحق أن تُقطع لذاتها، وجسر قصير يبدّل البلد الذي أنت فيه، ومسافة أخيرة في الجهة المقابلة. وإذا رُسمت بمقياسها الصحيح فإن الجزء الذي يجعلها دولية يكاد لا يظهر.",
    },
    legs: [
      {
        name: { en: "Riyadh to Al Khobar", ar: "الرياض إلى الخبر" },
        km: 405,
        surface: "land",
        detail: {
          en: "The Eastern Province road, and about nine tenths of the journey. We publish this leg on its own page, at its own price, because plenty of people want exactly this and no border at all.",
          ar: "طريق المنطقة الشرقية، وهو نحو تسعة أعشار الرحلة. وننشره في صفحة مستقلة بسعره الخاص، لأن كثيرين يريدون هذا بالضبط دون أي معبر.",
        },
      },
      {
        name: { en: "The King Fahd Causeway", ar: "جسر الملك فهد" },
        km: 25,
        surface: "sea",
        detail: {
          en: "About twenty-five kilometres of road built across the Gulf. It is the only land link Bahrain has with anywhere, and the only part of any journey on this site that is not on land.",
          ar: "نحو خمسة وعشرين كيلومترًا من طريق مُقام فوق الخليج. وهو صلة البحرين البرية الوحيدة بأي مكان، والجزء الوحيد في رحلات هذا الموقع كلها الذي ليس على اليابسة.",
        },
      },
      {
        name: { en: "Into Bahrain", ar: "داخل البحرين" },
        km: 40,
        surface: "land",
        detail: {
          en: "Roughly thirty to fifty kilometres, depending on your address — Manama is near the causeway's landfall, and a good deal of the island is further on.",
          ar: "نحو ثلاثين إلى خمسين كيلومترًا بحسب عنوانك — فالمنامة قريبة من مَخرج الجسر، وكثير من الجزيرة أبعد منها.",
        },
      },
    ],
    arithmetic: {
      en: "That last leg is why the rate card gives a range rather than a figure. Its own Riyadh–Al Khobar distance is 405 km and the causeway is about 25, which leaves something like 30 to 50 km on the Bahraini side — and 458 to 482 is exactly that spread. The range is not vagueness. It is your address.",
      ar: "وهذه المسافة الأخيرة هي سبب ذكر قائمة الأسعار نطاقًا لا رقمًا واحدًا. فمسافتها بين الرياض والخبر 405 كم، والجسر نحو 25، فيبقى نحو 30 إلى 50 كم في الجانب البحريني — و458 إلى 482 هي هذا الفارق بعينه. فالنطاق ليس إبهامًا، بل هو عنوانك.",
    },
    footnote: {
      en: "Distances are the rate card's, read against published route data. They describe the road, not a promise about the day: traffic, weather and the crossing all belong to the journey and none of them are ours to guarantee.",
      ar: "المسافات من قائمة الأسعار، مقروءةً مع بيانات الطرق المنشورة. وهي تصف الطريق لا تَعِد بشأن اليوم: فالازدحام والطقس والمعبر كلها من الرحلة، وليس شيء منها مما نضمنه.",
    },
  },

  drive: {
    heading: { en: "What the drive is actually like", ar: "كيف هي الرحلة فعلًا" },
    paragraphs: [
      {
        en: "East out of Riyadh the country opens and stays open. This is the Kingdom's busiest intercity corridor and it is built for the traffic it carries — dual carriageway nearly the whole way, with the towns strung along it at intervals that make stopping easy. Most of the day passes here, and it passes comfortably.",
        ar: "شرقًا من الرياض تنفتح البلاد وتبقى مفتوحة. وهذا أكثر ممرات المملكة بين المدن ازدحامًا، وهو مبنيّ لما يحمله — طريق مزدوج في عامة مساره، والمدن منظومة عليه على مسافات تجعل التوقف يسيرًا. ويمضي معظم النهار هنا، ويمضي مريحًا.",
      },
      {
        en: "The change comes late. Somewhere past Al Khobar the road turns towards the water, the land thins out, and then there is nothing either side of you but the Gulf. People who have driven it for years still look up at that point. It is a short stretch and it does not feel short.",
        ar: "ويأتي التحوّل متأخرًا. فبعد الخبر بقليل يتجه الطريق نحو الماء، وتضيق اليابسة، ثم لا يبقى عن يمينك ويسارك إلا الخليج. ومن قادها سنين ما زال يرفع بصره عند تلك النقطة. إنها مسافة قصيرة لكنها لا تبدو قصيرة.",
      },
      {
        en: "Because the long part comes first, the sensible shape of this trip is an early start. Leaving Riyadh in the morning puts the crossing in the afternoon rather than at the end of a tiring day, and it leaves room for the part of the journey nobody can schedule.",
        ar: "ولأن الجزء الطويل يأتي أولًا، فالشكل المعقول لهذه الرحلة انطلاقة مبكرة. فمغادرة الرياض صباحًا تجعل العبور بعد الظهر لا في آخر يوم مُتعب، وتترك متسعًا للجزء الذي لا يستطيع أحد جدولته.",
      },
    ],
  },

  vehicle: {
    heading: { en: "The car this price is for", ar: "السيارة التي هذا سعرها" },
    paragraphs: [
      {
        en: "The rate card publishes one figure on this route, and it is for the full-size SUV — the seven-seat category. That is not a hint that the other cars cannot make the journey. It means the card prices them per journey here instead of carrying a standing number, which is what \"Ask us\" means wherever you see it on this site.",
        ar: "تنشر قائمة الأسعار رقمًا واحدًا على هذا المسار، وهو للدفع الرباعي الكبير — فئة السبعة مقاعد. وليس هذا تلميحًا بأن السيارات الأخرى لا تقوى على الرحلة. بل يعني أن القائمة تُسعّرها هنا لكل رحلة بدل رقم ثابت، وهو معنى «اسألنا» حيثما رأيتها في هذا الموقع.",
      },
      {
        en: "So if there are two of you, ask rather than assume you are paying for seven seats. Tell us how many are travelling and how much luggage there is, and the written quotation comes back against the car that actually suits the journey.",
        ar: "فإن كنتما اثنين فاسأل ولا تفترض أنك تدفع ثمن سبعة مقاعد. أخبرنا بعدد المسافرين وحجم الأمتعة، ويعود عرض السعر المكتوب على السيارة التي تناسب الرحلة فعلًا.",
      },
    ],
  },

  addresses: {
    heading: { en: "Both ends of the journey", ar: "طرفا الرحلة" },
    lead: {
      en: "A private car is worth most on a route like this at the two ends, where a timetable would otherwise decide your day for you.",
      ar: "تبلغ السيارة الخاصة أعلى قيمتها في مسار كهذا عند الطرفين، حيث يتولى جدول زمني — لولاها — تقرير يومك عنك.",
    },
    pickup: {
      heading: { en: "Leaving Riyadh", ar: "المغادرة من الرياض" },
      body: {
        en: "A home or hotel address, an office, or King Khalid International — the airport costs the same as the city, as it does on every route here. Give us the address and the hour you want to be moving. If you are flying in and going straight on, send the flight number and the pickup follows the aircraft rather than the clock.",
        ar: "عنوان منزل أو فندق أو مكتب أو مطار الملك خالد الدولي — والمطار بسعر المدينة نفسه كما في كل مسار هنا. زوّدنا بالعنوان والساعة التي تريد التحرك فيها. وإن كنت قادمًا بطائرة ومتجهًا مباشرة، فأرسل رقم الرحلة ليتبع الاستقبال الطائرة لا الساعة.",
      },
    },
    dropoff: {
      heading: { en: "Arriving in Bahrain", ar: "الوصول إلى البحرين" },
      body: {
        en: "Manama is the common answer and it is not the only one. Name the actual address — the district, the hotel, the hospital, the street — because the last thirty to fifty kilometres are the part of this route that varies, and they are what moves the figure within the published range.",
        ar: "المنامة هي الجواب الشائع وليست الوحيد. فاذكر العنوان الحقيقي — الحي أو الفندق أو المستشفى أو الشارع — لأن الثلاثين إلى الخمسين كيلومترًا الأخيرة هي المتغيّر في هذا المسار، وهي التي تحرّك الرقم داخل النطاق المنشور.",
      },
    },
  },

  border: {
    heading: { en: "The crossing itself", ar: "المعبر نفسه" },
    paragraphs: [
      {
        en: "The causeway carries the border. What any one passenger needs in order to be let across depends on their nationality, their documents and the regulations in force that day, and two people sitting in the same car can have different answers. We do not advise on it, and a booking is not permission to cross. Check it with the official immigration and border authorities for both countries before you travel.",
        ar: "الجسر يحمل الحدود. وما يحتاجه كل راكب ليُسمح له بالعبور يعتمد على جنسيته ووثائقه والأنظمة السارية ذلك اليوم، وقد يختلف الجواب بين شخصين في السيارة نفسها. ولا نُفتي في ذلك، وليس الحجز إذنًا بالعبور. فتحقّق منه لدى جهات الجوازات والحدود الرسمية في البلدين قبل سفرك.",
      },
      {
        en: "We also will not put a number on how long the crossing takes, on this page or in a quotation. It is not ours to estimate, and an estimate is exactly the kind of thing a traveller plans a connection around. What we can tell you is the part we control: when the car collects you, what it costs, and whether the same vehicle continues on the far side — all of it written down before you accept.",
        ar: "ولن نضع رقمًا لمدة العبور، لا في هذه الصفحة ولا في عرض سعر. فليس ذلك مما نُقدّره، والتقدير هو بعينه ما يبني عليه المسافر ارتباطًا لاحقًا. وما نستطيع إخبارك به هو ما نتحكم فيه: متى تستقبلك السيارة، وكم تكلّف، وهل تُكمل المركبة نفسها في الجهة المقابلة — ويُكتب ذلك كله قبل قبولك.",
      },
    ],
    guideNote: {
      en: "We keep a separate guide to this crossing setting out what the Causeway Authority and Bahrain's visa portal actually publish, and marking plainly what could not be confirmed from an official source. Read it before you travel. This page is for arranging the car.",
      ar: "ولدينا دليل مستقل لهذا المعبر يبيّن ما تنشره فعلًا المؤسسة العامة للجسر وبوابة التأشيرات البحرينية، ويوسم بوضوح ما تعذّر تأكيده من مصدر رسمي. فاقرأه قبل سفرك. أما هذه الصفحة فلترتيب السيارة.",
    },
    guideRouteKey: "saudiToBahrain",
  },

  faqHeading: {
    en: "Riyadh to Bahrain: what people ask",
    ar: "من الرياض إلى البحرين: ما يسأل عنه الناس",
  },

  faqs: [
    {
      question: {
        en: "Is it worth driving from Riyadh when there are flights?",
        ar: "هل يستحق القيادة من الرياض مع وجود رحلات جوية؟",
      },
      answer: {
        en: "It depends on what you are carrying and who is with you. A flight wins on hours. A car wins when the party is large enough that seats add up, when there is real luggage, when you want to stop where you like, and when both ends of the trip are addresses rather than airports. On this route the car delivers you to a door in Bahrain; a flight delivers you to a terminal and leaves the rest to arrange.",
        ar: "يعتمد على ما تحمله ومن معك. فالطائرة تتفوق في الساعات. والسيارة تتفوق حين يكبر العدد فتتراكم أثمان المقاعد، وحين تكون الأمتعة حقيقية، وحين تريد التوقف حيث تشاء، وحين يكون طرفا الرحلة عنوانين لا مطارين. وفي هذا المسار توصلك السيارة إلى باب في البحرين؛ أما الطائرة فتوصلك إلى صالة وتترك لك ترتيب الباقي.",
      },
    },
    {
      question: {
        en: "Why is the distance given as a range rather than one number?",
        ar: "لماذا تُذكر المسافة نطاقًا لا رقمًا واحدًا؟",
      },
      answer: {
        en: "Because the Saudi side of the journey is fixed and the Bahraini side is not. The road to the causeway is the same for everyone; what differs is how far past it you are going. Manama sits near where the causeway reaches land, and much of the island lies further on, so the total moves by thirty or forty kilometres depending on your address.",
        ar: "لأن الجانب السعودي من الرحلة ثابت والجانب البحريني ليس كذلك. فالطريق إلى الجسر واحد للجميع؛ وإنما يختلف كم تمضي بعده. فالمنامة قريبة من موضع بلوغ الجسر اليابسة، وكثير من الجزيرة أبعد، فيتحرك المجموع ثلاثين أو أربعين كيلومترًا بحسب عنوانك.",
      },
    },
    {
      question: {
        en: "Can we break the journey in Al Khobar or Dammam?",
        ar: "هل يمكن قطع الرحلة في الخبر أو الدمام؟",
      },
      answer: {
        en: "Yes, and on this route it is a reasonable thing to want, since the Eastern Province is most of the drive. Say so in the enquiry — a stop for a meal, a night, or an errand changes how the journey is planned and therefore what it is quoted at, so it belongs in the quotation rather than being raised on the day.",
        ar: "نعم، وهو مطلب معقول في هذا المسار، إذ إن المنطقة الشرقية معظم الطريق. فاذكره في الاستفسار — فالتوقف لوجبة أو ليلة أو حاجة يغيّر طريقة تخطيط الرحلة ومن ثم سعرها، فمكانه عرض السعر لا يوم السفر.",
      },
    },
    {
      question: {
        en: "Do you quote the return from Bahrain at the same price?",
        ar: "هل تُسعّرون العودة من البحرين بالسعر نفسه؟",
      },
      answer: {
        en: "The rate card marks this route as costing the same in both directions, so the published starting price applies whichever way you are going. A return is still quoted as its own journey, because the date, the hour and the two addresses are what the figure is built from, and a return leg rarely matches the outbound on all three.",
        ar: "تضع قائمة الأسعار هذا المسار بالسعر نفسه في الاتجاهين، فينطبق سعر البداية المنشور أيًّا كانت وجهتك. ومع ذلك تُسعَّر العودة رحلةً قائمة بذاتها، لأن التاريخ والساعة والعنوانين هي ما يُبنى عليه الرقم، وقلّما تطابق رحلةُ العودة الذهابَ في هذه الثلاثة جميعًا.",
      },
    },
    {
      question: {
        en: "Is this the same journey as Dammam to Bahrain with extra distance added?",
        ar: "هل هذه رحلة الدمام إلى البحرين نفسها مع مسافة إضافية؟",
      },
      answer: {
        en: "In road terms, largely yes — the last part is identical. In practical terms it is a different trip. Dammam to Bahrain is about an hour and people treat it as an outing; from Riyadh it is most of a working day each way, which changes when you leave, whether you come back the same day, and which vehicle makes sense. The two have separate pages and separate prices for that reason.",
        ar: "من حيث الطريق، نعم إلى حد بعيد — فالجزء الأخير متطابق. أما عمليًّا فهي رحلة مختلفة. فالدمام إلى البحرين نحو ساعة ويعدّها الناس نزهة؛ ومن الرياض هي معظم يوم عمل في كل اتجاه، وهذا يغيّر موعد انطلاقك، وهل تعود في اليوم نفسه، وأي مركبة تناسب. ولهذا لكلٍّ صفحته وسعره.",
      },
    },
  ],

  related: [
    {
      routeKey: "riyadhToAlKhobar",
      label: { en: "Riyadh to Al Khobar", ar: "الرياض إلى الخبر" },
      note: {
        en: "The same road, stopping on this side of the water — nine tenths of this journey, at its own price.",
        ar: "الطريق نفسه مع التوقف في هذه الجهة من الماء — تسعة أعشار هذه الرحلة بسعرها الخاص.",
      },
    },
    {
      routeKey: "dammamToBahrain",
      label: { en: "Dammam to Bahrain", ar: "الدمام إلى البحرين" },
      note: {
        en: "The short version: an hour from the Eastern Province, and the cheapest international route on the card.",
        ar: "النسخة القصيرة: ساعة من المنطقة الشرقية، وأرخص مسار دولي في القائمة.",
      },
    },
    {
      routeKey: "saudiToBahrain",
      label: { en: "The causeway crossing guide", ar: "دليل العبور على الجسر" },
      note: {
        en: "What the authorities publish about documents, insurance and fees — and what we could not confirm.",
        ar: "ما تنشره الجهات الرسمية عن الوثائق والتأمين والرسوم — وما تعذّر علينا تأكيده.",
      },
    },
    {
      routeKey: "saudiToBahrainTransfers",
      label: { en: "Saudi Arabia to Bahrain", ar: "السعودية إلى البحرين" },
      note: {
        en: "Pickups from elsewhere in the Kingdom, with the priced corridors side by side.",
        ar: "الاستقبال من مواضع أخرى في المملكة، مع المسارات المسعّرة جنبًا إلى جنب.",
      },
    },
    {
      routeKey: "riyadhToKuwait",
      label: { en: "Riyadh to Kuwait", ar: "الرياض إلى الكويت" },
      note: {
        en: "The capital's other Gulf crossing, north-east instead of east, and a longer day.",
        ar: "معبر العاصمة الخليجي الآخر، شمالًا شرقًا بدل الشرق، ويوم أطول.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "East, then over the water", ar: "شرقًا ثم فوق الماء" },
    heading: {
      en: "Ask for a Riyadh to Bahrain price",
      ar: "اطلب سعر الرياض إلى البحرين",
    },
    body: {
      en: "Where in Riyadh we collect you, the address in Bahrain, the date, the hour and how many of you are travelling. We reply with a written starting price and what it is based on.",
      ar: "من أين نستقبلك في الرياض، والعنوان في البحرين، والتاريخ والساعة وعددكم. ونرد بسعر بداية مكتوب وبما بُني عليه.",
    },
    button: { en: "Get a price for this journey", ar: "اطلب سعر هذه الرحلة" },
  },
};
