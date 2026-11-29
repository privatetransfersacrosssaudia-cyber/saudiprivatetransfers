import type { SiteImageKey } from "@/lib/site-images";
import type { ClusterFaq, RelatedLink } from "@/lib/content/riyadh/types";

/**
 * Madinah Haramain station transfers.
 *
 * ## Why this page leads on departures
 *
 * Its sibling in Makkah leads on arrivals, because there the station is close
 * (about 3 km) and the difficulty is the controlled access at the end of the
 * drive. Madinah is the inverse: the station is about 7 km out in Knowledge
 * Economic City, the road leg is straightforward, and the thing that actually
 * goes wrong is **leaving too late**.
 *
 * A train is not a car. It runs to a timetable, it does not wait, and the
 * passenger is 7 km away in a central area whose vehicle movement is managed
 * around prayer times and in busy seasons. So the spine of this page is the
 * departure: working backwards from the train rather than forwards from the
 * hotel.
 *
 * Arrivals are covered too, but second — which is the opposite order to the
 * Makkah page, and the reason the two share no paragraphs.
 *
 * ## Sourced facts, reused rather than reinvented
 *
 * ~7 km from the Prophet's Mosque, in Knowledge Economic City; the railway is
 * run by Saudi Arabia Railways, an independent operator, and we provide the
 * road leg rather than the rail ticket. Both are already published on the
 * Madinah hub and are repeated here in the same terms.
 *
 * ## What is withheld
 *
 * No timetable, no fares, no fixed number of minutes to leave by, and no
 * prayer times. The page explains what sets the margin and then asks for the
 * train, rather than printing a rule it would have to maintain.
 */

