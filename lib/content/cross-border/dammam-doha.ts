import type { Bilingual } from "@/lib/i18n/config";
import type { RouteKey } from "@/lib/i18n/routes";
import type { SiteImageKey } from "@/lib/site-images";
import type { ClusterFaq, RelatedLink } from "@/lib/content/riyadh/types";
import type { RateKey } from "@/lib/content/long-haul/fares";
import type { OriginPanel } from "@/components/fares/origin-rate-panels";

/**
 * Dammam to Doha.
 *
 * ## The organising idea: the start city is on the price list
 *
 * Everywhere else on this site, Dammam, Al Khobar and Dhahran are quoted
 * together — the Eastern Province pages say so in those words, and it is
 * true of every other route the card prices. This corridor is the one
 * exception, and the card is explicit about it:
 *
 * - `dammamDoha` — 420 km. Mid-size SUV 1,000, full-size SUV 2,000.
 * - `alKhobarDoha` — 400–420 km. Mid-size SUV 1,100, full-size SUV 2,200.
 *
 * Al Khobar is a few minutes further down the same coast and is priced
 * **higher**, not lower. That is the one fact this page has that no other
 * page on the site can claim, so it is the spine.
 *
 * It is also the fact most tempting to quietly smooth over. Publishing one
 * figure for "the Eastern Province" would read more cleanly and would be
 * wrong, and someone starting in Al Khobar would find the difference at
 * quotation stage instead of here.
 *
 * ### No reason is offered for the difference
 *
 * None is known. The rate card prices journeys; it does not explain them.
 * A guess — a different approach road, a different arrangement beyond the
 * border, a rounding convention — would be a claim about how the service
 * runs that nobody has made. The page states both figures, says plainly
 * that it is publishing what the card says, and points at the written
 * quotation, which is where the arrangement for a given journey is
 * actually settled.
 *
 * ## What this page must not take from its neighbours
 *
 * Three pages already cover ground near this one and each keeps its idea:
 *
 * - `countries.ts` → `qatar` owns **"Qatar has one land border in the
 *   world"** and the question of how far you are from that single gate.
 * - `long-haul/riyadh-doha.ts` owns **two drives stacked around one gate**,
 *   and the 2017–21 closure question.
 * - `long-haul/doha-riyadh.ts` owns **the border coming early westbound**.
 *
 * So this page does not re-argue the geography of Salwa. It names the
 * crossing, states what the card prices, and sends anyone who wants the
 * gate itself to the Qatar page.
 *
 * ## The third record
 *
 * `dammamSalwaBorder` — 300 km to the crossing — is the only place on this
 * corridor with a published **sedan** price at all, 500 SAR. Its mid-size
 * and full-size SUV figures match the full run to Doha exactly. Both facts
 * are published as they stand, unexplained, for the reason above.
 *
 * ## Entity grounding
 *
 * Real and checkable: Dammam, Al Khobar, Dhahran, Salwa, Abu Samra facing
 * it on the Qatari side, Doha, King Fahd International Airport. Emitted as
 * `Place` entities and linked internally wherever a page exists.
 */
export type DammamDohaPage = {
  routeKey: RouteKey;
  /** The record the hero's floor and the Offer are taken from. */
  headlineRateKey: RateKey;
  heroImageKey: SiteImageKey;
  bandImageKey: SiteImageKey;
  seo: { title: Bilingual<string>; description: Bilingual<string> };
  crumbLabel: Bilingual<string>;

  hero: {
    eyebrow: Bilingual<string>;
    h1: Bilingual<string>;
    lead: Bilingual<string>;
    /** The two origins, side by side. The page's argument, up front. */
    origins: {
      city: Bilingual<string>;
      price: Bilingual<string>;
      basis: Bilingual<string>;
    }[];
    originsNote: Bilingual<string>;
  };

  /** The honest section about why there are two figures. */
  difference: {
    heading: Bilingual<string>;
    paragraphs: Bilingual<string>[];
  };

  /** Every priced record on this corridor, as panels. */
  pricing: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    panels: OriginPanel[];
    footnote: Bilingual<string>;
  };

  /** Where in Qatar the car actually goes. */
  arrival: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    items: { name: Bilingual<string>; detail: Bilingual<string> }[];
  };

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

