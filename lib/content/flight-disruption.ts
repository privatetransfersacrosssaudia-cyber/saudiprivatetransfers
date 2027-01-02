import type { Bilingual } from "@/lib/i18n/config";
import type { SiteImageKey } from "@/lib/site-images";
import type { RouteKey } from "@/lib/i18n/routes";
import type { ClusterFaq, RelatedLink } from "@/lib/content/riyadh/types";

/**
 * Flight cancellation transfers.
 *
 * ## The idea the page is built on
 *
 * Every competitor page written for a stranded passenger says the same
 * thing: your flight is cancelled, book a car. That is an easy page to write
 * and a useless one to read, because the traveller already knows a car
 * exists. What they do not know is whether the road is actually the better
 * answer for *their* journey, and nobody selling cars has an incentive to
 * tell them.
 *
 * So this page is organised around the honest version of that question. The
 * signature element is a scale of real journeys by driving time, and it is
 * built to make two uncomfortable facts visible rather than hide them:
 *
 * 1. Past roughly nine hours a drive stops being a same-day journey. Riyadh
 *    to Jeddah is not a substitute for a two-hour flight; it is a different
 *    kind of day, and for some travellers waiting for a seat is the right
 *    call. The page says so.
 * 2. A cross-border journey has time in it that nobody can quote. The border
 *    is not driving time, it is not ours to estimate, and the scale shows it
 *    as an open dashed tail rather than as a number we made up.
 *
 * A page that tells you when not to book is the one worth trusting when you
 * do book. That is the whole commercial argument here.
 *
 * ## Why the framing is disruption, not war
 *
 * This page was commissioned in January 2027, during a period of regional
 * airspace closures and widespread Gulf flight cancellations. It carries
 * none of that. No conflict reporting, no airline suspension table, no
 * airport status claims — those belong to the airlines and the civil
 * aviation authority, this project has never had a readable operator source
 * for any of it, and a cancellation list is wrong within days of publishing.
 *
 * What it carries instead is true in any week: flights get cancelled by fog,
 * sandstorms, airspace closures, technical faults, crew shortages and routes
 * an airline has quietly dropped. Framed that way the page is still useful
 * in March, still useful next year, and never has to be taken down or
 * apologised for. The one concession to the moment is `changeFrequency:
 * "weekly"` in the sitemap.
 *
 * ## Why the UAE direction is stated explicitly
 *
 * The rate card prices Dubai → Dammam as its own row, at a different figure
 * from Dammam → Dubai, and the owner asked for the inbound direction to be
 * visible: people leaving the UAE for Saudi Arabia are a real part of this
 * traffic, not an afterthought on a page about leaving. So the cross-border
 * section is written from the UAE inwards, and the scale carries Dubai →
 * Dammam rather than only the outbound leg.
 *
 * ## The overnight rule, and what it is not
 *
 * The owner's instruction was that a long journey broken by a night's stop
 * is quoted differently from one driven straight through. That is stated
 * here as a fact about the quotation and nothing more. No overnight
 * surcharge, no driver-hours policy, no hotel arrangement and no figure of
 * any kind appears, because none of those has been confirmed and this site
 * does not invent operational rules any more than it invents prices. The
 * page says the quote differs and that the enquiry should mention it. The
 * quotation says the rest.
 *
 * ## The scale's numbers
 *
 * Every distance and driving time on this page is read from
 * `lib/content/long-haul/fares.ts`, which is read from the owner's rate
 * card. Nothing is estimated here. The `hours` field exists only to set a
 * bar's width and is the upper bound of the published range; the text beside
 * the bar is the published value and is the part that is true.
 */

export type RoadHour = {
  /** The route's own page, where one exists. */
  routeKey?: RouteKey;
  from: Bilingual<string>;
  to: Bilingual<string>;
  /** Published distance, exactly as the rate card gives it. */
  distance: Bilingual<string>;
  /** Published driving time, exactly as the rate card gives it. */
  duration: Bilingual<string>;
  /**
   * Upper bound of the published range, in hours. Sets the bar width and
   * nothing else — never rendered as text, because a single number would
   * misrepresent a range the card states honestly.
   */
  hours: number;
  /** True where the journey leaves the country and the border is extra. */
  border?: boolean;
};

export type DisruptionBand = {
  /** Upper bound of the band, in hours. */
  upTo: number;
  label: Bilingual<string>;
  verdict: Bilingual<string>;
};

