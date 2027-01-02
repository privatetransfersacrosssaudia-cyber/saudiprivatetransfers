import type { Bilingual } from "@/lib/i18n/config";
import type { SiteImageKey } from "@/lib/site-images";
import type { RouteKey } from "@/lib/i18n/routes";
import type { RateKey } from "@/lib/content/long-haul/fares";
import type { ClusterFaq, RelatedLink } from "@/lib/content/riyadh/types";

/**
 * Dammam ⇄ Dubai, in both directions.
 *
 * ## Why this is two pages and one file
 *
 * On the owner's rate card this is the only route priced with a `→` in each
 * direction at two different figures: 4,000 out of Dammam, 4,500 out of
 * Dubai, both for the full-size SUV, over the same 850–870 km of the same
 * road. Every other asymmetric row on the card is asymmetric because the
 * journeys differ; here they do not.
 *
 * That makes direction the page's subject rather than a detail of it, and it
 * is why there are two URLs. A single page would have to lead with one
 * figure and bury the other, and the buried one is the one half the readers
 * came for — the traveller sitting in Dubai is not served by a page headed
 * with the Dammam price.
 *
 * Both pages read their figures from `rates` in
 * `lib/content/long-haul/fares.ts`, never from strings here, so the two can
 * never drift apart or contradict the card. The shared `DIRECTIONS` constant
 * below is the one description of the asymmetry, imported by both pages, for
 * the same reason.
 *
 * ## What is not explained, and why
 *
 * The card gives the two figures and no reason for the gap. This project
 * does not know why the return leg is 500 higher and will not speculate in
 * public: a plausible-sounding explanation that turned out to be wrong would
 * be worse than the silence, because a customer would have planned around
 * it. So both pages state the two numbers, say plainly that they differ,
 * name which one applies to the reader, and stop. "We publish the figure,
 * not a theory about it" is the honest position and it is written as such.
 *
 * ## What is deliberately absent
 *
 * No photograph of Dubai or of the UAE appears on either page. This project
 * holds no image of either, exactly as `cross-border.ts` records for the
 * country pages, and labelling a generic skyline as a city it is not would
 * be the one dishonest thing on a page built around not speculating. The
 * Emirates end is typographic. The Saudi end is photographed because it can
 * be.
 *
 * Nothing about the Al Batha crossing — hours, lanes, procedures, waiting
 * times — is published on either page, under the standing cross-border rule.
 * The crossing is named, the fact that it takes time is stated, and the time
 * is not estimated.
 */

export type DubaiRoadPage = {
  routeKey: RouteKey;
  reverseRouteKey: RouteKey;
  /** This page's own direction. */
  rateKey: RateKey;
  /** The other direction, named so the contrast is readable. */
  reverseRateKey: RateKey;
  imageKey: SiteImageKey;

  seo: { title: Bilingual<string>; description: Bilingual<string> };
  crumbLabel: Bilingual<string>;

  hero: {
    eyebrow: Bilingual<string>;
    h1: Bilingual<string>;
    lead: Bilingual<string>;
  };

  stats: {
    label: Bilingual<string>;
    value: Bilingual<string>;
    detail: Bilingual<string>;
  }[];

  overview: Bilingual<string>[];

  /** The road, in order of travel for this page's direction. */
  road: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    stages: {
      name: Bilingual<string>;
      detail: Bilingual<string>;
      routeKey?: RouteKey;
    }[];
  };

  practical: {
    heading: Bilingual<string>;
    items: { heading: Bilingual<string>; body: Bilingual<string> }[];
  };

  faqHeading: Bilingual<string>;
  faqs: ClusterFaq[];
  related: RelatedLink[];
  cta: {
    heading: Bilingual<string>;
    body: Bilingual<string>;
    button: Bilingual<string>;
  };
};

/**
 * The asymmetry itself — one description, imported by both pages.
 *
 * `rateKey` names the row; the figure is read from the rate module at render
 * time and never written here.
 */
export const DIRECTIONS = {
  heading: {
    en: "The same road, two prices",
    ar: "الطريق نفسه، وسعران",
  },
  lead: {
    en: "This is the only journey on our whole rate card that costs a different amount depending on which way you are going. Same distance, same road, same crossing — two figures. Rather than show you one and let you find the other, here are both.",
    ar: "هذه هي الرحلة الوحيدة في قائمة أسعارنا كلها التي يختلف سعرها باختلاف اتجاهك. المسافة نفسها، والطريق نفسه، والمعبر نفسه — ورقمان. وبدل أن نُريك أحدهما وتكتشف الآخر، إليك كليهما.",
  },
  outbound: {
    routeKey: "dammamToDubai" as RouteKey,
    rateKey: "dammamDubai" as RateKey,
    label: { en: "Dammam to Dubai", ar: "الدمام إلى دبي" },
    note: {
      en: "Leaving the Kingdom, eastbound along the Gulf coast.",
      ar: "مغادرةً للمملكة، شرقًا على ساحل الخليج.",
    },
  },
  inbound: {
    routeKey: "dubaiToDammam" as RouteKey,
    rateKey: "dubaiDammam" as RateKey,
    label: { en: "Dubai to Dammam", ar: "دبي إلى الدمام" },
    note: {
      en: "Coming into the Kingdom, westbound, and the dearer of the two.",
      ar: "قدومًا إلى المملكة، غربًا، وهي الأغلى من الاثنتين.",
    },
  },
  boundary: {
    en: "Our rate card gives the two figures and no reason for the gap, so we are not going to invent one. A tidy explanation that turned out to be wrong would be worse than this sentence, because you would have planned around it. What we can tell you is which figure applies to your direction, that both are starting prices we will negotiate from, and that the one in your quotation is the one that counts.",
    ar: "تعطي قائمة أسعارنا الرقمين ولا تعطي سببًا للفرق، ولن نختلق سببًا. فتفسيرٌ أنيق يتبيّن خطؤه أسوأ من هذه الجملة، لأنك كنت ستبني عليه. والذي نستطيع قوله هو أي الرقمين يخصّ اتجاهك، وأن كليهما سعر ابتدائي نتفاوض منه، وأن الرقم الذي في عرض سعرك هو المعتبر.",
  },
  footnote: {
    en: "Both figures are for the full-size SUV, which is the only category the card prints a number for on this road. The sedan, the mid-size SUV and the van all run it and are quoted on asking. Per vehicle, one way, in SAR, driving time excluding the crossing.",
    ar: "الرقمان كلاهما للدفع الرباعي الكبير، وهو الفئة الوحيدة التي تطبع لها القائمة رقمًا في هذا الطريق. أما السيدان والدفع الرباعي المتوسط والفان فتسير جميعها فيه وتُسعَّر عند الطلب. لكل مركبة، باتجاه واحد، بالريال، وزمن القيادة لا يشمل المعبر.",
  },
};