export const dammamToDoha: DammamDohaPage = {
  routeKey: "dammamToDoha",
  headlineRateKey: "dammamDoha",
  heroImageKey: "dest-doha",
  bandImageKey: "svc-intercity",

  seo: {
    title: {
      en: "Dammam to Doha Private Car | From 1,000 SAR",
      ar: "سيارة خاصة من الدمام إلى الدوحة | من 1000 ريال",
    },
    description: {
      en: "Private car and driver from Dammam or Al Khobar to Doha by the Salwa crossing. 420 km, about five hours plus the border. Dammam and Al Khobar are priced separately — both figures published.",
      ar: "سيارة خاصة وسائق من الدمام أو الخبر إلى الدوحة عبر منفذ سلوى. 420 كم، نحو خمس ساعات إضافة إلى المعبر. والدمام والخبر مُسعَّرتان على حدة — والرقمان منشوران.",
    },
  },
  crumbLabel: { en: "Dammam to Doha", ar: "من الدمام إلى الدوحة" },

  hero: {
    eyebrow: {
      en: "Cross-border · Saudi Arabia → Qatar",
      ar: "عبر الحدود · السعودية ← قطر",
    },
    h1: {
      en: "Private car from Dammam to Doha",
      ar: "سيارة خاصة من الدمام إلى الدوحة",
    },
    lead: {
      en: "On almost every other route we price, Dammam, Al Khobar and Dhahran are quoted as one place. This is the exception: the rate card gives Al Khobar its own figure, and it is higher than Dammam's. Both are below, because finding that out at quotation stage would be the wrong way round.",
      ar: "في كل مسار تقريبًا نُسعّره تُسعَّر الدمام والخبر والظهران مكانًا واحدًا. وهذا هو الاستثناء: فقائمة الأسعار تمنح الخبر رقمها الخاص، وهو أعلى من رقم الدمام. والرقمان أدناه، لأن معرفة ذلك عند عرض السعر هي الترتيب الخطأ.",
    },
    origins: [
      {
        city: { en: "From Dammam", ar: "من الدمام" },
        price: { en: "1,000 SAR", ar: "1000 ريال" },
        basis: {
          en: "Mid-size SUV · 420 km",
          ar: "دفع رباعي متوسط · 420 كم",
        },
      },
      {
        city: { en: "From Al Khobar", ar: "من الخبر" },
        price: { en: "1,100 SAR", ar: "1100 ريال" },
        basis: {
          en: "Mid-size SUV · 400–420 km",
          ar: "دفع رباعي متوسط · 400–420 كم",
        },
      },
    ],
    originsNote: {
      en: "Starting prices for the whole vehicle, one way. The full-size SUV follows the same split: 2,000 from Dammam, 2,200 from Al Khobar.",
      ar: "أسعار تبدأ منها للمركبة كاملة ذهابًا. ويتبع الدفع الرباعي الكبير الانقسام نفسه: 2000 من الدمام و2200 من الخبر.",
    },
  },

  difference: {
    heading: {
      en: "Why there are two figures, and what we will not tell you",
      ar: "لماذا رقمان، وما لن نقوله لك",
    },
    paragraphs: [
      {
        en: "The rate card holds Dammam to Doha and Al Khobar to Doha as two separate records, at two different prices, for a journey that covers much the same distance on much the same road. We publish what the card says.",
        ar: "تحتفظ قائمة الأسعار بالدمام إلى الدوحة والخبر إلى الدوحة سجلّين منفصلين، بسعرين مختلفين، لرحلة تقطع المسافة نفسها تقريبًا على الطريق نفسه تقريبًا. ونحن ننشر ما تقوله القائمة.",
      },
      {
        en: "What we will not do is invent a reason for the difference. A different approach road, a different arrangement past the border, a rounding convention — each of those is a plausible story and none of them is something we have been told. Publishing a guess as an explanation would be worse than publishing no explanation.",
        ar: "والذي لن نفعله هو اختلاق سبب لهذا الفرق. فطريق وصول مختلف، أو ترتيب مختلف بعد الحدود، أو عُرف في التقريب — كلٌّ منها حكاية محتملة، وما قيل لنا شيء منها. ونشر تخمين بوصفه تفسيرًا أسوأ من ألّا نفسّر.",
      },
      {
        en: "What the quotation does settle, in writing and before you accept it, is the figure for your actual journey and how it is arranged — including whether one vehicle runs the whole way. Ask, and that is what comes back.",
        ar: "أما ما يحسمه عرض السعر، كتابةً وقبل قبولك له، فهو رقم رحلتك الفعلية وكيفية ترتيبها — بما في ذلك هل تمضي مركبة واحدة طوال الطريق. فاسأل، وهذا ما يعود إليك.",
      },
    ],
  },

  pricing: {
    heading: { en: "Everything the card prices on this road", ar: "كل ما تُسعّره القائمة على هذا الطريق" },
    lead: {
      en: "Three records, three journeys. The two to Doha differ only in where they start; the third stops at the crossing and is the only one on this corridor with a published sedan price.",
      ar: "ثلاثة سجلّات، ثلاث رحلات. فالرحلتان إلى الدوحة لا تختلفان إلا في نقطة الانطلاق؛ أما الثالثة فتقف عند المعبر، وهي الوحيدة في هذا الممر بسعر سيدان منشور.",
    },
    panels: [
      {
        id: "dammam-doha",
        rateKey: "dammamDoha",
        label: { en: "Dammam", ar: "الدمام" },
        endsAt: { en: "Doha", ar: "الدوحة" },
        accent: "palm",
      },
      {
        id: "khobar-doha",
        rateKey: "alKhobarDoha",
        label: { en: "Al Khobar", ar: "الخبر" },
        endsAt: { en: "Doha", ar: "الدوحة" },
        note: {
          en: "Priced separately on the card, and higher than Dammam, for a near-identical distance. Published as it stands.",
          ar: "مُسعَّرة على حدة في القائمة، وأعلى من الدمام، لمسافة تكاد تكون واحدة. وتُنشر كما هي.",
        },
        accent: "brass",
      },
      {
        id: "dammam-salwa",
        rateKey: "dammamSalwaBorder",
        label: { en: "Dammam", ar: "الدمام" },
        endsAt: { en: "the Salwa crossing", ar: "منفذ سلوى" },
        note: {
          en: "The Saudi leg on its own. The only sedan figure published on this corridor, and the SUV figures match the full run to Doha.",
          ar: "الشقّ السعودي وحده. وهو سعر السيدان الوحيد المنشور في هذا الممر، وأرقام الدفع الرباعي فيه تطابق الرحلة الكاملة إلى الدوحة.",
        },
        accent: "ink",
      },
    ],
    footnote: {
      en: "Every figure is a starting price for the whole vehicle, one way, in Saudi riyals — not per person. A pickup at the city's airport costs the same as the city itself. The exact price depends on the two addresses, the date and the vehicle, and it is confirmed in writing before anything is booked.",
      ar: "كل رقم سعر ابتدائي للمركبة كاملة ذهابًا بالريال السعودي — لا للفرد. والاستقبال في مطار المدينة بسعر المدينة نفسه. ويعتمد السعر الدقيق على العنوانين والتاريخ والمركبة، ويُؤكَّد كتابةً قبل أي حجز.",
    },
  },

  arrival: {
    heading: { en: "Where in Qatar", ar: "أين في قطر" },
    lead: {
      en: "The 420 km is measured to Doha. Anywhere else in the country is quoted on the distance beyond it, and told to you before you accept, never afterwards.",
      ar: "تُقاس الـ420 كم إلى الدوحة. وأي مكان آخر في البلاد يُسعَّر على المسافة الزائدة، ويُقال لك قبل قبولك لا بعده.",
    },
    items: [
      {
        name: { en: "Doha", ar: "الدوحة" },
        detail: {
          en: "A hotel, a house or an office anywhere in the city. This is the address the published figure is quoted to.",
          ar: "فندق أو منزل أو مكتب في أي مكان بالمدينة. وإلى هذا العنوان يُسعَّر الرقم المنشور.",
        },
      },
      {
        name: { en: "Hamad International Airport", ar: "مطار حمد الدولي" },
        detail: {
          en: "An airport is priced the same as the city it serves, so a run to the terminal costs no more than a run into Doha. Give the flight number rather than a clock time.",
          ar: "المطار بسعر المدينة التي يخدمها، فالرحلة إلى المبنى لا تكلّف أكثر من الرحلة إلى الدوحة. وأعطِ رقم الرحلة بدل توقيت الساعة.",
        },
      },
      {
        name: { en: "Al Wakrah and Al Khor", ar: "الوكرة والخور" },
        detail: {
          en: "Addresses outside the capital are quoted on the extra distance rather than treated as a Doha drop-off.",
          ar: "العناوين خارج العاصمة تُسعَّر على المسافة الزائدة لا تُعامَل معاملة التوصيل في الدوحة.",
        },
      },
    ],
  },

  pickup: {
    heading: { en: "Where we collect you", ar: "من أين نستقبلك" },
    paragraphs: [
      {
        en: "A hotel, a house or an office in Dammam, Al Khobar or Dhahran. Say which city, because on this one route it changes the figure — on every other route we price, the three are quoted together and it does not.",
        ar: "فندق أو منزل أو مكتب في الدمام أو الخبر أو الظهران. وقل أي مدينة، فعلى هذا المسار وحده يتغيّر الرقم — أما في كل مسار آخر نُسعّره فالثلاث تُسعَّر معًا ولا يتغيّر.",
      },
      {
        en: "A pickup at King Fahd International costs the same as one in the city, so a flight landing at DMM and continuing to Doha is one booking rather than two. Send the pickup address, the address in Qatar, the date and the number of passengers with luggage, and that is enough for a written quotation. If you are nine travelling together, say nine.",
        ar: "والاستقبال في مطار الملك فهد الدولي بسعر المدينة نفسه، فالرحلة التي تهبط في الدمام وتواصل إلى الدوحة حجزٌ واحد لا حجزان. أرسل عنوان الاستقبال، والعنوان في قطر، والتاريخ، وعدد الركاب مع الأمتعة، وهذا يكفي لعرض سعر مكتوب. وإن كنتم تسعة مسافرين فقل تسعة.",
      },
    ],
  },

  border: {
    heading: { en: "At the crossing", ar: "عند المعبر" },
    paragraphs: [
      {
        en: "The route uses the Salwa crossing, which faces Abu Samra on the Qatari side. It is run by the two countries' own authorities, and what happens there is theirs to decide, not ours to predict. We name the gate the journey uses and leave the procedure to the people who run it.",
        ar: "يسلك المسار منفذ سلوى، ويقابله أبو سمرة من الجانب القطري. وتديره الجهات الرسمية في البلدين، وما يجري فيه قرارها لا توقُّعنا. فنحن نسمّي البوابة التي تسلكها الرحلة، ونترك الإجراء لمن يتولّاه.",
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
      en: "Starting somewhere other than the Eastern Province, or want the crossing itself rather than this route? The Saudi Arabia to Qatar page covers the gate and the journeys to it from across the Kingdom.",
      ar: "أتنطلق من غير المنطقة الشرقية، أو تريد المعبر نفسه لا هذا المسار؟ صفحة من السعودية إلى قطر تغطي البوابة والرحلات إليها من أنحاء المملكة.",
    },
    guideRouteKey: "saudiToQatar",
  },

  faqs: [
    {
      question: {
        en: "What does a private car from Dammam to Doha cost?",
        ar: "كم تكلّف سيارة خاصة من الدمام إلى الدوحة؟",
      },
      answer: {
        en: "From 1,000 SAR for a mid-size SUV and from 2,000 SAR for a full-size SUV, per vehicle and one way. Starting in Al Khobar the same journey is 1,100 and 2,200. The sedan and the van run the route but are priced per journey rather than from a published figure. Every figure is a starting price and the exact one is confirmed in writing before you book.",
        ar: "من 1000 ريال للدفع الرباعي المتوسط ومن 2000 ريال للدفع الرباعي الكبير، للمركبة ذهابًا. وبالانطلاق من الخبر تكون الرحلة نفسها 1100 و2200. أما السيدان والفان فيعملان على المسار لكن يُسعَّران لكل رحلة لا من رقم منشور. وكل رقم سعر ابتدائي، ويُؤكَّد الدقيق كتابةً قبل الحجز.",
      },
    },
    {
      question: {
        en: "Why is Al Khobar more expensive than Dammam for the same journey?",
        ar: "لماذا الخبر أغلى من الدمام للرحلة نفسها؟",
      },
      answer: {
        en: "We do not know, and we would rather say so than guess. The rate card holds the two as separate records at 1,000 and 1,100 for a mid-size SUV, and we publish what it says rather than averaging the two into one tidier number. The quotation for your actual journey states the figure and how it is arranged, in writing, before you accept it.",
        ar: "لا نعرف، ونؤثر قول ذلك على التخمين. فقائمة الأسعار تحتفظ بالاثنتين سجلّين منفصلين عند 1000 و1100 للدفع الرباعي المتوسط، ونحن ننشر ما تقوله لا أن نوسّط الرقمين في رقم أرتب. وعرض السعر لرحلتك الفعلية يذكر الرقم وكيفية الترتيب، كتابةً، قبل قبولك له.",
      },
    },
    {
      question: {
        en: "Is there a price for a sedan to Doha?",
        ar: "هل هناك سعر للسيدان إلى الدوحة؟",
      },
      answer: {
        en: "Not a published one. The card reads \"ask us\" for the sedan and the van on both runs to Doha, which means they are available and quoted per journey, not that they are unavailable. The one published sedan figure on this corridor is 500 SAR as far as the Salwa crossing. Ask and you will get a figure in writing.",
        ar: "ليس سعرًا منشورًا. فالقائمة تقول «اسألنا» للسيدان والفان في الرحلتين إلى الدوحة، ومعنى ذلك أنهما متاحان ويُسعَّران لكل رحلة، لا أنهما غير متاحين. وسعر السيدان المنشور الوحيد في هذا الممر 500 ريال حتى منفذ سلوى. فاسأل ليصلك رقم مكتوب.",
      },
    },
    {
      question: {
        en: "Can you take us only as far as the Salwa crossing?",
        ar: "هل يمكنكم إيصالنا إلى منفذ سلوى فقط؟",
      },
      answer: {
        en: "Yes. The card prices Dammam to Salwa as its own journey, 300 km and about three hours of driving, from 500 SAR for a sedan, 1,000 for a mid-size SUV and 2,000 for a full-size SUV. Say in the enquiry that you are stopping at the border and it is quoted on that basis.",
        ar: "نعم. تُسعّر القائمة الدمام إلى سلوى رحلةً قائمة بذاتها، 300 كم ونحو ثلاث ساعات قيادة، من 500 ريال للسيدان و1000 للدفع الرباعي المتوسط و2000 للكبير. فاذكر في الطلب أنك تقف عند الحدود ليُسعَّر على هذا الأساس.",
      },
    },
    {
      question: {
        en: "How much of the journey is inside Saudi Arabia?",
        ar: "كم من الرحلة داخل السعودية؟",
      },
      answer: {
        en: "Most of it. The card prices Dammam to the Salwa crossing at 300 km and about three hours, and Dammam to Doha at 420 km and about four and a half to five hours of driving — so roughly three-quarters of the distance is Saudi road and the rest is inside Qatar. Neither figure includes the border itself, because how long that takes is decided by the authorities on the day and is not ours to promise.",
        ar: "أكثرها. فالقائمة تُسعّر الدمام إلى منفذ سلوى بـ 300 كم ونحو ثلاث ساعات، والدمام إلى الدوحة بـ 420 كم ونحو أربع ساعات ونصف إلى خمس قيادة — فنحو ثلاثة أرباع المسافة طريق سعودي والباقي داخل قطر. ولا يشمل الرقمان المعبر نفسه، لأن مدّته تقرّرها الجهات الرسمية في حينه وليست مما نَعِد به.",
      },
    },
    {
      question: {
        en: "Is the price the same coming back from Doha?",
        ar: "هل السعر نفسه عند العودة من الدوحة؟",
      },
      answer: {
        en: "Yes. The rate card marks this route in both directions, so Doha to Dammam reads the same record and the same figures, and the Al Khobar record works the same way. Put both legs in the one enquiry and both are quoted in writing before you accept anything.",
        ar: "نعم. فقائمة الأسعار تضع هذا المسار في الاتجاهين، فالدوحة إلى الدمام تقرأ السجلّ نفسه والأرقام نفسها، وسجلّ الخبر يعمل كذلك. فضع الرحلتين في طلب واحد ليُسعَّرا كتابةً قبل قبولك لأي شيء.",
      },
    },
    {
      question: {
        en: "Can you take us somewhere in Qatar other than Doha?",
        ar: "هل يمكنكم إيصالنا إلى مكان في قطر غير الدوحة؟",
      },
      answer: {
        en: "Yes. The published 420 km is measured to Doha, so Al Wakrah, Al Khor or any other address is quoted on the distance beyond it — and that figure is told to you before you accept, never added afterwards. Hamad International is priced the same as Doha itself, since an airport costs what the city it serves costs.",
        ar: "نعم. فالـ 420 كم المنشورة تُقاس إلى الدوحة، فالوكرة أو الخور أو أي عنوان آخر يُسعَّر على المسافة الزائدة — ويُقال لك ذلك الرقم قبل قبولك لا يُضاف بعده. ومطار حمد الدولي بسعر الدوحة نفسها، إذ المطار بسعر المدينة التي يخدمها.",
      },
    },
    {
      question: {
        en: "What do we need in order to enter Qatar?",
        ar: "ماذا نحتاج لدخول قطر؟",
      },
      answer: {
        en: "That depends on your nationality, your documents and the regulations in force on the day, and it differs between passengers in the same car. Check it with the official immigration and border authorities for Saudi Arabia and Qatar. Booking a vehicle is not permission to cross, and we do not advise on entry requirements.",
        ar: "يعتمد ذلك على جنسيتك ووثائقك والأنظمة السارية في حينه، ويختلف بين ركاب في السيارة نفسها. فتحقّق منه لدى جهات الجوازات والحدود الرسمية في السعودية وقطر. وحجز المركبة ليس إذنًا بالعبور، ونحن لا نفتي في شروط الدخول.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "Say which city you are starting in", ar: "قل من أي مدينة تنطلق" },
    heading: {
      en: "Tell us where you are starting and where you are going",
      ar: "أخبرنا من أين تنطلق وإلى أين تقصد",
    },
    body: {
      en: "Send the pickup address — Dammam, Al Khobar or Dhahran — the address in Qatar or the fact that you are stopping at Salwa, the date and how many of you are travelling. You will get a written quotation naming the vehicle and the figure before anything is confirmed.",
      ar: "أرسل عنوان الاستقبال — الدمام أو الخبر أو الظهران — والعنوان في قطر أو كونك تقف عند سلوى، والتاريخ، وعددكم. وستصلك عرض سعر مكتوب يسمّي المركبة والرقم قبل أي تأكيد.",
    },
    button: { en: "Request a price", ar: "اطلب سعرًا" },
  },

  related: [
    {
      routeKey: "saudiToQatar",
      label: {
        en: "Saudi Arabia to Qatar, from anywhere",
        ar: "من السعودية إلى قطر، من أي مكان",
      },
      note: {
        en: "The Salwa crossing itself, and the journeys to it from across the Kingdom rather than from the Eastern Province alone.",
        ar: "منفذ سلوى نفسه، والرحلات إليه من أنحاء المملكة لا من المنطقة الشرقية وحدها.",
      },
    },
    {
      routeKey: "riyadhToDoha",
      label: { en: "Riyadh to Doha", ar: "من الرياض إلى الدوحة" },
      note: {
        en: "The longer approach to the same gate, 570–600 km, with its own published figures and the question of whether the crossing is open.",
        ar: "المقاربة الأطول للبوابة نفسها، 570–600 كم، بأرقامها المنشورة ومسألة هل المعبر مفتوح.",
      },
    },
    {
      routeKey: "dammam",
      label: { en: "Dammam, Al Khobar & Dhahran", ar: "الدمام والخبر والظهران" },
      note: {
        en: "The hub for the three cities, where — on every route but this one — they are quoted together.",
        ar: "الصفحة الرئيسية للمدن الثلاث، حيث تُسعَّر معًا — في كل مسار إلا هذا.",
      },
    },
    {
      routeKey: "dammamToKuwait",
      label: { en: "Dammam to Kuwait, from 500 SAR", ar: "من الدمام إلى الكويت، من 500 ريال" },
      note: {
        en: "The other long border run from the same three cities, north up the coast through Jubail and Khafji.",
        ar: "رحلة الحدود الطويلة الأخرى من المدن الثلاث نفسها، شمالًا على الساحل عبر الجبيل والخفجي.",
      },
    },
    {
      routeKey: "dammamToBahrain",
      label: { en: "Dammam to Bahrain, from 500 SAR", ar: "من الدمام إلى البحرين، من 500 ريال" },
      note: {
        en: "The short one: eighty kilometres over the King Fahd Causeway, about an hour of driving.",
        ar: "القصيرة: ثمانون كيلومترًا عبر جسر الملك فهد، ونحو ساعة قيادة.",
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