export const flightDisruption = {
  routeKey: "flightCancellation" as const,
  imageKey: "dest-riyadh" as SiteImageKey,
  secondImageKey: "guide-desert" as SiteImageKey,

  seo: {
    // Measured on the rendered page: EN title 56, AR title 44, EN description
    // 148, AR description 139. Ceilings are 60 and 155.
    title: {
      en: "Flight Cancelled? Private Road Transfers in Saudi Arabia",
      ar: "أُلغيت رحلتك؟ نقل خاص بالسيارة داخل السعودية",
    },
    description: {
      en: "Flight cancelled? A private car across Saudi Arabia, and in from the UAE. Published driving times, and a journey broken overnight quoted separately.",
      ar: "أُلغيت رحلتك أو تأخرت؟ سيارة خاصة عبر السعودية، وقدومًا من الإمارات. أزمنة قيادة منشورة، والرحلات الطويلة التي تُقسم بمبيت تُسعَّر على حدة.",
    },
  },

  crumbLabel: { en: "Flight cancellation transfers", ar: "النقل عند إلغاء الرحلات" },
  eyebrow: { en: "When the flight does not happen", ar: "حين لا تُقلع الرحلة" },

  title: {
    en: "Your flight was cancelled. Is the road actually the answer?",
    ar: "أُلغيت رحلتك. فهل الطريق هو الجواب فعلًا؟",
  },

  standfirst: {
    en: "Sometimes yes, and sometimes the honest answer is to wait for a seat. It depends almost entirely on how many hours the drive takes, and that is a number we can give you before you ask us for anything. Below is every journey we run, laid out by driving time, with the ones we would not recommend as a same-day swap marked as such.",
    ar: "أحيانًا نعم، وأحيانًا يكون الجواب الصادق أن تنتظر مقعدًا. والأمر يتوقف كلّه تقريبًا على عدد ساعات الطريق، وهو رقم نستطيع أن نعطيك إياه قبل أن تطلب منا شيئًا. وفي الأسفل كل رحلة نسيّرها، مرتّبة بزمن القيادة، وقد أُشير إلى ما لا ننصح به بديلًا في اليوم نفسه.",
  },

  primaryCta: { en: "Ask for a quote", ar: "اطلب عرض سعر" },

  stats: [
    {
      label: { en: "Shortest swap", ar: "أقصر بديل" },
      value: { en: "1 hour", ar: "ساعة واحدة" },
      detail: {
        en: "Dammam to the Bahrain causeway, before the crossing itself. The shortest journey on this page and the one most often taken when a Gulf hop falls through.",
        ar: "من الدمام إلى جسر البحرين، قبل العبور نفسه. أقصر رحلة في هذه الصفحة، وأكثر ما يُلجأ إليه حين تسقط رحلة خليجية قصيرة.",
      },
    },
    {
      label: { en: "Same-day limit", ar: "حدّ اليوم الواحد" },
      value: { en: "About 9 hours", ar: "نحو 9 ساعات" },
      detail: {
        en: "Past this a drive stops being an ordinary day. We will still run it, and we will tell you plainly that it is a long one rather than sell it as a quick alternative.",
        ar: "بعد هذا الحدّ لا تبقى القيادة يومًا عاديًا. وسنسيّرها على كل حال، لكننا سنقول لك صراحةً إنها رحلة طويلة، لا أن نبيعها لك بديلًا سريعًا.",
      },
    },
    {
      label: { en: "Coming from the UAE", ar: "القادم من الإمارات" },
      value: { en: "Priced inbound", ar: "مسعَّر للقدوم" },
      detail: {
        en: "Dubai to Dammam has its own published figure, separate from the outbound leg. Arriving in the Kingdom by road is a journey we price, not one we improvise.",
        ar: "لدبي–الدمام رقم منشور خاص بها، منفصل عن رحلة الذهاب. والقدوم إلى المملكة برًّا رحلة نسعّرها، لا رحلة نرتجلها.",
      },
    },
    {
      label: { en: "Border time", ar: "زمن المعبر" },
      value: { en: "Not estimated", ar: "غير مقدَّر" },
      detail: {
        en: "Every driving time here excludes the crossing, because how long a border takes is not ours to promise. We say what we know and stop.",
        ar: "كل زمن قيادة هنا لا يشمل المعبر، لأن مدة الحدود ليست مما نَعِد به. نقول ما نعلم ونقف.",
      },
    },
  ],

  /** The overview, four paragraphs. */
  overview: [
    {
      en: "A cancelled flight is not one problem, it is three. There is the seat you no longer have, the clock you are now working against, and the fact that nobody at the airport can tell you when the next aircraft leaves. The first two have a road answer. The third does not, and any company that claims otherwise is guessing on your behalf.",
      ar: "الرحلة الملغاة ليست مشكلة واحدة بل ثلاث: مقعد فقدته، ووقت صرت تسابقه، وحقيقة أن لا أحد في المطار يستطيع أن يخبرك متى تُقلع الطائرة التالية. وللأولَيَين جواب بري. أما الثالثة فلا، وكل شركة تدّعي غير ذلك فإنما تخمّن نيابةً عنك.",
    },
    {
      en: "What a private car actually gives you is a departure time you choose. Not a faster journey — on most of these routes flying is quicker when flying is available — but a journey that starts when you say so, from where you are standing, with your luggage in the same vehicle as you. For a four-hour drive that trade is usually worth making. For a twelve-hour one it rarely is, unless the alternative is two more nights in a terminal.",
      ar: "ما تمنحك إياه السيارة الخاصة حقًّا هو موعد مغادرة تختاره أنت. لا رحلة أسرع — ففي أكثر هذه المسارات يبقى الطيران أسرع متى توفّر — بل رحلة تبدأ حين تقول، من حيث تقف، وأمتعتك معك في المركبة نفسها. وفي قيادة من أربع ساعات تستحق هذه المقايضة عادةً. أما في اثنتي عشرة ساعة فنادرًا، إلا أن يكون البديل ليلتين أخريين في صالة.",
    },
    {
      en: "So the scale below is ordered by hours rather than by price, and it is the first thing on the page rather than the last. Read your journey off it, decide whether that number works for the day you are having, and only then ask us for a figure. We would rather lose a booking to an honest number than take one that ends with a traveller in a car at two in the morning wishing they had waited.",
      ar: "لذلك رُتّب المقياس أدناه بالساعات لا بالسعر، وجُعل أول ما في الصفحة لا آخره. اقرأ رحلتك عليه، واحكم إن كان ذلك الرقم يناسب يومك، ثم اطلب منا رقمًا بعد ذلك. ولأن نخسر حجزًا برقم صادق أحبّ إلينا من أن نأخذ حجزًا ينتهي بمسافر في سيارة عند الثانية فجرًا يتمنى لو انتظر.",
    },
    {
      en: "One thing worth saying plainly: we do not know which flights are cancelled. We are a road company. Your airline knows, the airport knows, and the General Authority of Civil Aviation publishes what it publishes. We will not repeat any of it here, because a schedule copied onto a website is out of date the moment it is saved, and a traveller who acts on a stale list is worse off than one who had no list at all.",
      ar: "وثمة ما يحسن قوله صراحةً: نحن لا نعلم أي الرحلات أُلغيت. نحن شركة نقل بري. شركتك تعلم، والمطار يعلم، والهيئة العامة للطيران المدني تنشر ما تنشر. ولن نكرر شيئًا من ذلك هنا، لأن جدولًا يُنسخ إلى موقع يصير قديمًا لحظة حفظه، والمسافر الذي يتصرف على قائمة بائتة أسوأ حالًا ممن لا قائمة لديه.",
    },
  ],

  /** The signature element. */
  scale: {
    heading: { en: "The hours on the road", ar: "الساعات على الطريق" },
    lead: {
      en: "Every journey we publish a price for, ordered by how long it takes to drive. The figures are the ones on our rate card and nothing here is estimated. Where a journey leaves the country the bar ends in a dashed tail: that is the border, it is real time you will spend, and we do not put a number on it.",
      ar: "كل رحلة ننشر لها سعرًا، مرتّبةً بزمن قيادتها. والأرقام هي أرقام قائمة أسعارنا، ولا شيء هنا مقدَّر بالتخمين. وحيث تغادر الرحلة البلاد ينتهي الشريط بذيل متقطّع: ذلك هو المعبر، وهو وقت حقيقي ستقضيه، ولا نضع له رقمًا.",
    },
    thresholdAt: 9,
    thresholdLabel: {
      en: "Past here, most people break the journey overnight",
      ar: "بعد هنا، يقسم أكثر الناس الرحلة بمبيت",
    },
    footnote: {
      en: "Driving time only, in normal conditions, with the usual stops. Weather, roadworks and the traffic of the day all move it. Distances and times come from our rate card, last revised December 2026.",
      ar: "زمن القيادة وحده، في ظروف معتادة، مع التوقفات المعتادة. والطقس وأعمال الطريق وزحام اليوم، كلٌّ منها يزيحه. والمسافات والأزمنة من قائمة أسعارنا، آخر مراجعة لها ديسمبر 2026.",
    },
  } as {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    thresholdAt: number;
    thresholdLabel: Bilingual<string>;
    footnote: Bilingual<string>;
  },

  /**
   * The journeys on the scale. Ordered shortest first; the component does
   * not sort, so this order is the rendered order.
   */
  journeys: [
    {
      routeKey: "dammamToBahrain",
      from: { en: "Dammam", ar: "الدمام" },
      to: { en: "Bahrain", ar: "البحرين" },
      distance: { en: "77–81 km", ar: "77–81 كم" },
      duration: { en: "1–1¼ hours, plus the border", ar: "1–1¼ ساعة، إضافة إلى المعبر" },
      hours: 1.25,
      border: true,
    },
    {
      routeKey: "makkahToTaif",
      from: { en: "Makkah", ar: "مكة المكرمة" },
      to: { en: "Taif", ar: "الطائف" },
      distance: { en: "88 km", ar: "88 كم" },
      duration: { en: "1¼–1½ hours", ar: "1¼–1½ ساعة" },
      hours: 1.5,
    },
    {
      routeKey: "dammamToHofuf",
      from: { en: "Dammam", ar: "الدمام" },
      to: { en: "Hofuf", ar: "الهفوف" },
      distance: { en: "160 km", ar: "160 كم" },
      duration: { en: "1 hour 45 min", ar: "ساعة و45 دقيقة" },
      hours: 1.75,
    },
    {
      routeKey: "jeddahToTaif",
      from: { en: "Jeddah", ar: "جدة" },
      to: { en: "Taif", ar: "الطائف" },
      distance: { en: "165–175 km", ar: "165–175 كم" },
      duration: { en: "2–2½ hours", ar: "2–2½ ساعة" },
      hours: 2.5,
    },
    {
      routeKey: "madinahToAlUla",
      from: { en: "Madinah", ar: "المدينة المنورة" },
      to: { en: "AlUla", ar: "العُلا" },
      distance: { en: "330 km", ar: "330 كم" },
      duration: { en: "3 hours 30 min", ar: "3 ساعات و30 دقيقة" },
      hours: 3.5,
    },
    {
      routeKey: "riyadhToHofuf",
      from: { en: "Riyadh", ar: "الرياض" },
      to: { en: "Hofuf", ar: "الهفوف" },
      distance: { en: "325–330 km", ar: "325–330 كم" },
      duration: { en: "3.5–4 hours", ar: "3.5–4 ساعات" },
      hours: 4,
    },
    {
      routeKey: "riyadhToDammam",
      from: { en: "Riyadh", ar: "الرياض" },
      to: { en: "Dammam", ar: "الدمام" },
      distance: { en: "414 km", ar: "414 كم" },
      duration: { en: "4 hours", ar: "4 ساعات" },
      hours: 4,
    },
    {
      routeKey: "jeddahToMadinah",
      from: { en: "Jeddah", ar: "جدة" },
      to: { en: "Madinah", ar: "المدينة المنورة" },
      distance: { en: "400 km", ar: "400 كم" },
      duration: { en: "4–4.5 hours", ar: "4–4.5 ساعات" },
      hours: 4.5,
    },
    {
      routeKey: "riyadhToBahrain",
      from: { en: "Riyadh", ar: "الرياض" },
      to: { en: "Bahrain", ar: "البحرين" },
      distance: { en: "458–482 km", ar: "458–482 كم" },
      duration: { en: "4½–5 hours, plus the border", ar: "4½–5 ساعات، إضافة إلى المعبر" },
      hours: 5,
      border: true,
    },
    {
      routeKey: "riyadhToDoha",
      from: { en: "Riyadh", ar: "الرياض" },
      to: { en: "Doha", ar: "الدوحة" },
      distance: { en: "570–600 km", ar: "570–600 كم" },
      duration: {
        en: "5.5–6.5 hours driving, plus the border",
        ar: "5.5–6.5 ساعة قيادة، إضافة إلى المعبر",
      },
      hours: 6.5,
      border: true,
    },
    {
      routeKey: "riyadhToKuwait",
      from: { en: "Riyadh", ar: "الرياض" },
      to: { en: "Kuwait", ar: "الكويت" },
      distance: { en: "680–715 km", ar: "680–715 كم" },
      duration: {
        en: "7½ hours driving, plus the border",
        ar: "7½ ساعة قيادة، إضافة إلى المعبر",
      },
      hours: 7.5,
      border: true,
    },
    {
      // The rate card prices Dubai → Dammam as its own row at a figure 500
      // above the outbound leg, which is why the inbound page exists and is
      // what this row links to.
      routeKey: "dubaiToDammam",
      from: { en: "Dubai", ar: "دبي" },
      to: { en: "Dammam", ar: "الدمام" },
      distance: { en: "850–870 km", ar: "850–870 كم" },
      duration: {
        en: "7.5–8 hours driving, plus the border",
        ar: "7.5–8 ساعة قيادة، إضافة إلى المعبر",
      },
      hours: 8,
      border: true,
    },
    {
      routeKey: "riyadhToJeddah",
      from: { en: "Riyadh", ar: "الرياض" },
      to: { en: "Jeddah", ar: "جدة" },
      distance: { en: "950 km", ar: "950 كم" },
      duration: { en: "9.5–10.5 hours", ar: "9.5–10.5 ساعة" },
      hours: 10.5,
    },
    {
      routeKey: "dubaiToRiyadh",
      from: { en: "Dubai", ar: "دبي" },
      to: { en: "Riyadh", ar: "الرياض" },
      distance: { en: "1,000–1,060 km", ar: "1,000–1,060 كم" },
      duration: {
        en: "10–10.5 hours driving, plus the border",
        ar: "10–10.5 ساعة قيادة، إضافة إلى المعبر",
      },
      hours: 10.5,
      border: true,
    },
    {
      routeKey: "riyadhToAlUla",
      from: { en: "Riyadh", ar: "الرياض" },
      to: { en: "AlUla", ar: "العُلا" },
      distance: { en: "1,030–1,040 km", ar: "1,030–1,040 كم" },
      duration: { en: "10.5–11 hours", ar: "10.5–11 ساعة" },
      hours: 11,
    },
    {
      from: { en: "Jeddah", ar: "جدة" },
      to: { en: "Dubai", ar: "دبي" },
      distance: { en: "1,250 km", ar: "1,250 كم" },
      duration: {
        en: "13–14 hours driving, plus the border",
        ar: "13–14 ساعة قيادة، إضافة إلى المعبر",
      },
      hours: 14,
      border: true,
    },
  ] as RoadHour[],

  bands: [
    {
      upTo: 2,
      label: { en: "Under two hours", ar: "دون ساعتين" },
      verdict: {
        en: "A straight swap. By the time you have cleared the terminal and waited for a rebooking desk, the car has you most of the way there.",
        ar: "بديل مباشر. فبقدر ما تخرج من الصالة وتنتظر مكتب إعادة الحجز، تكون السيارة قد قطعت بك أكثر الطريق.",
      },
    },
    {
      upTo: 5,
      label: { en: "Two to five hours", ar: "من ساعتين إلى خمس" },
      verdict: {
        en: "Half a day, and usually the right call. You leave when you decide to, and you arrive the same day without depending on a seat that may not appear.",
        ar: "نصف يوم، وهو الصواب غالبًا. تغادر حين تقرر، وتصل في اليوم نفسه دون أن تعلّق أمرك بمقعد قد لا يظهر.",
      },
    },
    {
      upTo: 9,
      label: { en: "Five to nine hours", ar: "من خمس إلى تسع" },
      verdict: {
        en: "A full day on the road, start to finish. Doable in one go and frequently done, but plan the day around it rather than around what you meant to do on arrival.",
        ar: "يوم كامل على الطريق من أوله إلى آخره. يمكن قطعه دفعةً واحدة، ويُقطع كثيرًا، لكن رتّب يومك حوله لا حول ما نويت فعله عند الوصول.",
      },
    },
    {
      upTo: 99,
      label: { en: "Over nine hours", ar: "فوق التسع" },
      verdict: {
        en: "Long enough that most travellers break it with a night's stop on the way. That is a different journey and a different quotation — see below.",
        ar: "طويلة بما يجعل أكثر المسافرين يقسمونها بمبيت في الطريق. وتلك رحلة أخرى وعرض سعر آخر — انظر أدناه.",
      },
    },
  ] as DisruptionBand[],

  /** The overnight section — the owner's explicit requirement. */
  overnight: {
    heading: {
      en: "Breaking a long journey overnight",
      ar: "تقسيم الرحلة الطويلة بمبيت",
    },
    lead: {
      en: "On the long runs — Riyadh to Jeddah, Riyadh or Jeddah to Dubai, Riyadh to AlUla — a good number of travellers would rather not do the whole thing in one sitting, particularly with children or elderly parents in the car. That is a reasonable way to travel and we arrange it. It is also a different journey from the one priced on our rate card, so it is quoted separately.",
      ar: "في الرحلات الطويلة — الرياض إلى جدة، أو الرياض أو جدة إلى دبي، أو الرياض إلى العُلا — يفضّل عدد غير قليل من المسافرين ألّا يقطعوها جلسةً واحدة، ولا سيما مع أطفال أو والدين مسنّين. وتلك طريقة معقولة في السفر، ونحن نرتّبها. وهي كذلك رحلة غير التي سُعّرت في قائمة أسعارنا، فتُسعَّر على حدة.",
    },
    points: [
      {
        heading: { en: "It is not the published figure", ar: "ليست الرقم المنشور" },
        body: {
          en: "Every price on this site is for the journey driven through. Add a night and the arrangement changes, so the figure does too. We will not tell you by how much on a web page, because that depends on where you stop and what the day looks like — we tell you in the quotation, before you commit to anything.",
          ar: "كل سعر في هذا الموقع هو لرحلة تُقطع دفعةً واحدة. فإذا أُضيفت ليلة تغيّر الترتيب، وتغيّر الرقم تبعًا له. ولن نخبرك بمقدار ذلك في صفحة إنترنت، لأنه يتوقف على موضع التوقف وحال اليوم — بل نخبرك به في عرض السعر، قبل أن تلتزم بشيء.",
        },
      },
      {
        heading: { en: "Say it in the enquiry", ar: "اذكرها في الطلب" },
        body: {
          en: "The quote form asks for pickup, drop-off, date, time and passengers — there is no field for this, so write it in the message. One line is enough: that you would like to break the journey, and roughly where. That single sentence is the difference between a quotation you can use and one you have to ask about twice.",
          ar: "يطلب نموذج العرض مكان الانطلاق والوصول والتاريخ والوقت وعدد الركاب — ولا حقل لهذا فيه، فاكتبها في الرسالة. سطر واحد يكفي: أنك تودّ تقسيم الرحلة، وأين تقريبًا. وهذه الجملة وحدها هي الفرق بين عرض سعر تستعمله وآخر تضطر لمراجعته مرتين.",
        },
      },
      {
        heading: { en: "The stop is yours to book", ar: "المبيت حجزُك أنت" },
        body: {
          en: "We arrange the car and the driving. We are not a travel agency and we do not book your hotel, which means you keep the choice and you keep the receipt. Tell us the town and we plan the legs around it.",
          ar: "نحن نرتّب السيارة والقيادة. ولسنا وكالة سفر ولا نحجز فندقك، ومعنى ذلك أن يبقى الاختيار لك ويبقى الإيصال لك. أخبرنا بالبلدة ونرتّب المرحلتين حولها.",
        },
      },
    ],
    boundary: {
      en: "No overnight figure, surcharge or driver-hours rule is published anywhere on this site, because none has been set in writing. What is written here is only this: the quotation for a broken journey is not the quotation for a continuous one. Everything else comes back to you in the quote.",
      ar: "لا يُنشر في هذا الموقع رقمٌ لمبيت ولا رسمٌ إضافي ولا قاعدةٌ لساعات السائق، إذ لم يُقرَّر شيء من ذلك كتابةً. والمكتوب هنا هذا فحسب: عرض السعر لرحلة مقسّمة ليس عرض السعر لرحلة متصلة. وما عدا ذلك يصلك في العرض.",
    },
  },

  /** The inbound UAE section. */
  inbound: {
    heading: {
      en: "Coming into Saudi Arabia from the UAE",
      ar: "القدوم إلى السعودية من الإمارات",
    },
    lead: {
      en: "Most cross-border pages on the internet are written for the person leaving. This one is written for the person arriving. If you are in Dubai or Abu Dhabi and your flight into the Kingdom is not going, the road is a genuine option and one we price in that direction specifically.",
      ar: "أكثر صفحات عبور الحدود على الإنترنت مكتوبة لمن يغادر. وهذه مكتوبة لمن يَقدُم. فإن كنت في دبي أو أبوظبي ورحلتك إلى المملكة متوقفة، فالطريق خيار حقيقي، ونحن نسعّره في هذا الاتجاه تحديدًا.",
    },
    legs: [
      {
        routeKey: "dubaiToDammam" as RouteKey,
        label: { en: "Dubai to Dammam", ar: "دبي إلى الدمام" },
        detail: {
          en: "The short way in, and the one with its own published figure on our card — not the outbound price read backwards. Seven and a half to eight hours of driving, and then the border.",
          ar: "أقصر طريق للدخول، وله رقم منشور خاص به في قائمتنا — لا سعر الذهاب مقروءًا بالعكس. من سبع ساعات ونصف إلى ثماني ساعات قيادة، ثم المعبر.",
        },
      },
      {
        routeKey: "dubaiToRiyadh" as RouteKey,
        label: { en: "Dubai to Riyadh", ar: "دبي إلى الرياض" },
        detail: {
          en: "Ten to ten and a half hours of driving before the crossing. The longest journey most people will consider in one day, and the one most often broken overnight.",
          ar: "من عشر إلى عشر ساعات ونصف قيادة قبل العبور. أطول رحلة يفكّر فيها أكثر الناس في يوم واحد، وأكثرها تقسيمًا بمبيت.",
        },
      },
      {
        routeKey: "saudiToUae" as RouteKey,
        label: { en: "Abu Dhabi, Sharjah and the rest", ar: "أبوظبي والشارقة وسواهما" },
        detail: {
          en: "Priced on asking. Our card lists Riyadh to Abu Dhabi and the Al Batha border separately, and anywhere else in the Emirates is a question rather than a gap.",
          ar: "تُسعَّر عند الطلب. وتدرج قائمتنا الرياض–أبوظبي ومعبر البطحاء على حدة، وما سوى ذلك في الإمارات سؤال لا فراغ.",
        },
      },
    ],
    boundary: {
      en: "Entry to Saudi Arabia is decided by the Saudi authorities and by nobody else, and the same is true of leaving the Emirates. Visas, permits, who may drive which vehicle across and what happens on the day are all theirs to rule on. We will tell you what we arrange and what we cannot, and we publish nothing about crossing hours, lanes or procedures — not as caution, but because we have no source for it that you should rely on.",
      ar: "الدخول إلى السعودية تقرره السلطات السعودية وحدها، وكذلك المغادرة من الإمارات. فالتأشيرات والتصاريح، ومن يقود أي مركبة عبر الحدود، وما يجري في اليوم نفسه — كل ذلك لها وحدها. وسنخبرك بما نرتّبه وما لا نستطيع، ولا ننشر شيئًا عن ساعات المعابر ولا مساراتها ولا إجراءاتها — لا تحوّطًا، بل لأنه ليس لدينا مصدر فيها يحسن أن تعتمد عليه.",
    },
  },

  /** What the enquiry should carry. */
  enquiry: {
    heading: { en: "What to put in the enquiry", ar: "ما تضعه في الطلب" },
    lead: {
      en: "The form takes five things. The message box takes everything else, and on a disrupted day it is the message box that saves you a round of emails.",
      ar: "يأخذ النموذج خمسة أشياء. ويأخذ صندوق الرسالة ما عداها، وفي يوم مضطرب يكون صندوق الرسالة هو ما يوفّر عليك جولة من الرسائل.",
    },
    items: [
      {
        heading: { en: "Where you are now", ar: "أين أنت الآن" },
        body: {
          en: "The airport and terminal if you are still there, or the hotel. A pickup from inside an airport is arranged differently from one at a kerb in town, and knowing which saves a message.",
          ar: "المطار والصالة إن كنت ما زلت فيه، أو الفندق. فالاستقبال من داخل مطار يُرتَّب غير الاستقبال من رصيف في المدينة، ومعرفة أيهما توفّر رسالة.",
        },
      },
      {
        heading: { en: "When you need to be there", ar: "متى يلزمك الوصول" },
        body: {
          en: "Not when you would like to leave — when you have to arrive. On a long drive those are different questions, and the second is the one that decides whether the road works at all.",
          ar: "لا متى تودّ المغادرة — بل متى يلزمك الوصول. ففي قيادة طويلة هذان سؤالان مختلفان، والثاني هو الذي يحسم إن كان الطريق يفي بالغرض أصلًا.",
        },
      },
      {
        heading: { en: "How many, and the luggage", ar: "كم عددكم، والأمتعة" },
        body: {
          en: "Nine travellers is not two, and a rebooked party arriving with everything checked is not a cabin-bag run. The vehicle follows both, and a wrong count is the most common reason a quotation has to be redone.",
          ar: "تسعة مسافرين ليسوا اثنين، ومجموعة أُعيد حجزها تصل بكل أمتعتها ليست رحلة حقيبة يد. والمركبة تتبع الأمرين، وخطأ العدد أكثر أسباب إعادة عرض السعر شيوعًا.",
        },
      },
      {
        heading: { en: "Whether you want to stop overnight", ar: "هل تريد مبيتًا في الطريق" },
        body: {
          en: "One line, on any journey over about nine hours. It changes the quotation, and it is easier to say now than after a figure has been agreed.",
          ar: "سطر واحد، في أي رحلة تتجاوز نحو تسع ساعات. فهو يغيّر عرض السعر، وقوله الآن أيسر من قوله بعد الاتفاق على رقم.",
        },
      },
    ],
    note: {
      en: "No payment is taken on this site and no booking is confirmed by sending a form. What comes back is a written quotation with the vehicle, the price and what is included, and nothing is committed until you say so.",
      ar: "لا يُستوفى مبلغ في هذا الموقع، ولا يُؤكَّد حجز بإرسال نموذج. والذي يصلك عرض سعر مكتوب فيه المركبة والسعر وما يشمله، ولا يلتزم شيء حتى تقول أنت.",
    },
  },

  /** What this page will not tell you — the trust section. */
  limits: {
    heading: { en: "What we will not tell you", ar: "ما لن نخبرك به" },
    items: [
      {
        heading: { en: "Which flights are cancelled", ar: "أي الرحلات أُلغيت" },
        body: {
          en: "Your airline and your airport know. We do not, and a list copied here would be stale before you read it.",
          ar: "شركتك ومطارك يعلمان. ونحن لا نعلم، وقائمة تُنسخ هنا تبيت قديمة قبل أن تقرأها.",
        },
      },
      {
        heading: { en: "Whether a border is open", ar: "هل المعبر مفتوح" },
        body: {
          en: "That is the authorities' to state and to change without notice. We confirm what we can arrange at the time of the quotation, which is a different and more useful thing.",
          ar: "ذلك شأن الجهات الرسمية، تقوله وتغيّره دون إشعار. ونحن نؤكد ما نستطيع ترتيبه وقت عرض السعر، وذلك أمر آخر وأنفع.",
        },
      },
      {
        heading: { en: "What the security situation is", ar: "ما حال الوضع الأمني" },
        body: {
          en: "We are not a news service and we will not pretend to be one during a week when being wrong costs a traveller something real.",
          ar: "لسنا جهة إخبارية، ولن ندّعي ذلك في أسبوع يكلّف فيه الخطأ مسافرًا شيئًا حقيقيًّا.",
        },
      },
      {
        heading: { en: "That the road is always better", ar: "أن الطريق أفضل دائمًا" },
        body: {
          en: "It is not. Read the scale above. On several of these journeys the right answer is to wait for a seat, and we would rather say so than sell you fourteen hours.",
          ar: "ليس كذلك. اقرأ المقياس أعلاه. ففي عدة من هذه الرحلات يكون الصواب انتظار مقعد، ولأن نقولها أحبّ إلينا من أن نبيعك أربع عشرة ساعة.",
        },
      },
    ],
  },

  faqs: [
    {
      question: {
        en: "My flight was cancelled. Can you drive me today?",
        ar: "أُلغيت رحلتي. هل يمكنكم نقلي اليوم؟",
      },
      answer: {
        en: "Ask and we will tell you straight away whether we can. Availability on a disrupted day depends on where you are and how long the journey is, and we would rather say no quickly than hold an enquiry open. Sending the form or a WhatsApp message costs nothing and confirms nothing.",
        ar: "اسأل ونخبرك فورًا إن كنا نستطيع. فالتوافر في يوم مضطرب يتوقف على موضعك وطول الرحلة، ولأن نقول لا سريعًا أحبّ إلينا من إبقاء طلب معلّقًا. وإرسال النموذج أو رسالة واتساب لا يكلّف شيئًا ولا يؤكد شيئًا.",
      },
    },
    {
      question: {
        en: "Is driving faster than waiting for the next flight?",
        ar: "هل القيادة أسرع من انتظار الرحلة التالية؟",
      },
      answer: {
        en: "Almost never in flying time, and often in total time — which are two different questions. A car leaves when you decide rather than when a seat appears. On journeys under about five hours that usually wins. On journeys over nine it usually does not, unless the wait runs into days.",
        ar: "نادرًا جدًّا من حيث زمن الطيران، وكثيرًا من حيث الزمن الكلي — وهما سؤالان مختلفان. فالسيارة تغادر حين تقرر أنت، لا حين يظهر مقعد. وفي الرحلات دون خمس ساعات تقريبًا يرجح ذلك عادة. وفيما فوق التسع لا يرجح غالبًا، إلا أن يمتد الانتظار أيامًا.",
      },
    },
    {
      question: {
        en: "Do you charge more because flights are disrupted?",
        ar: "هل ترفعون السعر لأن الرحلات مضطربة؟",
      },
      answer: {
        en: "The rate card does not have a disruption column. The prices published across this site are the prices, and they are starting prices we will negotiate from, not figures that move with the news. What changes a quotation is the vehicle, the route and whether you break the journey overnight.",
        ar: "ليس في قائمة الأسعار عمودٌ للاضطراب. والأسعار المنشورة في هذا الموقع هي الأسعار، وهي أسعار ابتدائية نتفاوض منها، لا أرقامًا تتحرك مع الأخبار. والذي يغيّر عرض السعر هو المركبة والمسار وهل تقسم الرحلة بمبيت.",
      },
    },
    {
      question: {
        en: "Can you drive me from Dubai to Saudi Arabia?",
        ar: "هل يمكنكم نقلي من دبي إلى السعودية؟",
      },
      answer: {
        en: "Yes, and it is priced in that direction specifically: Dubai to Dammam has its own figure on our card, separate from the outbound leg, and Dubai to Riyadh is priced too. Entry to the Kingdom is decided by the Saudi authorities, so tell us your nationality and documents in the enquiry and we will tell you what we can arrange.",
        ar: "نعم، وهي مسعَّرة في هذا الاتجاه تحديدًا: لدبي–الدمام رقم خاص بها في قائمتنا، منفصل عن رحلة الذهاب، ودبي–الرياض مسعَّرة كذلك. والدخول إلى المملكة تقرره السلطات السعودية، فأخبرنا بجنسيتك ووثائقك في الطلب ونخبرك بما نستطيع ترتيبه.",
      },
    },
    {
      question: {
        en: "I want to stop overnight on the way. How does that work?",
        ar: "أريد المبيت في الطريق. كيف يكون ذلك؟",
      },
      answer: {
        en: "Say so in the enquiry and name roughly where you would like to stop. We plan the legs around it and quote it as the different journey it is. You book your own hotel — we arrange the car and the driving, not the accommodation, which keeps the choice and the receipt with you.",
        ar: "قُلها في الطلب وسمِّ تقريبًا أين تودّ التوقف. ونحن نرتّب المرحلتين حولها ونسعّرها بوصفها الرحلة المختلفة التي هي. وتحجز فندقك بنفسك — فنحن نرتّب السيارة والقيادة لا الإقامة، وبذلك يبقى الاختيار والإيصال لك.",
      },
    },
    {
      question: {
        en: "How much does breaking the journey overnight add?",
        ar: "كم يضيف تقسيم الرحلة بمبيت؟",
      },
      answer: {
        en: "We do not publish a figure for it, here or anywhere, because it depends on where you stop and how the legs fall. What we will say is that it is not the price printed on the route page, and that you will have the number in writing before you agree to anything.",
        ar: "لا ننشر له رقمًا، لا هنا ولا في غيره، لأنه يتوقف على موضع توقفك وكيف تنقسم المرحلتان. والذي نقوله إنه ليس السعر المطبوع في صفحة المسار، وإن الرقم سيصلك مكتوبًا قبل أن توافق على شيء.",
      },
    },
    {
      question: {
        en: "Do you know when the airports will reopen?",
        ar: "هل تعلمون متى تُفتح المطارات؟",
      },
      answer: {
        en: "No, and we will not guess. The airline, the airport and the General Authority of Civil Aviation are the sources for that. This page is about the road, which is the one part of the problem we can actually answer.",
        ar: "لا، ولن نخمّن. فشركة الطيران والمطار والهيئة العامة للطيران المدني هي المصادر في ذلك. وهذه الصفحة عن الطريق، وهو الجزء الوحيد من المشكلة الذي نستطيع الإجابة عنه فعلًا.",
      },
    },
    {
      question: {
        en: "Does the same car cross the border with me?",
        ar: "هل تعبر السيارة نفسها الحدود معي؟",
      },
      answer: {
        en: "Sometimes, and sometimes the journey changes hands at the crossing. Which one it is depends on the route and on what is permitted there, and it is not something we get to choose — so we tell you in the quotation rather than letting you find out at the post. Inside the Kingdom the question does not arise: a domestic transfer is one car and one driver, door to door.",
        ar: "أحيانًا، وأحيانًا تنتقل الرحلة إلى غيرها عند المعبر. وأيُّهما يكون يتوقف على المسار وعلى ما هو مسموح هناك، وليس مما نختاره نحن — فنخبرك به في عرض السعر بدل أن تكتشفه عند المنفذ. أما داخل المملكة فلا يُطرح السؤال أصلًا: فالنقل الداخلي سيارة واحدة وسائق واحد، من الباب إلى الباب.",
      },
    },
  ] as ClusterFaq[],

  related: [
    {
      routeKey: "airportTransfers",
      label: { en: "Airport transfers", ar: "النقل من المطارات" },
      note: {
        en: "Every airport we cover, and how a pickup inside one is arranged.",
        ar: "كل مطار نغطيه، وكيف يُرتَّب الاستقبال داخله.",
      },
    },
    {
      routeKey: "cityToCity",
      label: { en: "City-to-city transfers", ar: "النقل بين المدن" },
      note: {
        en: "The full intercity board, with the published price on each road.",
        ar: "لوحة الرحلات بين المدن كاملةً، وفي كل طريق سعره المنشور.",
      },
    },
    {
      routeKey: "crossBorderTransfers",
      label: { en: "Cross-border transfers", ar: "النقل عبر الحدود" },
      note: {
        en: "What actually happens at a border, and what an enquiry needs to carry.",
        ar: "ما يجري عند الحدود حقًّا، وما ينبغي أن يحمله الطلب.",
      },
    },
    {
      routeKey: "dubaiToDammam",
      label: { en: "Dubai to Dammam", ar: "دبي إلى الدمام" },
      note: {
        en: "The short way into the Kingdom, priced inbound in its own right.",
        ar: "أقصر طريق إلى المملكة، مسعَّرًا للقدوم بحد ذاته.",
      },
    },
    {
      routeKey: "dubaiToRiyadh",
      label: { en: "Dubai to Riyadh", ar: "دبي إلى الرياض" },
      note: {
        en: "The long way in from the Emirates, priced inbound on its own.",
        ar: "الطريق الطويل للدخول من الإمارات، مسعَّرًا للقدوم على حدة.",
      },
    },
    {
      routeKey: "riyadhToJeddah",
      label: { en: "Riyadh to Jeddah", ar: "الرياض إلى جدة" },
      note: {
        en: "The long domestic run, and the one most often broken overnight.",
        ar: "أطول الرحلات الداخلية، وأكثرها تقسيمًا بمبيت.",
      },
    },
  ] as RelatedLink[],

  cta: {
    heading: {
      en: "Tell us the journey and we will tell you the hours",
      ar: "أخبرنا بالرحلة ونخبرك بالساعات",
    },
    body: {
      en: "A written quotation with the vehicle, the price and what is included. No payment is taken here and nothing is booked until you agree to it.",
      ar: "عرض سعر مكتوب فيه المركبة والسعر وما يشمله. لا يُستوفى مبلغ هنا، ولا يُحجز شيء حتى توافق عليه.",
    },
    button: { en: "Ask for a quote", ar: "اطلب عرض سعر" },
  },
};