/**
 * The four questions both directions have to answer, asked twice.
 *
 * These could have been one shared array and very nearly were. They are not,
 * because two URLs carrying a byte-identical question is the one thing the
 * FAQ sweep in `scripts/faq-duplicates.mjs` fails a build over, and it is
 * right to: a reader who lands on the inbound page from a search does not
 * want the outbound page's answer with the nouns left alone.
 *
 * So the subjects are shared and the wording is not. Each pair is written
 * from where its reader is standing — the one in Dammam is leaving, the one
 * in Dubai is arriving, and on a border those are not the same question even
 * when the figures behind them are.
 */
const outboundFaqTail: ClusterFaq[] = [
  {
    question: {
      en: "Why does the return journey cost more than this one?",
      ar: "لماذا تكلّف رحلة العودة أكثر من هذه؟",
    },
    answer: {
      en: "Our rate card prints both figures and gives no reason, and we would rather tell you that than guess in public. It is the only route on the card that behaves this way. Both are starting prices we negotiate from, so the number in your written quotation is the one to go by.",
      ar: "تطبع قائمة أسعارنا الرقمين ولا تذكر سببًا، ولأن نخبرك بذلك أحبّ إلينا من تخمينٍ نعلنه. وهي الرحلة الوحيدة في القائمة التي تسلك هذا المسلك. وكلاهما سعر ابتدائي نتفاوض منه، فالرقم في عرض سعرك المكتوب هو المعوّل عليه.",
    },
  },
  {
    question: {
      en: "How long will we be held up leaving at Al Batha?",
      ar: "كم سنمكث عند الخروج من البطحاء؟",
    },
    answer: {
      en: "We do not publish a figure for it and we would not trust one that we did. It turns on the day, the traffic, your documents and decisions made at the post by people who do not report to us. The seven and a half to eight hours above is driving time with the crossing excluded entirely, which is the honest way to state it.",
      ar: "لا ننشر له رقمًا، ولو نشرناه لما وثقنا به. فهو مرهون باليوم والازدحام ووثائقك وقرارات تُتخذ في المنفذ من جهات لا تتبعنا. والسبع ساعات والنصف إلى الثماني المذكورة أعلاه زمن قيادة لا يشمل المعبر البتّة، وهذا هو القول الصادق.",
    },
  },
  {
    question: {
      en: "Can we stop somewhere overnight on the way out?",
      ar: "هل نستطيع المبيت في الطريق ذهابًا؟",
    },
    answer: {
      en: "Yes, and on eight hours of driving plus a border a fair number of travellers prefer it. It is a different journey from the one priced here, so it carries a different quotation — say in your first message that you would like to break it and roughly where. You book the hotel; we arrange the car and the driving.",
      ar: "نعم، وفي ثماني ساعات قيادة يضاف إليها معبر يفضّل ذلك عدد غير قليل من المسافرين. وهي رحلة غير المسعَّرة هنا، فلها عرض سعر مختلف — اذكر في رسالتك الأولى أنك تودّ تقسيمها وأين تقريبًا. وتحجز الفندق بنفسك؛ ونحن نرتّب السيارة والقيادة.",
    },
  },
  {
    question: {
      en: "Which vehicle does the 4,000 SAR figure cover?",
      ar: "أي مركبة يشملها رقم 4000 ريال؟",
    },
    answer: {
      en: "The full-size SUV, seven passengers — the only category with a printed number on this road. A sedan, a mid-size SUV and a van all run it and are priced on asking. Tell us how many are travelling and what luggage, and the quotation names the category.",
      ar: "الدفع الرباعي الكبير، لسبعة ركاب — وهو الفئة الوحيدة التي لها رقم مطبوع في هذا الطريق. أما السيدان والدفع الرباعي المتوسط والفان فتسير جميعها فيه وتُسعَّر عند الطلب. أخبرنا بعدد المسافرين والأمتعة ويسمّي عرض السعر الفئة.",
    },
  },
];

const inboundFaqTail: ClusterFaq[] = [
  {
    question: {
      en: "Why is coming into the Kingdom dearer than leaving it?",
      ar: "لماذا القدوم إلى المملكة أغلى من مغادرتها؟",
    },
    answer: {
      en: "We do not know, and we are not going to invent an answer for a page. Our card prints 4,500 inbound and 4,000 outbound over the same ground and explains neither. Both are starting prices open to negotiation, and the figure in your written quotation is the one that binds.",
      ar: "لا نعلم، ولن نختلق جوابًا من أجل صفحة. فقائمتنا تطبع 4500 للقدوم وـ4000 للمغادرة على الأرض نفسها ولا تشرح واحدًا منهما. وكلاهما سعر ابتدائي قابل للتفاوض، والرقم في عرض سعرك المكتوب هو الملزِم.",
    },
  },
  {
    question: {
      en: "How long does it take to clear Al Batha coming in?",
      ar: "كم يستغرق إنهاء إجراءات البطحاء عند الدخول؟",
    },
    answer: {
      en: "There is no number we could give you that would be worth having. It depends on the day, on your documents and on rulings made at the post by authorities we have no part in. Everything on this page excludes the crossing, which is why the driving time is stated as driving time.",
      ar: "ليس ثمة رقم نعطيكه ويستحق أن يُؤخذ به. فالأمر مرهون باليوم وبوثائقك وبقرارات تُتخذ في المنفذ من جهات لا شأن لنا بها. وكل ما في هذه الصفحة لا يشمل المعبر، ولهذا يُذكر زمن القيادة بوصفه زمن قيادة.",
    },
  },
  {
    question: {
      en: "Can the drive into the Kingdom be split over two days?",
      ar: "هل يمكن تقسيم القيادة إلى المملكة على يومين؟",
    },
    answer: {
      en: "It can, and with children or elderly parents in the car it often should be. Split, it becomes a different journey with a different quotation, so mention it in your first message along with roughly where you would stop. The hotel is yours to book; the car, the driver and the plan are ours.",
      ar: "نعم، ومع أطفال أو والدين مسنّين كثيرًا ما ينبغي ذلك. وهي مقسّمة تصير رحلة أخرى بعرض سعر آخر، فاذكرها في رسالتك الأولى ومعها موضع التوقف تقريبًا. والفندق عليك حجزه؛ أما السيارة والسائق والخطة فعلينا.",
    },
  },
  {
    question: {
      en: "Is the 4,500 SAR price for one car or per person?",
      ar: "هل سعر 4500 ريال للسيارة أم لكل شخص؟",
    },
    answer: {
      en: "One car, one way, up to seven passengers in the full-size SUV — never per seat. That category is the only one our card prints a number for on this road; a sedan, a mid-size SUV or a van is quoted on asking once we know the party and the luggage.",
      ar: "للسيارة، باتجاه واحد، حتى سبعة ركاب في الدفع الرباعي الكبير — وليس لكل مقعد أبدًا. وهذه الفئة هي الوحيدة التي تطبع لها قائمتنا رقمًا في هذا الطريق؛ أما السيدان أو الدفع الرباعي المتوسط أو الفان فيُسعَّر عند الطلب متى عرفنا العدد والأمتعة.",
    },
  },
];