export const madinahStation = {
  routeKey: "madinahStation" as const,
  imageKey: "makkah-haramain-train" as SiteImageKey,

  seo: {
    title: {
      en: "Madinah Haramain Station Transfers | Hotel to Train",
      ar: "النقل من محطة قطار الحرمين بالمدينة | من الفندق إلى القطار",
    },
    description: {
      en: "Private transfers between Madinah hotels and the Haramain station in Knowledge Economic City, about 7 km out. Give us your train and we set the pickup back from it.",
      ar: "نقل خاص بين فنادق المدينة المنورة ومحطة قطار الحرمين في مدينة المعرفة الاقتصادية، على نحو 7 كم. أعطنا رقم قطارك ونحدّد الاستقبال رجوعًا منه.",
    },
  },

  crumbLabel: { en: "Madinah Haramain station", ar: "محطة قطار الحرمين بالمدينة" },
  eyebrow: { en: "Madinah · Haramain station", ar: "المدينة المنورة · محطة الحرمين" },

  title: {
    en: "Madinah Haramain station transfers",
    ar: "النقل من محطة قطار الحرمين في المدينة المنورة",
  },

  standfirst: {
    en: "The station is about seven kilometres from the Prophet's Mosque, out in Knowledge Economic City. The drive is simple — which is exactly why the thing that goes wrong is leaving too late for it. A train keeps its own timetable and will not wait for the traffic around the central area.",
    ar: "تبعد المحطة نحو سبعة كيلومترات عن المسجد النبوي، في مدينة المعرفة الاقتصادية. والطريق إليها يسير — ولهذا بالذات يكون الخطأ المعتاد هو التأخر في الخروج. فالقطار يلتزم جدوله ولا ينتظر زحام المنطقة المركزية.",
  },

  primaryCta: { en: "Request a station transfer quote", ar: "اطلب عرض سعر للنقل إلى المحطة" },
  secondaryCta: { en: "Planning a departure", ar: "التخطيط للمغادرة" },

  station: {
    heading: { en: "Where the station is", ar: "أين تقع المحطة" },
    paragraphs: [
      {
        en: "Madinah's Haramain station sits about 7 km from the Prophet's Mosque, in Knowledge Economic City. That is further out than Makkah's station, which is about 3 km from the Grand Mosque — but the run is a straightforward one on open road rather than through the centre.",
        ar: "تقع محطة قطار الحرمين في المدينة على نحو 7 كم من المسجد النبوي، في مدينة المعرفة الاقتصادية. وهي أبعد من محطة مكة التي تبعد نحو 3 كم عن المسجد الحرام — لكن الطريق إليها ميسور على طريق مفتوح لا عبر المركز.",
      },
      {
        en: "The railway is run by Saudi Arabia Railways, an independent operator. We provide the road leg — not the ticket, the timetable, or anything that happens once you are inside the station.",
        ar: "ويشغّل السكة الخطوط الحديدية السعودية، وهي جهة مستقلة. ونحن نوفّر المرحلة البرية — لا التذكرة ولا الجدول ولا ما يجري بعد دخولك المحطة.",
      },
    ],
  },

  /** The spine: plan backwards from the train. */
  backwards: {
    heading: {
      en: "Work backwards from the train, not forwards from the hotel",
      ar: "احسب رجوعًا من القطار لا تقدّمًا من الفندق",
    },
    lead: {
      en: "Every departure we arrange here is planned in reverse, and these are the things that set how early the car comes. None of them is a fixed number, which is why we would rather propose a time for your train than publish a rule.",
      ar: "كل مغادرة نرتّبها هنا تُخطَّط بالعكس، وهذه هي الأمور التي تحدّد مبكّرية وصول السيارة. وليس أيٌّ منها رقمًا ثابتًا، ولهذا نفضّل اقتراح موعد لقطارك على نشر قاعدة.",
    },
    factors: [
      {
        label: { en: "Where the car can collect you", ar: "من أين تستطيع السيارة استقبالك" },
        body: {
          en: "Vehicle movement in the central area is managed, and the pickup point depends on the hotel and the arrangements that day. If it is a short walk from the lobby, that walk is part of the margin.",
          ar: "حركة المركبات في المنطقة المركزية منظَّمة، وتعتمد نقطة الاستقبال على الفندق وترتيبات ذلك اليوم. وإن كانت مسافة مشي قصيرة من البهو، فتلك المسافة جزء من الهامش.",
        },
      },
      {
        label: { en: "What time of day it is", ar: "أي وقت من اليوم" },
        body: {
          en: "The half hour either side of a prayer is the busiest around the central area. A departure that falls in it is not a problem, but it is not the window to be tight in either.",
          ar: "نصف الساعة قبل الصلاة وبعدها أكثف ما يكون حول المنطقة المركزية. والمغادرة الواقعة فيه ليست مشكلة، لكنها ليست الفترة المناسبة للتضييق.",
        },
      },
      {
        label: { en: "How many of you, and the bags", ar: "عددكم، والحقائب" },
        body: {
          en: "Loading four suitcases and a family takes longer than loading one case and one passenger, and it happens before the seven kilometres rather than during them.",
          ar: "فتحميل أربع حقائب وعائلة يستغرق أكثر من تحميل حقيبة وراكب، ويقع قبل الكيلومترات السبعة لا أثناءها.",
        },
      },
      {
        label: { en: "What you want to do first", ar: "ما تريد فعله أولًا" },
        body: {
          en: "Many departures are planned around praying at the mosque first. Say so and the pickup is set after it, with the margin measured from the train backwards.",
          ar: "كثير من المغادرات تُخطَّط حول الصلاة في المسجد أولًا. اذكر ذلك ليُحدَّد الاستقبال بعدها، مع قياس الهامش من القطار رجوعًا.",
        },
      },
    ],
    note: {
      en: "We do not publish a fixed number of minutes to leave by. Give us the train and the hotel and we will propose a pickup time with the reasoning behind it — and we will err towards early rather than towards clever.",
      ar: "ولا ننشر عددًا ثابتًا من الدقائق للخروج. أعطنا القطار والفندق ونقترح موعد استقبال مع تعليله — ونميل إلى التبكير لا إلى الذكاء.",
    },
  },

  arriving: {
    heading: { en: "Arriving by train", ar: "الوصول بالقطار" },
    body: {
      en: "The easier direction. Send the train number and its arrival time along with the hotel name, and the pickup is set from the train rather than a clock time — if it runs late, the car is still waiting for the right one. Seven kilometres in from Knowledge Economic City is a short run on open road; the only part that varies is where the car can set you down once you are in the central area, and that is confirmed when the journey is arranged.",
      ar: "وهو الاتجاه الأيسر. أرسل رقم القطار وموعد وصوله مع اسم الفندق، ويُضبط الاستقبال على القطار لا على الساعة — فإن تأخر، تبقى السيارة بانتظار القطار الصحيح. والسبعة كيلومترات من مدينة المعرفة الاقتصادية طريق قصير مفتوح؛ وما يتغيّر وحده هو أين تستطيع السيارة إنزالك بعد دخول المنطقة المركزية، ويُؤكَّد ذلك عند ترتيب الرحلة.",
    },
  },

  checklist: {
    heading: { en: "What to send us", ar: "ما ترسله إلينا" },
    items: [
      {
        en: "The train number and its time — departure for a pickup, arrival for a drop-off.",
        ar: "رقم القطار وموعده — المغادرة للاستقبال، والوصول للتوصيل.",
      },
      {
        en: "The hotel's full name. The central area holds many hotels within a few streets, and several share a brand.",
        ar: "اسم الفندق كاملًا. فالمنطقة المركزية تضمّ فنادق كثيرة في شوارع متجاورة، ويشترك عدد منها في اسم تجاري.",
      },
      {
        en: "How many passengers and how many suitcases between them.",
        ar: "عدد الركاب وعدد الحقائب بينهم.",
      },
      {
        en: "Whether you intend to pray before you leave, and which prayer.",
        ar: "هل تنوي الصلاة قبل المغادرة، وأي صلاة.",
      },
      {
        en: "Anyone who should not be walking far with luggage.",
        ar: "من ينبغي ألا يمشي بعيدًا حاملًا أمتعة.",
      },
    ],
  },

  faqHeading: { en: "Common questions", ar: "أسئلة متكررة" },

  faqs: [
    {
      question: {
        en: "How far is the station from the Prophet's Mosque?",
        ar: "كم تبعد المحطة عن المسجد النبوي؟",
      },
      answer: {
        en: "About 7 km, in Knowledge Economic City. That is roughly twice as far out as Makkah's station is from the Grand Mosque, though the road leg here is the simpler of the two.",
        ar: "نحو 7 كم، في مدينة المعرفة الاقتصادية. وهي تقريبًا ضعف بُعد محطة مكة عن المسجد الحرام، وإن كانت المرحلة البرية هنا أيسر منها.",
      },
    },
    {
      question: {
        en: "What time should the car collect us for our train?",
        ar: "في أي وقت تستقبلنا السيارة لقطارنا؟",
      },
      answer: {
        en: "Tell us the train and the hotel and we will propose a time, with the reasoning. We do not publish a fixed figure because the sensible margin depends on where the car can collect you, the time of day, the season and how much luggage is being loaded. Where we are unsure, we go earlier.",
        ar: "أخبرنا بالقطار والفندق ونقترح موعدًا مع تعليله. ولا ننشر رقمًا ثابتًا لأن الهامش المعقول يعتمد على موضع استقبالك، ووقت اليوم، والموسم، وحجم الأمتعة المحمَّلة. وحيث لا نتيقّن، نبكّر.",
      },
    },
    {
      question: {
        en: "Our train is late. Does the pickup change?",
        ar: "تأخر قطارنا. هل يتغيّر الاستقبال؟",
      },
      answer: {
        en: "For an arrival, give us the train number rather than only a time and the pickup follows the train itself. For a departure, a delayed train does not usually change when you need to leave the hotel — the margin is built around getting there, not around the train's punctuality.",
        ar: "للوصول، أعطنا رقم القطار لا الوقت وحده، فيتبع الاستقبال القطار نفسه. أما للمغادرة فتأخر القطار لا يغيّر عادةً موعد خروجك من الفندق — فالهامش مبنيّ على بلوغ المحطة لا على انضباط القطار.",
      },
    },
    {
      question: {
        en: "Do you issue the train tickets?",
        ar: "هل تصدرون تذاكر القطار؟",
      },
      answer: {
        en: "No. The Haramain railway is operated by Saudi Arabia Railways, independently of us. Tickets, timetables and everything inside the station are theirs; we arrange the road journey at either end.",
        ar: "لا. فقطار الحرمين تشغّله الخطوط الحديدية السعودية باستقلال عنا. والتذاكر والجداول وكل ما داخل المحطة شأنها؛ ونحن نرتّب الرحلة البرية في الطرفين.",
      },
    },
    {
      question: {
        en: "Can you collect us from the station and take us to Makkah instead?",
        ar: "هل تستقبلوننا من المحطة وتنقلوننا إلى مكة بدلًا من ذلك؟",
      },
      answer: {
        en: "Yes — that is quoted as an intercity journey of roughly 440–450 km rather than a station transfer. Entry to Makkah is restricted to Muslims, and we only accept journeys there for passengers who may legally enter on the travel date.",
        ar: "نعم — ويُسعَّر ذلك رحلةً بين المدن نحو 440–450 كم لا نقلًا من محطة. ودخول مكة المكرمة مقصور على المسلمين، ولا نقبل رحلات إليها إلا لركاب يحق لهم دخولها نظامًا في تاريخ الرحلة.",
      },
    },
    {
      question: {
        en: "Is the station or the airport the better arrival?",
        ar: "أيّهما أفضل للوصول: المحطة أم المطار؟",
      },
      answer: {
        en: "Whichever your ticket is for — but for the road leg the station is closer: about 7 km against roughly 20 km from the airport, which published estimates put at around 25 minutes. Both are quoted the same way, and both end with the same question about where the car can set you down.",
        ar: "ما تحمل تذكرتك — لكن من جهة المرحلة البرية فالمحطة أقرب: نحو 7 كم مقابل قرابة 20 كم من المطار، وتضعها التقديرات المنشورة عند نحو 25 دقيقة. ويُسعَّر كلاهما بالطريقة نفسها، وينتهيان بالسؤال نفسه عن موضع إنزالك.",
      },
    },
  ] satisfies ClusterFaq[],

  cta: {
    eyebrow: { en: "The train will not wait", ar: "القطار لا ينتظر" },
    heading: { en: "Send us the train and the hotel", ar: "أرسل لنا القطار والفندق" },
    body: {
      en: "Give us the train number and time, the hotel name, and how many of you there are with how many bags. We will propose a pickup time with the reasoning behind it, and reply with a written quotation.",
      ar: "أعطنا رقم القطار وموعده، واسم الفندق، وعددكم وعدد حقائبكم. سنقترح موعد استقبال مع تعليله، ونرد بعرض سعر مكتوب.",
    },
    button: { en: "Request a station transfer quote", ar: "اطلب عرض سعر للنقل إلى المحطة" },
  },

  whatsappMessage: {
    en: "Hello, I would like a quotation for a transfer to Madinah Haramain station.",
    ar: "السلام عليكم، أرغب في عرض سعر للنقل إلى محطة قطار الحرمين في المدينة المنورة.",
  },
  whatsappCta: { en: "Ask on WhatsApp", ar: "اسأل عبر واتساب" },

  relatedHeading: { en: "Related pages", ar: "صفحات ذات صلة" },

  related: [
    {
      routeKey: "madinahHotelTransfers",
      label: { en: "Madinah hotel transfers", ar: "النقل إلى فنادق المدينة" },
      note: {
        en: "The central area and its timetable, and how the pickup point is settled.",
        ar: "المنطقة المركزية وجدولها، وكيف تُحسم نقطة الاستقبال.",
      },
    },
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
        en: "The other arrival, about 20 km out and matched to your flight.",
        ar: "الوصول الآخر، على نحو 20 كم ومضبوط على رحلتك.",
      },
    },
    {
      routeKey: "makkahStation",
      label: { en: "Makkah Haramain station", ar: "محطة قطار الحرمين في مكة" },
      note: {
        en: "The other end of the line, about 3 km from the Grand Mosque.",
        ar: "الطرف الآخر من الخط، على نحو 3 كم من المسجد الحرام.",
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
  ] satisfies RelatedLink[],
};