// ---------------------------------------------------------------------------
// Dammam → Dubai
// ---------------------------------------------------------------------------

export const dammamToDubai: DubaiRoadPage = {
  routeKey: "dammamToDubai",
  reverseRouteKey: "dubaiToDammam",
  rateKey: "dammamDubai",
  reverseRateKey: "dubaiDammam",
  imageKey: "dest-dammam",

  seo: {
    // Measured on the rendered page: EN title 53, AR 44, EN description 149,
    // AR 148. Ceilings are 60 and 155.
    title: {
      en: "Dammam to Dubai by Road | Private Transfer, 4,000 SAR",
      ar: "من الدمام إلى دبي برًّا | نقل خاص، 4000 ريال",
    },
    description: {
      en: "Private car from Dammam to Dubai: 850–870 km, 7.5–8 hours driving plus the Al Batha crossing. 4,000 SAR for a full-size SUV; the way back costs more.",
      ar: "سيارة خاصة من الدمام إلى دبي: 850–870 كم، و7.5–8 ساعات قيادة إضافةً إلى معبر البطحاء. 4000 ريال للدفع الرباعي الكبير. ورحلة العودة تُسعَّر بغير ذلك.",
    },
  },

  crumbLabel: { en: "Dammam to Dubai", ar: "الدمام إلى دبي" },

  hero: {
    eyebrow: { en: "Eastern Province · out of the Kingdom", ar: "المنطقة الشرقية · خارج المملكة" },
    h1: {
      en: "Dammam to Dubai by road",
      ar: "من الدمام إلى دبي برًّا",
    },
    lead: {
      en: "Eight hours down the Gulf coast and one border, in a car you do not share and on a schedule nobody else sets. It is the cheaper of the two directions on this road — and that is a sentence worth reading twice, because the way back is not the same price.",
      ar: "ثماني ساعات على ساحل الخليج ومعبرٌ واحد، في سيارة لا تشاركها ووفق جدول لا يضعه سواك. وهي الأرخص من اتجاهي هذا الطريق — وهي جملة تستحق قراءتين، لأن طريق العودة ليس بالسعر نفسه.",
    },
  },

  stats: [
    {
      label: { en: "Distance", ar: "المسافة" },
      value: { en: "850–870 km", ar: "850–870 كم" },
      detail: {
        en: "Dammam to Dubai along the coast and through the Al Batha crossing. The range is the card's, and it covers where in each city you start and finish.",
        ar: "من الدمام إلى دبي على الساحل وعبر معبر البطحاء. والمدى مدى القائمة، ويشمل موضع انطلاقك ووصولك في كل مدينة.",
      },
    },
    {
      label: { en: "Driving time", ar: "زمن القيادة" },
      value: { en: "7.5–8 hours", ar: "7.5–8 ساعات" },
      detail: {
        en: "Driving only, in normal conditions. The border is extra and we do not estimate it, because nobody who could be held to the estimate reports to us.",
        ar: "قيادةً فقط، في ظروف معتادة. والمعبر زائدٌ عليها ولا نقدّره، لأن من يمكن أن يُلزَم بالتقدير لا يتبعنا.",
      },
    },
    {
      label: { en: "Published price", ar: "السعر المنشور" },
      value: { en: "4,000 SAR", ar: "4000 ريال" },
      detail: {
        en: "For a full-size SUV, up to seven passengers — the only category with a printed figure on this road. Every other vehicle is quoted on asking.",
        ar: "للدفع الرباعي الكبير، حتى سبعة ركاب — وهي الفئة الوحيدة التي لها رقم مطبوع في هذا الطريق. وكل مركبة سواها تُسعَّر عند الطلب.",
      },
    },
    {
      label: { en: "Coming back", ar: "العودة" },
      value: { en: "A different price", ar: "سعر مختلف" },
      detail: {
        en: "Dubai to Dammam is its own row on the card at its own figure, and it is higher. The section below gives both numbers rather than leaving you to discover the second one.",
        ar: "دبي–الدمام بندٌ مستقل في القائمة برقمه الخاص، وهو أعلى. ويعطي القسم أدناه الرقمين معًا بدل أن يتركك تكتشف الثاني.",
      },
    },
  ],

  overview: [
    {
      en: "Most people who make this drive are not doing it for pleasure. They are moving a family and its luggage, or they have a car full of things an airline would charge for, or the flight they wanted does not exist on the day they need it. The road answers all three, and at eight hours plus a crossing it answers them as a full day rather than as a quick alternative.",
      ar: "أكثر من يقطعون هذا الطريق لا يقطعونه نزهةً. إنما ينقلون أسرةً وأمتعتها، أو معهم سيارة مليئة بأشياء تُحاسِب عليها شركة الطيران، أو أن الرحلة التي أرادوها غير موجودة في اليوم الذي يحتاجونه. والطريق يجيب عن الثلاثة جميعًا، وبثماني ساعات ومعبرٍ يجيب عنها بوصفها يومًا كاملًا لا بديلًا سريعًا.",
    },
    {
      en: "The road itself is the easy part. It runs south out of Dammam along the coast, past the turn for Hofuf and the oasis, and on to the Saudi post at Al Batha, which is where the Kingdom ends and the journey's only genuine uncertainty begins. Past the crossing it is a straight run into the Emirates and on to Dubai.",
      ar: "أما الطريق نفسه فأيسر ما في الأمر. يمضي جنوبًا من الدمام على الساحل، بعد مفرق الهفوف والواحة، إلى مركز البطحاء السعودي، حيث تنتهي المملكة ويبدأ ما في الرحلة من غموض حقيقي. وبعد المعبر يستقيم السير إلى الإمارات ثم إلى دبي.",
    },
    {
      en: "The part worth settling before you book is not the road and not the car. It is your own admissibility: visas, permits, and what a vehicle may and may not carry across. Those are the authorities' to rule on, on the day, and nothing we arrange changes a decision made at the post. Settle your position first and fix the travel date around it, not the other way round.",
      ar: "والذي يحسن حسمه قبل الحجز ليس الطريق ولا السيارة، بل أهليتك أنت للدخول: التأشيرات والتصاريح، وما يجوز للمركبة حمله عبر الحدود وما لا يجوز. وذلك كله من شأن الجهات الرسمية، تبتّ فيه يوم السفر، ولا يغيّر ترتيبُنا قرارًا يُتخذ في المنفذ. فاحسم وضعك أولًا وثبّت تاريخ السفر حوله، لا العكس.",
    },
    {
      en: "And then there is the price, which on this road is a genuinely odd thing and which this page refuses to be coy about. The journey back costs more than the journey out. We publish both figures in the next section, we say which one is yours, and we do not offer a theory about the difference because we do not have one worth standing behind.",
      ar: "ثم يبقى السعر، وهو في هذا الطريق أمر غريب حقًّا، ولن تتكتّم عليه هذه الصفحة. فرحلة العودة أغلى من رحلة الذهاب. وننشر الرقمين في القسم التالي، ونقول أيهما لك، ولا نعرض تفسيرًا للفرق لأنه ليس لدينا تفسير يستحق أن نقف خلفه.",
    },
  ],

  road: {
    heading: { en: "The road, in order", ar: "الطريق، بترتيبه" },
    lead: {
      en: "Four recognisable parts, south and then east. Where a stage has a page of its own it is linked, because a traveller stopping along the way is a traveller with a second question.",
      ar: "أربعة أجزاء بيّنة، جنوبًا ثم شرقًا. وحيث كان للمرحلة صفحةٌ خاصة رُبطت بها، لأن المسافر الذي يتوقف في الطريق مسافرٌ لديه سؤال ثانٍ.",
    },
    stages: [
      {
        name: { en: "Out of Dammam", ar: "الخروج من الدمام" },
        detail: {
          en: "Pickup anywhere in Dammam, Al Khobar or Dhahran, or at King Fahd International — an airport costs the same as its city on our card, so a pickup at the terminal does not change the figure.",
          ar: "استقبال من أي موضع في الدمام أو الخبر أو الظهران، أو من مطار الملك فهد الدولي — فالمطار بسعر مدينته في قائمتنا، ولا يغيّر الاستقبال من الصالة الرقم.",
        },
        routeKey: "dammam",
      },
      {
        name: { en: "Past the oasis turn", ar: "بعد مفرق الواحة" },
        detail: {
          en: "The road south runs within reach of Al Ahsa and the Hofuf turn. It is not a stop on this journey, but it is the obvious place to break one, and it has a page if you are thinking about it.",
          ar: "يمرّ الطريق جنوبًا على مقربة من الأحساء ومفرق الهفوف. وليس محطةً في هذه الرحلة، لكنه الموضع البديهي لتقسيمها، وله صفحة إن كنت تفكّر في ذلك.",
        },
        routeKey: "dammamToHofuf",
      },
      {
        name: { en: "Al Batha", ar: "البطحاء" },
        detail: {
          en: "The Saudi post on the Emirates border, and the one part of the day nobody can put a clock on. We name it, we plan around it and we publish nothing about its hours, lanes or procedures — not out of caution, but because we have no source you should rely on.",
          ar: "المركز السعودي على حدود الإمارات، وهو الجزء الوحيد من اليوم الذي لا يستطيع أحد ضبط ساعته. نسمّيه ونرتّب حوله، ولا ننشر شيئًا عن ساعاته ولا مساراته ولا إجراءاته — لا تحوّطًا، بل لأنه ليس لدينا مصدر يحسن أن تعتمد عليه.",
        },
      },
      {
        name: { en: "Into the Emirates", ar: "إلى الإمارات" },
        detail: {
          en: "Past the crossing the run to Dubai is straightforward. Whether the same car continues or the journey changes hands at the border depends on the route and on what is permitted there — and the quotation says which, before you book rather than after.",
          ar: "بعد المعبر يستقيم السير إلى دبي. وهل تواصل السيارة نفسها أم تنتقل الرحلة عند الحدود، فذلك يتوقف على المسار وعلى ما هو مسموح هناك — ويقول عرض السعر بأيهما، قبل الحجز لا بعده.",
        },
      },
    ],
  },

  practical: {
    heading: { en: "Before you fix a date", ar: "قبل تثبيت التاريخ" },
    items: [
      {
        heading: { en: "Entry is not ours to arrange", ar: "الدخول ليس مما نرتّبه" },
        body: {
          en: "Visas, permits and admissibility on the day belong to the authorities on both sides. We do not advise on requirements, cannot obtain documents, and have no influence over a decision at the post. Confirm your own position before you build a travel date around a vehicle.",
          ar: "التأشيرات والتصاريح وأهلية الدخول يوم السفر تعود إلى الجهات الرسمية على الجانبين. ولا نقدّم مشورة في المتطلبات، ولا نستخرج وثائق، ولا تأثير لنا في قرار المنفذ. فتحقق من وضعك قبل أن تبني تاريخ سفر حول مركبة.",
        },
      },
      {
        heading: { en: "What the car is carrying", ar: "ما تحمله السيارة" },
        body: {
          en: "There is no airline allowance here and the practical limit is what the vehicle safely takes, so tell us roughly what travels with you. What may cross a border, and in what quantity, is a customs matter and theirs to rule on — not ours to summarise.",
          ar: "لا حدّ طيران هنا، والحدّ العملي ما تحمله المركبة بأمان، فأخبرنا تقريبًا بما يسافر معك. أما ما يجوز عبوره الحدود وبأي كمية فمسألة جمركية من شأنها البتّ فيها لا من شأننا تلخيصها.",
        },
      },
      {
        heading: { en: "A night on the way", ar: "مبيت في الطريق" },
        body: {
          en: "Eight hours of driving plus a crossing is a long day, and breaking it is a reasonable way to travel. It is a different journey and a different quotation, so say so in your first message and name roughly where. You book the hotel; we arrange the car and the driving.",
          ar: "ثماني ساعات قيادة ومعبر يومٌ طويل، وتقسيمه طريقة معقولة في السفر. وهي رحلة أخرى وعرض سعر آخر، فقُلها في رسالتك الأولى وسمِّ الموضع تقريبًا. وتحجز الفندق بنفسك؛ ونحن نرتّب السيارة والقيادة.",
        },
      },
      {
        heading: { en: "The way back", ar: "طريق العودة" },
        body: {
          en: "Dubai to Dammam is the same road and the same crossing westbound, at its own published figure, and it has its own page. If you need both legs, ask for them together and the quotation will cover the pair.",
          ar: "دبي–الدمام هي الطريق نفسه والمعبر نفسه غربًا، برقمها المنشور الخاص، ولها صفحتها. فإن احتجت الرحلتين فاطلبهما معًا ويشمل عرض السعر الاثنتين.",
        },
      },
    ],
  },

  faqHeading: {
    en: "Dammam to Dubai by road: common questions",
    ar: "من الدمام إلى دبي برًّا: أسئلة شائعة",
  },

  faqs: [
    {
      question: {
        en: "How much is a private car from Dammam to Dubai?",
        ar: "كم أجرة سيارة خاصة من الدمام إلى دبي؟",
      },
      answer: {
        en: "4,000 SAR for a full-size SUV carrying up to seven passengers, which is the only category our rate card prints a figure for on this road. It is a starting price, per vehicle and one way, and every other vehicle is quoted on asking. The return leg from Dubai is a different figure.",
        ar: "4000 ريال للدفع الرباعي الكبير الذي يقلّ حتى سبعة ركاب، وهي الفئة الوحيدة التي تطبع لها قائمة أسعارنا رقمًا في هذا الطريق. وهو سعر ابتدائي، لكل مركبة وباتجاه واحد، وكل مركبة سواها تُسعَّر عند الطلب. ورحلة العودة من دبي برقم مختلف.",
      },
    },
    {
      question: {
        en: "How long does Dammam to Dubai take by car?",
        ar: "كم تستغرق الرحلة من الدمام إلى دبي بالسيارة؟",
      },
      answer: {
        en: "Seven and a half to eight hours of driving over 850–870 km, plus the Al Batha crossing, which is real time we do not put a number on. Plan it as a full day rather than as most of one.",
        ar: "من سبع ساعات ونصف إلى ثماني ساعات قيادة على 850–870 كم، إضافةً إلى معبر البطحاء، وهو وقت حقيقي لا نضع له رقمًا. فرتّبها يومًا كاملًا لا أكثره.",
      },
    },
    {
      question: {
        en: "Can you collect me from King Fahd International?",
        ar: "هل تستقبلونني من مطار الملك فهد الدولي؟",
      },
      answer: {
        en: "Yes, and an airport costs the same as its city on our card, so a pickup at the terminal does not change the published figure. Send the flight number with your enquiry and the pickup is planned around the arrival rather than around a guess.",
        ar: "نعم، والمطار بسعر مدينته في قائمتنا، فلا يغيّر الاستقبال من الصالة الرقم المنشور. وأرسل رقم الرحلة مع طلبك ليُرتَّب الاستقبال حول الوصول لا حول تخمين.",
      },
    },
    {
      question: {
        en: "Do you cover Abu Dhabi and Sharjah as well?",
        ar: "هل تغطون أبوظبي والشارقة أيضًا؟",
      },
      answer: {
        en: "They are quoted on asking rather than printed. Our card lists Riyadh to Abu Dhabi and the Al Batha border as separate rows, so anywhere else in the Emirates is a question with an answer, not a gap. Tell us the address and we will price it.",
        ar: "تُسعَّران عند الطلب لا بالطباعة. وتدرج قائمتنا الرياض–أبوظبي ومعبر البطحاء بندين مستقلين، فما سوى ذلك في الإمارات سؤال له جواب لا فراغ. أخبرنا بالعنوان ونسعّره.",
      },
    },
    ...outboundFaqTail,
  ],

  related: [
    {
      routeKey: "dubaiToDammam",
      label: { en: "Dubai to Dammam", ar: "دبي إلى الدمام" },
      note: {
        en: "The same road westbound, at its own published figure — the dearer of the two.",
        ar: "الطريق نفسه غربًا، برقمه المنشور الخاص — وهو الأغلى من الاثنين.",
      },
    },
    {
      routeKey: "riyadhToDubai",
      label: { en: "Riyadh to Dubai", ar: "الرياض إلى دبي" },
      note: {
        en: "The long way from the capital, two hours further and priced for four vehicle categories.",
        ar: "الطريق الطويل من العاصمة، أطول بساعتين، ومسعَّر لأربع فئات من المركبات.",
      },
    },
    {
      routeKey: "dammamToHofuf",
      label: { en: "Dammam to Hofuf", ar: "الدمام إلى الهفوف" },
      note: {
        en: "The oasis the southbound road passes, and the obvious place to break a long run.",
        ar: "الواحة التي يمرّ بها الطريق جنوبًا، والموضع البديهي لتقسيم رحلة طويلة.",
      },
    },
    {
      routeKey: "crossBorderTransfers",
      label: { en: "Cross-border transfers", ar: "النقل عبر الحدود" },
      note: {
        en: "What actually happens at a border, and what an enquiry has to carry.",
        ar: "ما يجري عند الحدود حقًّا، وما ينبغي أن يحمله الطلب.",
      },
    },
    {
      routeKey: "flightCancellation",
      label: { en: "Flight cancelled?", ar: "أُلغيت رحلتك؟" },
      note: {
        en: "Every journey we run, laid out by driving hours, and which ones the road suits.",
        ar: "كل رحلة نسيّرها مرتّبةً بساعات القيادة، وأيّها يناسبه الطريق.",
      },
    },
  ],

  cta: {
    heading: {
      en: "Ask for the Dammam–Dubai quotation",
      ar: "اطلب عرض سعر الدمام–دبي",
    },
    body: {
      en: "Tell us the pickup, the date and how many are travelling, and the vehicle and price come back in writing. No payment is taken here and nothing is booked until you agree to it.",
      ar: "أخبرنا بمكان الانطلاق والتاريخ وعدد المسافرين، ويصلك نوع المركبة والسعر مكتوبين. لا يُستوفى مبلغ هنا، ولا يُحجز شيء حتى توافق عليه.",
    },
    button: { en: "Get a Dammam–Dubai quote", ar: "اطلب عرض سعر الدمام–دبي" },
  },
};

// ---------------------------------------------------------------------------
// Dubai → Dammam
// ---------------------------------------------------------------------------

export const dubaiToDammam: DubaiRoadPage = {
  routeKey: "dubaiToDammam",
  reverseRouteKey: "dammamToDubai",
  rateKey: "dubaiDammam",
  reverseRateKey: "dammamDubai",
  imageKey: "dest-dammam",

  seo: {
    // Measured on the rendered page: EN title 53, AR 44, EN description 151,
    // AR 144. Ceilings are 60 and 155.
    title: {
      en: "Dubai to Dammam by Road | Private Transfer, 4,500 SAR",
      ar: "من دبي إلى الدمام برًّا | نقل خاص، 4500 ريال",
    },
    description: {
      en: "Private car from Dubai to Dammam: 850–870 km, 7.5–8 hours driving plus the Al Batha crossing. 4,500 SAR for a full-size SUV, priced inbound on its own.",
      ar: "سيارة خاصة من دبي إلى الدمام: 850–870 كم، و7.5–8 ساعات قيادة إضافةً إلى معبر البطحاء. 4500 ريال للدفع الرباعي الكبير، مسعَّرةً للقدوم بحد ذاتها.",
    },
  },

  crumbLabel: { en: "Dubai to Dammam", ar: "دبي إلى الدمام" },

  hero: {
    eyebrow: { en: "Into the Kingdom · from the Emirates", ar: "إلى المملكة · من الإمارات" },
    h1: {
      en: "Dubai to Dammam by road",
      ar: "من دبي إلى الدمام برًّا",
    },
    lead: {
      en: "Most companies write the Gulf road from the Saudi end and let the return fend for itself. This is the journey priced in its own right, at its own figure on our rate card — because arriving in the Kingdom is not somebody else's trip read backwards.",
      ar: "أكثر الشركات تكتب طريق الخليج من الطرف السعودي وتترك العودة لشأنها. وهذه هي الرحلة مسعَّرةً بحد ذاتها، برقمها الخاص في قائمة أسعارنا — لأن القدوم إلى المملكة ليس رحلة غيرك مقروءةً بالمقلوب.",
    },
  },

  stats: [
    {
      label: { en: "Distance", ar: "المسافة" },
      value: { en: "850–870 km", ar: "850–870 كم" },
      detail: {
        en: "Dubai to Dammam, west through the Al Batha crossing and up the Gulf coast. The same road as the outbound leg, travelled the other way.",
        ar: "من دبي إلى الدمام، غربًا عبر معبر البطحاء ثم شمالًا على ساحل الخليج. الطريق نفسه الذي يُقطع ذهابًا، مقطوعًا في الاتجاه الآخر.",
      },
    },
    {
      label: { en: "Driving time", ar: "زمن القيادة" },
      value: { en: "7.5–8 hours", ar: "7.5–8 ساعات" },
      detail: {
        en: "Driving only. The crossing is extra and is the part of the day nobody can put a clock on, so we do not pretend to.",
        ar: "قيادةً فقط. والمعبر زائدٌ عليها، وهو جزء اليوم الذي لا يضبط أحد ساعته، فلا ندّعي ذلك.",
      },
    },
    {
      label: { en: "Published price", ar: "السعر المنشور" },
      value: { en: "4,500 SAR", ar: "4500 ريال" },
      detail: {
        en: "For a full-size SUV, up to seven passengers. It is 500 above the outbound figure, which is unusual enough that the next section is about nothing else.",
        ar: "للدفع الرباعي الكبير، حتى سبعة ركاب. وهو أعلى من رقم الذهاب بخمسمائة، وهذا من الغرابة بحيث لا يتناول القسم التالي سواه.",
      },
    },
    {
      label: { en: "Where it ends", ar: "أين تنتهي" },
      value: { en: "Your address", ar: "عنوانك" },
      detail: {
        en: "Dammam, Al Khobar, Dhahran or King Fahd International — all the same price, because an airport costs what its city costs on our card.",
        ar: "الدمام أو الخبر أو الظهران أو مطار الملك فهد الدولي — بالسعر نفسه، لأن المطار بسعر مدينته في قائمتنا.",
      },
    },
  ],

  overview: [
    {
      en: "There is a particular traveller this page is written for: the one standing in Dubai who needs to be in the Eastern Province and has decided, for whatever reason, that flying is not going to do it. Sometimes that is a cancelled seat. More often it is a family, a quantity of luggage no airline will take kindly, or a schedule that does not line up with anything departing that day.",
      ar: "ثمة مسافر بعينه كُتبت له هذه الصفحة: من يقف في دبي ويلزمه أن يكون في المنطقة الشرقية، وقد رأى — لأي سبب — أن الطيران لن يفي. وقد يكون ذلك مقعدًا أُلغي. وأكثر ما يكون أسرةً، أو كمية أمتعة لا تستسيغها شركة طيران، أو جدولًا لا يوافق شيئًا مقلعًا في ذلك اليوم.",
    },
    {
      en: "The road is the same 850-odd kilometres the outbound page describes, taken the other way: west out of the Emirates, through Al Batha, and north up the Saudi coast into Dammam. Seven and a half to eight hours of driving, and then however long the crossing takes on the day you travel.",
      ar: "والطريق هو ذاته نحو 850 كيلومترًا تصفها صفحة الذهاب، مقطوعةً في الاتجاه الآخر: غربًا من الإمارات، عبر البطحاء، ثم شمالًا على الساحل السعودي إلى الدمام. من سبع ساعات ونصف إلى ثماني ساعات قيادة، ثم ما يستغرقه المعبر في يوم سفرك.",
    },
    {
      en: "What is different is the price, and it is different in a direction most people would not guess. Coming into the Kingdom costs 500 SAR more than leaving it, on our card, for the same vehicle over the same ground. We are not going to tell you why, because we do not know and a confident guess would be worse than this paragraph.",
      ar: "والمختلف هو السعر، ومختلف في اتجاه لا يحدسه أكثر الناس. فالقدوم إلى المملكة يكلّف 500 ريال فوق المغادرة منها، في قائمتنا، للمركبة نفسها على الأرض نفسها. ولن نخبرك بالسبب، لأننا لا نعلمه، ولأن تخمينًا واثقًا أسوأ من هذه الفقرة.",
    },
    {
      en: "Everything else on this page is the ordinary business of a long cross-border day: what the enquiry needs to carry, what the border is and is not, and what happens if you would rather not drive it all in one sitting. Entry to Saudi Arabia is the Saudi authorities' decision and nothing here changes that — but the driving, the vehicle and the plan are ours, and those we can tell you about precisely.",
      ar: "وما عدا ذلك في هذه الصفحة شأنٌ معتاد ليوم طويل عابر للحدود: ما ينبغي أن يحمله الطلب، وما المعبر وما ليس به، وما يكون إن لم ترغب في قطعها كلها جلسةً واحدة. والدخول إلى السعودية قرار الجهات السعودية ولا يغيّر ما هنا شيئًا من ذلك — أما القيادة والمركبة والخطة فمن شأننا، وعنها نستطيع أن نخبرك على وجه الدقة.",
    },
  ],

  road: {
    heading: { en: "The road, in order", ar: "الطريق، بترتيبه" },
    lead: {
      en: "The same four parts as the outbound page, reversed. The border arrives early on this one, which changes how the day feels more than how long it takes.",
      ar: "الأجزاء الأربعة نفسها في صفحة الذهاب، معكوسة. ويأتي المعبر مبكرًا في هذه، وذلك يغيّر شعور اليوم أكثر مما يغيّر طوله.",
    },
    stages: [
      {
        name: { en: "Out of Dubai", ar: "الخروج من دبي" },
        detail: {
          en: "Pickup at a hotel, a residence or the airport. Tell us which terminal if it is the airport, and send a flight number if you have one, so the car is in the right place at the right hour.",
          ar: "استقبال من فندق أو سكن أو المطار. وأخبرنا بالصالة إن كان المطار، وأرسل رقم الرحلة إن كان لديك، لتكون السيارة في الموضع الصحيح في الساعة الصحيحة.",
        },
      },
      {
        name: { en: "Al Batha", ar: "البطحاء" },
        detail: {
          en: "The crossing, reached early in the day travelling this way. It is named here and nothing else about it is published — not its hours, not its lanes, not its procedures — because we have no source for any of that which you should rely on.",
          ar: "المعبر، ويُبلَغ مبكرًا في اليوم في هذا الاتجاه. يُسمّى هنا ولا يُنشر عنه سواه — لا ساعاته ولا مساراته ولا إجراءاته — لأنه ليس لدينا في شيء من ذلك مصدر يحسن أن تعتمد عليه.",
        },
      },
      {
        name: { en: "North up the coast", ar: "شمالًا على الساحل" },
        detail: {
          en: "The long Saudi stretch, running within reach of Al Ahsa and the Hofuf turn. It is the natural place to break the journey if you would rather not do it in one go.",
          ar: "الامتداد السعودي الطويل، يمضي على مقربة من الأحساء ومفرق الهفوف. وهو الموضع الطبيعي لتقسيم الرحلة إن لم ترغب في قطعها دفعةً واحدة.",
        },
        routeKey: "dammamToHofuf",
      },
      {
        name: { en: "Into Dammam", ar: "الوصول إلى الدمام" },
        detail: {
          en: "Drop-off anywhere in Dammam, Al Khobar or Dhahran, or at King Fahd International if you are connecting onward. All four are the same price.",
          ar: "الإنزال في أي موضع بالدمام أو الخبر أو الظهران، أو في مطار الملك فهد الدولي إن كنت تواصل سفرك. والأربعة بالسعر نفسه.",
        },
        routeKey: "dammam",
      },
    ],
  },

  practical: {
    heading: { en: "Before you fix a date", ar: "قبل تثبيت التاريخ" },
    items: [
      {
        heading: { en: "Entry is the Kingdom's decision", ar: "الدخول قرار المملكة" },
        body: {
          en: "Visas, permits and admissibility on the day belong to the Saudi authorities, and leaving the Emirates belongs to theirs. We do not advise on requirements, cannot obtain documents and have no influence at the post. Confirm your position before you build a date around a car.",
          ar: "التأشيرات والتصاريح وأهلية الدخول يوم السفر تعود إلى الجهات السعودية، والمغادرة من الإمارات إلى جهاتها. ولا نقدّم مشورة في المتطلبات، ولا نستخرج وثائق، ولا تأثير لنا في المنفذ. فتحقق من وضعك قبل أن تبني تاريخًا حول سيارة.",
        },
      },
      {
        heading: { en: "Say where in the Emirates", ar: "قل أين في الإمارات" },
        body: {
          en: "Dubai is the row our card prints. Abu Dhabi, Sharjah and the rest are quoted on asking rather than left out — give us the address and we will price it instead of guessing which emirate you mean.",
          ar: "دبي هي البند الذي تطبعه قائمتنا. أما أبوظبي والشارقة وسواهما فتُسعَّر عند الطلب لا أن تُترك — فأعطنا العنوان ونسعّره بدل أن نحدس أي إمارة تقصد.",
        },
      },
      {
        heading: { en: "A night on the way", ar: "مبيت في الطريق" },
        body: {
          en: "Eight hours of driving plus a crossing is a long day, particularly with children or elderly parents in the car. Breaking it is a different journey and a different quotation — say so in your first message and name roughly where. You book the hotel; we arrange the car and the driving.",
          ar: "ثماني ساعات قيادة ومعبر يومٌ طويل، ولا سيما مع أطفال أو والدين مسنّين. وتقسيمه رحلة أخرى وعرض سعر آخر — فقُلها في رسالتك الأولى وسمِّ الموضع تقريبًا. وتحجز الفندق بنفسك؛ ونحن نرتّب السيارة والقيادة.",
        },
      },
      {
        heading: { en: "Continuing past Dammam", ar: "المواصلة بعد الدمام" },
        body: {
          en: "Riyadh, Hofuf and Bahrain are all onward journeys with their own prices rather than short extensions of this one. Mention the whole trip in your first message and the chain is quoted together, so the schedule actually joins up.",
          ar: "الرياض والهفوف والبحرين كلها رحلات تالية لها أسعارها، لا امتدادات قصيرة لهذه. فاذكر الرحلة كاملةً في رسالتك الأولى لتُسعَّر السلسلة معًا ويتصل الجدول فعلًا.",
        },
      },
    ],
  },

  faqHeading: {
    en: "Dubai to Dammam by road: common questions",
    ar: "من دبي إلى الدمام برًّا: أسئلة شائعة",
  },

  faqs: [
    {
      question: {
        en: "How much is a private car from Dubai to Dammam?",
        ar: "كم أجرة سيارة خاصة من دبي إلى الدمام؟",
      },
      answer: {
        en: "4,500 SAR for a full-size SUV carrying up to seven passengers, which is the only category our card prints a figure for on this road. It is a starting price, per vehicle and one way. The outbound leg from Dammam is 500 lower, and we publish both rather than only the one that suits us.",
        ar: "4500 ريال للدفع الرباعي الكبير الذي يقلّ حتى سبعة ركاب، وهي الفئة الوحيدة التي تطبع لها قائمتنا رقمًا في هذا الطريق. وهو سعر ابتدائي، لكل مركبة وباتجاه واحد. ورحلة الذهاب من الدمام أقلّ بخمسمائة، وننشر الرقمين لا الذي يناسبنا وحده.",
      },
    },
    {
      question: {
        en: "Do you run transfers from the UAE into Saudi Arabia?",
        ar: "هل تسيّرون رحلات من الإمارات إلى السعودية؟",
      },
      answer: {
        en: "Yes, and this direction is priced in its own right on our rate card rather than being the outbound figure read backwards. Dubai to Riyadh is priced too, and anywhere else in the Emirates is quoted on asking.",
        ar: "نعم، وهذا الاتجاه مسعَّر بحد ذاته في قائمة أسعارنا، لا بوصفه رقم الذهاب مقروءًا بالعكس. ودبي–الرياض مسعَّرة كذلك، وما سوى ذلك في الإمارات يُسعَّر عند الطلب.",
      },
    },
    {
      question: {
        en: "How long does Dubai to Dammam take by car?",
        ar: "كم تستغرق الرحلة من دبي إلى الدمام بالسيارة؟",
      },
      answer: {
        en: "Seven and a half to eight hours of driving over 850–870 km, plus the Al Batha crossing. Travelling this way the border comes early in the day, which changes how it feels rather than how long it takes.",
        ar: "من سبع ساعات ونصف إلى ثماني ساعات قيادة على 850–870 كم، إضافةً إلى معبر البطحاء. وفي هذا الاتجاه يأتي المعبر مبكرًا في اليوم، وذلك يغيّر شعورها لا طولها.",
      },
    },
    {
      question: {
        en: "Can you drop me at King Fahd International?",
        ar: "هل تنزلونني في مطار الملك فهد الدولي؟",
      },
      answer: {
        en: "Yes, and it costs the same as a drop-off in the city, because an airport is priced as its city on our card. If you are connecting onward, send the flight details with the enquiry so the day is planned around the departure.",
        ar: "نعم، وبالسعر نفسه للإنزال في المدينة، لأن المطار يُسعَّر بسعر مدينته في قائمتنا. وإن كنت تواصل سفرك فأرسل تفاصيل الرحلة مع الطلب ليُرتَّب اليوم حول المغادرة.",
      },
    },
    ...inboundFaqTail,
  ],

  related: [
    {
      routeKey: "dammamToDubai",
      label: { en: "Dammam to Dubai", ar: "الدمام إلى دبي" },
      note: {
        en: "The same road eastbound, at its own published figure — 500 lower than this one.",
        ar: "الطريق نفسه شرقًا، برقمه المنشور الخاص — أقلّ من هذا بخمسمائة.",
      },
    },
    {
      routeKey: "dubaiToRiyadh",
      label: { en: "Dubai to Riyadh", ar: "دبي إلى الرياض" },
      note: {
        en: "The long way into the Kingdom, two hours further and priced for four vehicle categories.",
        ar: "الطريق الطويل إلى المملكة، أطول بساعتين، ومسعَّر لأربع فئات من المركبات.",
      },
    },
    {
      routeKey: "dammam",
      label: { en: "Dammam, Al Khobar & Dhahran", ar: "الدمام والخبر والظهران" },
      note: {
        en: "Where this journey ends, and everything that runs on from it.",
        ar: "حيث تنتهي هذه الرحلة، وكل ما يمتدّ منها.",
      },
    },
    {
      routeKey: "flightCancellation",
      label: { en: "Flight cancelled?", ar: "أُلغيت رحلتك؟" },
      note: {
        en: "Every journey we run, laid out by driving hours, and which ones the road suits.",
        ar: "كل رحلة نسيّرها مرتّبةً بساعات القيادة، وأيّها يناسبه الطريق.",
      },
    },
    {
      routeKey: "crossBorderTransfers",
      label: { en: "Cross-border transfers", ar: "النقل عبر الحدود" },
      note: {
        en: "What actually happens at a border, and what an enquiry has to carry.",
        ar: "ما يجري عند الحدود حقًّا، وما ينبغي أن يحمله الطلب.",
      },
    },
  ],

  cta: {
    heading: {
      en: "Ask for the Dubai–Dammam quotation",
      ar: "اطلب عرض سعر دبي–الدمام",
    },
    body: {
      en: "Tell us the pickup in the Emirates, the date and how many are travelling, and the vehicle and price come back in writing. No payment is taken here and nothing is booked until you agree to it.",
      ar: "أخبرنا بمكان الانطلاق في الإمارات والتاريخ وعدد المسافرين، ويصلك نوع المركبة والسعر مكتوبين. لا يُستوفى مبلغ هنا، ولا يُحجز شيء حتى توافق عليه.",
    },
    button: { en: "Get a Dubai–Dammam quote", ar: "اطلب عرض سعر دبي–الدمام" },
  },
};
