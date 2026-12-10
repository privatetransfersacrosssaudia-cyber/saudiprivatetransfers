import type { Bilingual as B } from "@/lib/i18n/config";
import type { SiteImageKey } from "@/lib/site-images";
import type { RouteKey } from "@/lib/i18n/routes";
import type { ClusterFaq, RelatedLink } from "@/lib/content/riyadh/types";

/**
 * The regional airport pages.
 *
 * ## Where the facts come from
 *
 * Every airport name and distance here is already published on that city's
 * own hub page, which is owner-approved copy — not written fresh for these
 * pages and not taken from a directory. That matters because the public
 * sources disagree with each other on several of these names: Tabuk's is
 * **Prince Sultan bin Abdulaziz International**, not the "Tabuk Regional"
 * that a guess would produce, and Yanbu's is spelled two ways across
 * different listings. Where the hub states a distance from the city centre
 * it is repeated; where it does not, none is invented.
 *
 * The IATA codes were verified in December 2026 against the IATA code search
 * and airline and airport directories: ULH, AHB, TIF, HOF, TUU, YNB, ELQ,
 * GIZ, EAM. Those the hubs already carried (TUU, ELQ, GIZ) agreed.
 *
 * ## Prices
 *
 * There are none here, and that is a finding rather than an omission. The
 * reference site the owner pointed at publishes no fares on its fleet page
 * and only two route prices on its home page, both for journeys between the
 * holy cities — nothing for any of these nine airports. So there was nothing
 * to quote from. Inventing a figure would contradict the rest of this site,
 * which states plainly that a price follows a written quotation, and would
 * be a number the owner had never agreed to honour.
 *
 * The vehicle *models* below are different: the owner named them directly,
 * so they are published as examples of what a category may arrive as, with
 * no claim that a particular model is guaranteed for a particular journey.
 */

export type AirportFact = {
  /** Two or three words. Rendered on the board strip. */
  label: B<string>;
  value: B<string>;
};

export type AirportPage = {
  routeKey: RouteKey;
  cityRouteKey: RouteKey;
  imageKey: SiteImageKey;
  secondImageKey?: SiteImageKey;
  /** The IATA code, set large: the page's strongest visual element. */
  iata: string;
  seo: { title: B<string>; description: B<string> };
  crumbLabel: B<string>;
  cityLabel: B<string>;
  eyebrow: B<string>;
  title: B<string>;
  standfirst: B<string>;
  /** Airport name as the city hub publishes it. */
  airportName: B<string>;
  facts: AirportFact[];
  /** Why people fly in — the entity-rich paragraph, two or three sentences. */
  context: B<string>;
  arriving: B<string>;
  departing: B<string>;
  /** Anything true of this airport specifically. Optional. */
  note?: B<string>;
  faqs: ClusterFaq[];
  related: RelatedLink[];
};

/**
 * Vehicle categories with the models the owner named.
 *
 * Shared across the nine pages so a correction lands once. The models are
 * examples of what a category may arrive as — the site has never claimed a
 * specific car for a specific booking, and does not start here.
 */
export const fleet: {
  name: B<string>;
  examples: B<string>;
  suits: B<string>;
}[] = [
  {
    name: { en: "Sedan", ar: "سيدان" },
    examples: { en: "Camry · Sonata · Elantra", ar: "كامري · سوناتا · إلنترا" },
    suits: {
      en: "One to three travellers with cabin bags. The usual answer for a short airport run.",
      ar: "من مسافر إلى ثلاثة بأمتعة يد. الخيار المعتاد لرحلة مطار قصيرة.",
    },
  },
  {
    name: { en: "Midsize SUV", ar: "دفع رباعي متوسط" },
    examples: { en: "Toyota Fortuner", ar: "تويوتا فورتشنر" },
    suits: {
      en: "A higher ride and more room for cases, and the category to raise where a road leaves the asphalt.",
      ar: "جلسة أعلى ومساحة أكبر للحقائب، والفئة التي تُطرح حين يغادر الطريق الإسفلت.",
    },
  },
  {
    name: { en: "Full-size SUV", ar: "دفع رباعي كبير" },
    examples: { en: "GMC Yukon", ar: "جي إم سي يوكن" },
    suits: {
      en: "A family with real luggage who would rather not split across two cars.",
      ar: "عائلة بأمتعة حقيقية تفضّل ألا تتفرّق على سيارتين.",
    },
  },
  {
    name: { en: "Van", ar: "ڤان" },
    examples: { en: "High-roof passenger van", ar: "ڤان ركاب بسقف مرتفع" },
    suits: {
      en: "Larger groups, or a party whose bags need the space more than the seats do.",
      ar: "المجموعات الأكبر، أو مجموعة تحتاج أمتعتها المساحة أكثر مما تحتاجها مقاعدها.",
    },
  },
];

/** True of every airport page; stated once and shared. */
export const quotationNote: B<string> = {
  en: "We publish no fixed fare for these journeys. Send the flight number, the address and how many of you there are, and you get a price in writing for that journey before anything is booked — by WhatsApp if that is quicker for you.",
  ar: "لا ننشر سعرًا ثابتًا لهذه الرحلات. أرسل رقم الرحلة والعنوان وعددكم، ويصلك سعر مكتوب لتلك الرحلة قبل أي حجز — عبر واتساب إن كان ذلك أسرع لك.",
};

export const flightNote: B<string> = {
  en: "Give the flight number rather than a clock time. The pickup is set from the aircraft, so a delay moves the car instead of leaving you paying for a driver who waited on the wrong hour.",
  ar: "أعطِ رقم الرحلة لا الساعة. فالاستقبال يُضبط على الطائرة، وبذلك يحرّك التأخيرُ السيارةَ بدل أن تدفع لسائق انتظر في ساعة خاطئة.",
};

/* ========================================================================== */

export const airports: AirportPage[] = [
  {
    routeKey: "alulaAirport",
    cityRouteKey: "alula",
    imageKey: "alula-hegra",
    secondImageKey: "alula-elephant-rock",
    iata: "ULH",
    seo: {
      title: {
        en: "AlUla Airport Transfers (ULH) | Private Car to Your Hotel",
        ar: "النقل من مطار العلا (ULH) | سيارة خاصة إلى فندقك",
      },
      description: {
        en: "Private transfers from AlUla airport to hotels, Old Town, Hegra and Elephant Rock. Send your flight number for a written quote, or book on WhatsApp.",
        ar: "نقل خاص من مطار العلا إلى الفنادق والبلدة القديمة والحِجر وصخرة الفيل. أرسل رقم رحلتك لعرض سعر مكتوب، أو احجز عبر واتساب.",
      },
    },
    crumbLabel: { en: "AlUla airport transfers", ar: "النقل من مطار العلا" },
    cityLabel: { en: "AlUla", ar: "العلا" },
    eyebrow: { en: "Madinah Region · AlUla", ar: "منطقة المدينة المنورة · العلا" },
    title: { en: "AlUla airport transfers", ar: "النقل من مطار العلا" },
    standfirst: {
      en: "Most people landing here are going somewhere specific — a resort in the valley, the Old Town, or straight out to Hegra. Tell us which, and the car is waiting when the aircraft is down rather than when the timetable said it would be.",
      ar: "معظم من يهبط هنا قاصد موضعًا بعينه — منتجعًا في الوادي، أو البلدة القديمة، أو الحِجر مباشرة. أخبرنا بأيّها، وتكون السيارة بانتظارك حين تهبط الطائرة لا حين قال الجدول.",
    },
    airportName: { en: "AlUla airport", ar: "مطار العلا" },
    facts: [
      { label: { en: "Serves", ar: "يخدم" }, value: { en: "AlUla valley", ar: "وادي العلا" } },
      { label: { en: "From Madinah", ar: "من المدينة" }, value: { en: "~383 km by road", ar: "~383 كم برًّا" } },
    ],
    context: {
      en: "AlUla is an oasis valley in the north-west, known in antiquity as Dadan. Hegra, among the first Saudi sites inscribed on the UNESCO World Heritage List in 2008, sits nearby, and Elephant Rock is a short drive from the town. Arrivals here are overwhelmingly visitors rather than commuters, which is why luggage and a late landing matter more on this run than on most.",
      ar: "العلا وادٍ واحي في الشمال الغربي، عُرف قديمًا بدادان. وقربه الحِجر، من أوائل المواقع السعودية المدرجة في قائمة اليونسكو للتراث العالمي عام 2008، وصخرة الفيل على مسافة قصيرة من البلدة. والوافدون هنا زوار في الغالب لا مقيمون، ولهذا تكون الأمتعة والهبوط المتأخر أهمّ في هذه الرحلة منها في غيرها.",
    },
    arriving: {
      en: "Flight number, the hotel or resort name, and how many of you there are with how many cases. Resorts in the valley are spread out and several share an access road, so the full name settles which gate the driver uses.",
      ar: "رقم الرحلة، واسم الفندق أو المنتجع، وعددكم وعدد حقائبكم. ومنتجعات الوادي متباعدة ويشترك عدد منها في طريق واحد، فالاسم الكامل يحسم أي بوابة يسلكها السائق.",
    },
    departing: {
      en: "Give us the check-in time and we work back from it. If you want Hegra or the Old Town on the way to the airport, say so — it is quoted as part of the journey rather than added on the day.",
      ar: "أعطنا موعد إنهاء الإجراءات ونحسب رجوعًا منه. وإن أردت الحِجر أو البلدة القديمة في الطريق إلى المطار فاذكر ذلك — يُسعَّر ضمن الرحلة لا يُضاف يوم السفر.",
    },
    faqs: [
      {
        question: { en: "Can you take us to Hegra from the airport?", ar: "هل تنقلوننا إلى الحِجر من المطار؟" },
        answer: {
          en: "Yes, and plenty of people do exactly that rather than checking in first. Say so in the enquiry with your flight number — entry to the site itself is arranged through the site, not through us, so check what you need for your date.",
          ar: "نعم، وكثيرون يفعلون ذلك بدل التوجه إلى الفندق أولًا. اذكر ذلك في الطلب مع رقم رحلتك — أما دخول الموقع نفسه فيُرتَّب معه لا معنا، فتحقّق مما يلزمك في تاريخك.",
        },
      },
      {
        question: { en: "Is it better to fly in or drive from Madinah?", ar: "أيّهما أفضل: الطيران أم القيادة من المدينة؟" },
        answer: {
          en: "The road from Madinah is about 383 km, which is a real drive rather than a hop. If you are already in Madinah and travelling with family and luggage, the car is often the simpler answer; if you are coming from further, flying in and taking a short transfer usually wins. We quote either.",
          ar: "الطريق من المدينة نحو 383 كم، وهي قيادة حقيقية لا تنقّلًا قصيرًا. فإن كنت في المدينة أصلًا ومسافرًا مع عائلة وأمتعة فالسيارة أيسر غالبًا؛ وإن كنت قادمًا من أبعد فالطيران ثم نقل قصير أفضل عادةً. ونسعّر الاثنين.",
        },
      },
      {
        question: { en: "Will the driver wait if the flight is late?", ar: "هل ينتظر السائق إن تأخرت الرحلة؟" },
        answer: {
          en: "The pickup is set from the flight number, so a delay moves the pickup with it. That is the whole reason we ask for the number instead of a time.",
          ar: "يُضبط الاستقبال على رقم الرحلة، فيتحرك مع التأخير. وهذا كل سبب طلبنا الرقم بدل الوقت.",
        },
      },
    ],
    related: [
      { routeKey: "alula", label: { en: "AlUla transfers", ar: "خدمات النقل في العلا" }, note: { en: "The town, Old Town, Hegra and Elephant Rock, and the road from Madinah.", ar: "البلدة والبلدة القديمة والحِجر وصخرة الفيل، والطريق من المدينة." } },
      { routeKey: "riyadhToAlUla", label: { en: "Riyadh to AlUla", ar: "من الرياض إلى العلا" }, note: { en: "The long road north-west, if you would rather drive than fly.", ar: "الطريق الطويل شمالًا غربًا، إن فضّلت القيادة على الطيران." } },
      { routeKey: "airportTransfers", label: { en: "Airport transfers", ar: "النقل من وإلى المطارات" }, note: { en: "How airport journeys are arranged across the Kingdom.", ar: "كيف تُرتَّب رحلات المطارات في أنحاء المملكة." } },
    ],
  },

  {
    routeKey: "abhaAirport",
    cityRouteKey: "abha",
    imageKey: "abha-cable-car",
    secondImageKey: "dest-abha",
    iata: "AHB",
    seo: {
      title: {
        en: "Abha Airport Transfers (AHB) | Private Car, Abha & Khamis",
        ar: "النقل من مطار أبها (AHB) | سيارة خاصة لأبها وخميس مشيط",
      },
      description: {
        en: "Private transfers from Abha International Airport to Abha, Khamis Mushait and the highlands. Flight-tracked pickups, written quote or WhatsApp booking.",
        ar: "نقل خاص من مطار أبها الدولي إلى أبها وخميس مشيط والمرتفعات. استقبال مرتبط برقم الرحلة، وعرض سعر مكتوب أو حجز عبر واتساب.",
      },
    },
    crumbLabel: { en: "Abha airport transfers", ar: "النقل من مطار أبها" },
    cityLabel: { en: "Abha", ar: "أبها" },
    eyebrow: { en: "Asir Region · Abha", ar: "منطقة عسير · أبها" },
    title: { en: "Abha airport transfers", ar: "النقل من مطار أبها" },
    standfirst: {
      en: "The airport sits between two cities, so the first question is always which one you are actually going to. Abha and Khamis Mushait are different drives from the same terminal, and the quotation follows the address rather than the region.",
      ar: "يقع المطار بين مدينتين، فالسؤال الأول دائمًا: إلى أيّهما أنت ذاهب فعلًا؟ فأبها وخميس مشيط رحلتان مختلفتان من الصالة نفسها، ويتبع عرض السعر العنوان لا المنطقة.",
    },
    airportName: { en: "Abha International Airport", ar: "مطار أبها الدولي" },
    facts: [
      { label: { en: "From Abha", ar: "من أبها" }, value: { en: "~22 km", ar: "~22 كم" } },
      { label: { en: "Position", ar: "الموقع" }, value: { en: "Between Abha and Khamis Mushait", ar: "بين أبها وخميس مشيط" } },
    ],
    context: {
      en: "Abha is the highland capital of Asir, and the region's draw is altitude: Al Soudah, the highest ground in the country at around 3,015 m, is west of the city, and Rijal Almaa — named one of UN Tourism's Best Tourism Villages in 2021 — lies about 45 km away down a steep mountain road. Many arrivals here are heading straight past the city into the mountains.",
      ar: "أبها عاصمة عسير الجبلية، وجاذبية المنطقة ارتفاعها: فالسودة، أعلى أرض في البلاد عند نحو 3,015 مترًا، غرب المدينة، ورجال ألمع — التي اختيرت ضمن أفضل القرى السياحية لدى منظمة السياحة العالمية عام 2021 — على نحو 45 كم عبر طريق جبلي شديد الانحدار. وكثير من الواصلين هنا يمضون من المطار إلى الجبال مباشرة.",
    },
    arriving: {
      en: "Flight number, and the address with the city named — Abha or Khamis Mushait. If you are heading for Al Soudah or Rijal Almaa instead of a hotel, say so: those are mountain roads and the journey is quoted differently.",
      ar: "رقم الرحلة، والعنوان مع تسمية المدينة — أبها أو خميس مشيط. وإن كنت قاصدًا السودة أو رجال ألمع بدل فندق فاذكر ذلك: فتلك طرق جبلية وتُسعَّر الرحلة على نحو مختلف.",
    },
    departing: {
      en: "Check-in time and the pickup address. Coming down from the highlands takes longer than the map suggests, so an early-morning departure from Al Soudah is planned with a margin rather than against one.",
      ar: "موعد إنهاء الإجراءات وعنوان الاستقبال. والنزول من المرتفعات أطول مما توحي الخريطة، فمغادرة صباحية باكرة من السودة تُخطَّط بهامش لا بالتضييق.",
    },
    faqs: [
      {
        question: { en: "Do you serve Khamis Mushait from the airport?", ar: "هل تخدمون خميس مشيط من المطار؟" },
        answer: {
          en: "Yes. The airport lies between the two cities, so Khamis Mushait is a normal destination from it rather than an extra. Give the address and it is quoted the same way as an Abha one.",
          ar: "نعم. فالمطار بين المدينتين، وخميس مشيط وجهة معتادة منه لا إضافة. أعطِ العنوان ويُسعَّر كما يُسعَّر عنوان في أبها.",
        },
      },
      {
        question: { en: "Can you take us up to Al Soudah?", ar: "هل تنقلوننا إلى السودة؟" },
        answer: {
          en: "Ask, and say whether it is a drop-off or a day with stops — they are quoted differently. It is a mountain road and the weather up there changes faster than it does in the city, which is worth planning around rather than discovering.",
          ar: "اسأل، واذكر هل هو إيصال أم يوم بمحطات — فلكلٍّ تسعيره. وهو طريق جبلي، والطقس هناك يتغير أسرع منه في المدينة، ويستحق ذلك تخطيطًا لا اكتشافًا.",
        },
      },
      {
        question: { en: "How far is the airport from Abha?", ar: "كم يبعد المطار عن أبها؟" },
        answer: {
          en: "About 22 km. It sits between Abha and Khamis Mushait, so neither city is far — but they are different journeys and the price follows the one you actually need.",
          ar: "نحو 22 كم. ويقع بين أبها وخميس مشيط، فلا تبعد أيٌّ منهما — لكنهما رحلتان مختلفتان، ويتبع السعر ما تحتاجه فعلًا.",
        },
      },
    ],
    related: [
      { routeKey: "abha", label: { en: "Abha & Khamis Mushait", ar: "أبها وخميس مشيط" }, note: { en: "The city hub: local journeys, the highlands, and Rijal Almaa.", ar: "مركز المدينة: التنقل المحلي والمرتفعات ورجال ألمع." } },
      { routeKey: "privateDayTrips", label: { en: "Private day trips", ar: "الرحلات اليومية الخاصة" }, note: { en: "A car and driver for the mountain roads, quoted as one day.", ar: "سيارة وسائق لطرق الجبل، تُسعَّر يومًا واحدًا." } },
      { routeKey: "airportTransfers", label: { en: "Airport transfers", ar: "النقل من وإلى المطارات" }, note: { en: "How airport journeys are arranged across the Kingdom.", ar: "كيف تُرتَّب رحلات المطارات في أنحاء المملكة." } },
    ],
  },

  {
    routeKey: "taifAirport",
    cityRouteKey: "taif",
    imageKey: "dest-taif",
    secondImageKey: "taif-al-shafa",
    iata: "TIF",
    seo: {
      title: {
        en: "Taif Airport Transfers (TIF) | Private Car to Taif & Al Hada",
        ar: "النقل من مطار الطائف (TIF) | سيارة خاصة للطائف والهدا",
      },
      description: {
        en: "Private transfers from Taif airport to the city, Al Hada and Al Shafa — and down to Makkah. Flight-tracked pickups, written quote or WhatsApp booking.",
        ar: "نقل خاص من مطار الطائف إلى المدينة والهدا والشفا — ونزولًا إلى مكة. استقبال مرتبط برقم الرحلة، وعرض سعر مكتوب أو حجز عبر واتساب.",
      },
    },
    crumbLabel: { en: "Taif airport transfers", ar: "النقل من مطار الطائف" },
    cityLabel: { en: "Taif", ar: "الطائف" },
    eyebrow: { en: "Makkah Region · Taif", ar: "منطقة مكة المكرمة · الطائف" },
    title: { en: "Taif airport transfers", ar: "النقل من مطار الطائف" },
    standfirst: {
      en: "Taif's airport is the quiet way into the Makkah Region — and for pilgrims it is often the shorter one. The city sits about 1,800 metres up, so arriving here means you are already in the mountains rather than climbing to them.",
      ar: "مطار الطائف هو المدخل الهادئ إلى منطقة مكة المكرمة — وللحجاج والمعتمرين هو الأقصر غالبًا. فالمدينة على نحو 1,800 متر ارتفاعًا، والوصول إليها يعني أنك في الجبال أصلًا لا صاعدًا إليها.",
    },
    airportName: { en: "Taif International Airport", ar: "مطار الطائف الدولي" },
    facts: [
      { label: { en: "Position", ar: "الموقع" }, value: { en: "North-east of the city", ar: "شمال شرق المدينة" } },
      { label: { en: "To Makkah", ar: "إلى مكة" }, value: { en: "~90 km", ar: "~90 كم" } },
    ],
    context: {
      en: "Taif is the largest governorate in the Makkah Region and the Kingdom's rose city, up on the eastern slopes of the Sarawat mountains. Al Hada and Al Shafa are the highland stops people come for, and the road down to Makkah — about 90 km by the Al Hada route — makes this airport a practical arrival for an Umrah trip as well as a mountain one.",
      ar: "الطائف أكبر محافظات منطقة مكة المكرمة ومدينة الورد في المملكة، على السفوح الشرقية لجبال السروات. والهدا والشفا هما المحطتان الجبليتان المقصودتان، والطريق نزولًا إلى مكة — نحو 90 كم عبر طريق الهدا — يجعل هذا المطار وصولًا عمليًا لرحلة عمرة كما لرحلة جبل.",
    },
    arriving: {
      en: "Flight number and the address — in Taif, up at Al Hada or Al Shafa, or down in Makkah. The three are quite different journeys from the same terminal, and the last one is a descent rather than a city run.",
      ar: "رقم الرحلة والعنوان — في الطائف، أو أعلى في الهدا أو الشفا، أو نزولًا في مكة. والثلاثة رحلات مختلفة تمامًا من الصالة نفسها، وآخرها نزول لا تنقّل داخل مدينة.",
    },
    departing: {
      en: "Give the check-in time and where you are coming from. If that is Makkah, the climb takes longer than the distance suggests and the pickup is set earlier accordingly.",
      ar: "أعطِ موعد إنهاء الإجراءات ومن أين تأتي. فإن كان ذلك من مكة، فالصعود أطول مما توحي به المسافة، ويُحدَّد الاستقبال أبكر تبعًا لذلك.",
    },
    note: {
      en: "Entry to Makkah is restricted to Muslims. We only accept journeys into the city for passengers who may legally enter on the travel date.",
      ar: "دخول مكة المكرمة مقصور على المسلمين. ولا نقبل رحلات إلى المدينة إلا لركاب يحق لهم دخولها نظامًا في تاريخ الرحلة.",
    },
    faqs: [
      {
        question: { en: "Can you drive us from Taif airport to Makkah?", ar: "هل تنقلوننا من مطار الطائف إلى مكة؟" },
        answer: {
          en: "Yes — it is about 90 km down the mountain, and it is a common arrival for Umrah. Entry to Makkah is restricted to Muslims, and we only accept journeys there for passengers who may legally enter on the travel date.",
          ar: "نعم — نحو 90 كم نزولًا من الجبل، وهو وصول شائع للعمرة. ودخول مكة مقصور على المسلمين، ولا نقبل رحلات إليها إلا لركاب يحق لهم دخولها نظامًا في تاريخ الرحلة.",
        },
      },
      {
        question: { en: "Is Taif airport better than Jeddah for Makkah?", ar: "هل مطار الطائف أفضل من جدة لمكة؟" },
        answer: {
          en: "Sometimes. Taif is the quieter terminal and the road down is shorter than the run from Jeddah, but far fewer flights serve it. It is worth checking both when you book the flight rather than after.",
          ar: "أحيانًا. فالطائف الصالة الأهدأ والطريق نزولًا أقصر من طريق جدة، لكن الرحلات إليه أقل بكثير. ويُستحسن النظر في الاثنين عند حجز الطيران لا بعده.",
        },
      },
      {
        question: { en: "Can we stop at Al Hada on the way?", ar: "هل نتوقف في الهدا في الطريق؟" },
        answer: {
          en: "Say so in the enquiry and roughly how long you want there. Al Hada is on the escarpment road, so a stop is natural — it lengthens the journey and is quoted as part of it rather than added at the roadside.",
          ar: "اذكر ذلك في الطلب مع المدة التي تريدها تقريبًا. فالهدا على طريق الحافة، والتوقف فيها طبيعي — يطيل الرحلة ويُسعَّر ضمنها لا يُضاف على الطريق.",
        },
      },
    ],
    related: [
      { routeKey: "taif", label: { en: "Taif transfers", ar: "خدمات النقل في الطائف" }, note: { en: "The city hub: Al Hada, Al Shafa, and the roads from Makkah and Jeddah.", ar: "مركز المدينة: الهدا والشفا والطرق من مكة وجدة." } },
      { routeKey: "riyadhToTaif", label: { en: "Riyadh to Taif", ar: "من الرياض إلى الطائف" }, note: { en: "The long road west, quoted as one private journey.", ar: "الطريق الطويل غربًا، يُسعَّر رحلةً خاصة واحدة." } },
      { routeKey: "umrahTransfers", label: { en: "Umrah transfers", ar: "نقل العمرة" }, note: { en: "The whole trip rather than one leg: arrival, hotels and the road between the holy cities.", ar: "الرحلة كاملةً لا مرحلة: الوصول والفنادق والطريق بين الحرمين." } },
      { routeKey: "airportTransfers", label: { en: "All airport transfers", ar: "كل خدمات نقل المطارات" }, note: { en: "The service page: how arrivals and departures are arranged, and the other twelve airports with a page.", ar: "صفحة الخدمة: كيف تُرتَّب رحلات الوصول والمغادرة، والمطارات الاثنا عشر الأخرى التي لها صفحات." } },
    ],
  },

  {
    routeKey: "alAhsaAirport",
    cityRouteKey: "alAhsa",
    imageKey: "alahsa-qasr-ibrahim",
    secondImageKey: "alahsa-qaysariyah",
    iata: "HOF",
    seo: {
      title: {
        en: "Al-Ahsa Airport Transfers (HOF) | Hofuf & Al-Mubarraz",
        ar: "النقل من مطار الأحساء (HOF) | الهفوف والمبرز",
      },
      description: {
        en: "Private transfers from Al-Ahsa International Airport to hotels in Hofuf and Al-Mubarraz. Flight-tracked pickups, written quote or WhatsApp booking.",
        ar: "نقل خاص من مطار الأحساء الدولي إلى فنادق الهفوف والمبرز. استقبال مرتبط برقم الرحلة، وعرض سعر مكتوب أو حجز عبر واتساب.",
      },
    },
    crumbLabel: { en: "Al-Ahsa airport transfers", ar: "النقل من مطار الأحساء" },
    cityLabel: { en: "Al Ahsa", ar: "الأحساء" },
    eyebrow: { en: "Eastern Province · Al Ahsa", ar: "المنطقة الشرقية · الأحساء" },
    title: { en: "Al-Ahsa airport transfers", ar: "النقل من مطار الأحساء" },
    standfirst: {
      en: "Al Ahsa is two cities with one airport between them, and telling us which you are staying in does most of the work. Hofuf and Al-Mubarraz are near neighbours but they are not the same address.",
      ar: "الأحساء مدينتان بينهما مطار واحد، وإخبارنا بأيّهما تقيم يؤدي معظم العمل. فالهفوف والمبرز جارتان قريبتان لكنهما ليستا العنوان نفسه.",
    },
    airportName: { en: "Al-Ahsa International Airport", ar: "مطار الأحساء الدولي" },
    facts: [
      { label: { en: "Serves", ar: "يخدم" }, value: { en: "Hofuf · Al-Mubarraz", ar: "الهفوف · المبرز" } },
      { label: { en: "Region", ar: "المنطقة" }, value: { en: "Eastern Province", ar: "المنطقة الشرقية" } },
    ],
    context: {
      en: "Al Ahsa is the oasis inland from the Gulf cities, and its palm groves are on the UNESCO World Heritage List. Qasr Ibrahim and the Qaysariyah souq are in Hofuf, which is where most visitors stay; Al-Mubarraz is the second city a few minutes north. Business travel and the oasis itself account for most arrivals.",
      ar: "الأحساء هي الواحة في الداخل بعيدًا عن مدن الخليج، وبساتين نخيلها مدرجة في قائمة اليونسكو للتراث العالمي. وقصر إبراهيم وسوق القيصرية في الهفوف، وفيها يقيم معظم الزوار؛ والمبرز المدينة الثانية على بعد دقائق شمالًا. ويشكّل سفر الأعمال والواحة نفسها معظم الوافدين.",
    },
    arriving: {
      en: "Flight number, the hotel and which of the two cities it is in, plus the entrance if the hotel has more than one. That last detail saves more time here than anywhere else on this list.",
      ar: "رقم الرحلة، والفندق وأيّ المدينتين هو فيها، والمدخل إن كان للفندق أكثر من مدخل. وهذه التفصيلة الأخيرة توفّر وقتًا هنا أكثر من أي موضع آخر في هذه القائمة.",
    },
    departing: {
      en: "The airline's check-in time and the pickup address, and we work back from it. Where the car can wait depends on the hotel and the traffic that day, so the point is confirmed for each journey.",
      ar: "موعد إنهاء إجراءات شركة الطيران وعنوان الاستقبال، ونحسب رجوعًا منه. وموضع انتظار السيارة يعتمد على الفندق والحركة ذلك اليوم، فيُؤكَّد لكل رحلة.",
    },
    faqs: [
      {
        question: { en: "Do you meet flights at Al-Ahsa International Airport?", ar: "هل تستقبلون الرحلات في مطار الأحساء الدولي؟" },
        answer: {
          en: "Yes, for arrivals and departures both. Send the flight number and your hotel or address; the pickup follows the aircraft rather than a clock time, and the meeting arrangement is confirmed for your journey.",
          ar: "نعم، للوصول والمغادرة معًا. أرسل رقم الرحلة وفندقك أو عنوانك؛ ويتبع الاستقبال الطائرة لا الساعة، ويُؤكَّد ترتيب اللقاء لرحلتك.",
        },
      },
      {
        question: { en: "Can you take us from the airport to Dammam or Al Khobar?", ar: "هل تنقلوننا من المطار إلى الدمام أو الخبر؟" },
        answer: {
          en: "Yes, as an intercity journey rather than an airport run — different distance, different price. Give both addresses and the flight number and it is quoted as one journey.",
          ar: "نعم، رحلةً بين المدن لا تنقّل مطار — فالمسافة مختلفة والسعر مختلف. أعطِ العنوانين ورقم الرحلة وتُسعَّر رحلةً واحدة.",
        },
      },
      {
        question: { en: "Can we see the oasis on the way in?", ar: "هل نرى الواحة في الطريق؟" },
        answer: {
          en: "Ask and say how long you want. A stop at Qasr Ibrahim or the Qaysariyah souq after a flight is a common request; it is quoted as part of the journey, and opening arrangements at each site are set by the site rather than by us.",
          ar: "اسأل واذكر المدة التي تريدها. فالتوقف عند قصر إبراهيم أو سوق القيصرية بعد الطيران طلب شائع؛ ويُسعَّر ضمن الرحلة، أما مواعيد كل موضع فيحدّدها هو لا نحن.",
        },
      },
    ],
    related: [
      { routeKey: "alAhsa", label: { en: "Al Ahsa transfers", ar: "خدمات النقل في الأحساء" }, note: { en: "The city hub: Hofuf, Al-Mubarraz and the oasis.", ar: "مركز المدينة: الهفوف والمبرز والواحة." } },
      { routeKey: "dammam", label: { en: "Dammam and the Eastern Province", ar: "الدمام والمنطقة الشرقية" }, note: { en: "The coast an hour or so away, and its own airport.", ar: "الساحل على بعد ساعة تقريبًا، ومطاره الخاص." } },
      { routeKey: "airportTransfers", label: { en: "Airport transfers", ar: "النقل من وإلى المطارات" }, note: { en: "How airport journeys are arranged across the Kingdom.", ar: "كيف تُرتَّب رحلات المطارات في أنحاء المملكة." } },
    ],
  },

  {
    routeKey: "tabukAirport",
    cityRouteKey: "tabuk",
    imageKey: "tabuk-castle",
    secondImageKey: "tabuk-al-tawbah-mosque",
    iata: "TUU",
    seo: {
      title: {
        en: "Tabuk Airport Transfers (TUU) | Private Car into the City",
        ar: "النقل من مطار تبوك (TUU) | سيارة خاصة إلى المدينة",
      },
      description: {
        en: "Private transfers from Prince Sultan bin Abdulaziz International Airport into Tabuk city, about 5 km away. Flight-tracked pickups and a written quote.",
        ar: "نقل خاص من مطار الأمير سلطان بن عبدالعزيز الدولي إلى مدينة تبوك، على نحو 5 كم. استقبال مرتبط برقم الرحلة وعرض سعر مكتوب.",
      },
    },
    crumbLabel: { en: "Tabuk airport transfers", ar: "النقل من مطار تبوك" },
    cityLabel: { en: "Tabuk", ar: "تبوك" },
    eyebrow: { en: "Tabuk Region · Tabuk city", ar: "منطقة تبوك · مدينة تبوك" },
    title: { en: "Tabuk airport transfers", ar: "النقل من مطار تبوك" },
    standfirst: {
      en: "One of the shortest airport runs in the country — the terminal is about five kilometres from the city centre. Short does not mean unplanned: the pickup still follows the flight, and the meeting point is still agreed before you land.",
      ar: "من أقصر رحلات المطار في البلاد — فالصالة على نحو خمسة كيلومترات من وسط المدينة. والقِصر لا يعني الارتجال: فالاستقبال يتبع الرحلة، وتُتفق نقطة اللقاء قبل هبوطك.",
    },
    airportName: {
      en: "Prince Sultan bin Abdulaziz International Airport",
      ar: "مطار الأمير سلطان بن عبدالعزيز الدولي",
    },
    facts: [
      { label: { en: "From the centre", ar: "من وسط المدينة" }, value: { en: "~5 km", ar: "~5 كم" } },
      { label: { en: "Region", ar: "المنطقة" }, value: { en: "North-west", ar: "الشمال الغربي" } },
    ],
    context: {
      en: "Tabuk is the north-west's main city, and the province around it carries most of the Kingdom's border with Jordan. Tabuk Castle and the Hejaz Railway station are in the city itself. Many arrivals are business or family travel rather than tourism, which tends to mean earlier flights and tighter schedules.",
      ar: "تبوك مدينة الشمال الغربي الرئيسية، والمنطقة حولها تحمل معظم حدود المملكة مع الأردن. وقلعة تبوك ومحطة سكة الحجاز في المدينة نفسها. وكثير من الوافدين مسافرو أعمال أو عائلات لا سياح، وهذا يعني غالبًا رحلات أبكر وجداول أضيق.",
    },
    arriving: {
      en: "Flight number and the address in the city. The run is short, so the part worth getting right is where you meet the driver — that is confirmed for your journey rather than assumed.",
      ar: "رقم الرحلة والعنوان في المدينة. والطريق قصير، فما يستحق الضبط هو موضع لقائك بالسائق — ويُؤكَّد ذلك لرحلتك لا يُفترض.",
    },
    departing: {
      en: "Check-in time and the pickup address. Five kilometres is quick, but an early flight out of a quiet terminal still wants a margin rather than a sprint.",
      ar: "موعد إنهاء الإجراءات وعنوان الاستقبال. وخمسة كيلومترات سريعة، لكن رحلة باكرة من صالة هادئة تستحق هامشًا لا سباقًا.",
    },
    note: {
      en: "This page covers journeys within Tabuk city and at its airport. Hotel transfers, intercity journeys and the other governorates of the province — Duba, Haql, Tayma, Al-Wajh, Umluj — are not offered here at present.",
      ar: "تغطي هذه الصفحة الرحلات داخل مدينة تبوك وفي مطارها. أما النقل من الفنادق والرحلات بين المدن وبقية محافظات المنطقة — ضباء وحقل وتيماء والوجه وأملج — فغير متاحة هنا حاليًا.",
    },
    faqs: [
      {
        question: { en: "How far is the airport from Tabuk city?", ar: "كم يبعد المطار عن مدينة تبوك؟" },
        answer: {
          en: "About 5 km from the city centre, which makes it one of the shortest airport transfers we quote anywhere in the Kingdom.",
          ar: "نحو 5 كم من وسط المدينة، ما يجعله من أقصر رحلات المطار التي نسعّرها في المملكة.",
        },
      },
      {
        question: { en: "Can you take us on to NEOM or the coast?", ar: "هل تنقلوننا إلى نيوم أو الساحل؟" },
        answer: {
          en: "Not from this page at present. What we cover here is journeys within Tabuk city and at its airport; the coastal governorates and intercity runs are not offered yet. Ask anyway and you will get a straight answer rather than a maybe.",
          ar: "ليس من هذه الصفحة حاليًا. فما نغطيه هنا الرحلات داخل مدينة تبوك وفي مطارها؛ أما محافظات الساحل والرحلات بين المدن فغير متاحة بعد. واسأل على أي حال تحصل على جواب صريح لا على «ربما».",
        },
      },
      {
        question: { en: "Is the car waiting if we land late at night?", ar: "هل تنتظر السيارة إن هبطنا ليلًا متأخرين؟" },
        answer: {
          en: "The pickup is set from the flight number, so a late landing moves it. Send the number with the enquiry and the arrangement is confirmed before the date.",
          ar: "يُضبط الاستقبال على رقم الرحلة، فيتحرك مع الهبوط المتأخر. أرسل الرقم مع الطلب ويُؤكَّد الترتيب قبل الموعد.",
        },
      },
    ],
    related: [
      { routeKey: "tabuk", label: { en: "Tabuk transfers", ar: "خدمات النقل في تبوك" }, note: { en: "The city hub, and exactly what is and is not covered there.", ar: "مركز المدينة، وما يُغطّى فيه وما لا يُغطّى بالضبط." } },
      { routeKey: "saudiToJordan", label: { en: "Saudi Arabia to Jordan", ar: "من السعودية إلى الأردن" }, note: { en: "Tabuk province holds two of the three crossings into Jordan.", ar: "تضمّ منطقة تبوك اثنين من المعابر الثلاثة إلى الأردن." } },
      { routeKey: "airportTransfers", label: { en: "Airport transfers", ar: "النقل من وإلى المطارات" }, note: { en: "How airport journeys are arranged across the Kingdom.", ar: "كيف تُرتَّب رحلات المطارات في أنحاء المملكة." } },
    ],
  },

  {
    routeKey: "yanbuAirport",
    cityRouteKey: "yanbu",
    imageKey: "yanbu-old-town",
    iata: "YNB",
    seo: {
      title: {
        en: "Yanbu Airport Transfers (YNB) | Yanbu Al-Bahr & Industrial City",
        ar: "النقل من مطار ينبع (YNB) | ينبع البحر والمدينة الصناعية",
      },
      description: {
        en: "Private transfers from Yanbu airport to Yanbu Al-Bahr and public addresses in the Industrial City. Flight-tracked pickups and a written quote.",
        ar: "نقل خاص من مطار ينبع إلى ينبع البحر والعناوين العامة في المدينة الصناعية. استقبال مرتبط برقم الرحلة وعرض سعر مكتوب.",
      },
    },
    crumbLabel: { en: "Yanbu airport transfers", ar: "النقل من مطار ينبع" },
    cityLabel: { en: "Yanbu", ar: "ينبع" },
    eyebrow: { en: "Madinah Region · Red Sea coast", ar: "منطقة المدينة المنورة · ساحل البحر الأحمر" },
    title: { en: "Yanbu airport transfers", ar: "النقل من مطار ينبع" },
    standfirst: {
      en: "Yanbu is really three cities sharing a name, and the airport serves all of them. Which one your address is in changes the journey more than the distance from the terminal does.",
      ar: "ينبع في الحقيقة ثلاث مدن باسم واحد، والمطار يخدمها جميعًا. وأيّها يقع فيها عنوانك يغيّر الرحلة أكثر مما تغيّرها المسافة من الصالة.",
    },
    airportName: {
      en: "Prince Abdulmohsin bin Abdulaziz Airport",
      ar: "مطار الأمير عبدالمحسن بن عبدالعزيز",
    },
    facts: [
      { label: { en: "Serves", ar: "يخدم" }, value: { en: "Yanbu Al-Bahr · Industrial City", ar: "ينبع البحر · المدينة الصناعية" } },
      { label: { en: "From Madinah", ar: "من المدينة" }, value: { en: "~200 km", ar: "~200 كم" } },
    ],
    context: {
      en: "Yanbu sits on the Red Sea about 200 km west of Madinah — a historic port with some 2,500 years behind it, one of the Kingdom's main industrial bases, and a coast Visit Saudi calls the country's diving capital. Arrivals split between industry and the sea, and the two go to different parts of town.",
      ar: "تقع ينبع على البحر الأحمر على نحو 200 كم غرب المدينة المنورة — ميناء تاريخي خلفه نحو 2,500 سنة، وإحدى قواعد الصناعة الرئيسية في المملكة، وساحل تسمّيه «روح السعودية» عاصمةَ الغوص في البلاد. وينقسم الوافدون بين الصناعة والبحر، وهما يقصدان جهتين مختلفتين من المدينة.",
    },
    arriving: {
      en: "Flight number and the address, with the part of Yanbu named — Yanbu Al-Bahr or a public address in the Industrial City. The Industrial City is access-controlled in places, so the exact destination matters here.",
      ar: "رقم الرحلة والعنوان، مع تسمية الجهة من ينبع — ينبع البحر أو عنوان عام في المدينة الصناعية. فالمدينة الصناعية مقيّدة الدخول في مواضع، والوجهة الدقيقة مهمة هنا.",
    },
    departing: {
      en: "Check-in time and the pickup address. If you are coming from the Industrial City, say which gate or public address you are leaving from and the pickup is set accordingly.",
      ar: "موعد إنهاء الإجراءات وعنوان الاستقبال. وإن كنت قادمًا من المدينة الصناعية فاذكر البوابة أو العنوان العام الذي تنطلق منه، ويُحدَّد الاستقبال تبعًا لذلك.",
    },
    faqs: [
      {
        question: { en: "Do you go into Yanbu Industrial City?", ar: "هل تدخلون مدينة ينبع الصناعية؟" },
        answer: {
          en: "To public addresses in it, yes. Parts of the Industrial City are access-controlled and that is set by the operator rather than by us, so name the address and we will tell you plainly what is possible.",
          ar: "إلى العناوين العامة فيها، نعم. فبعض أجزاء المدينة الصناعية مقيّدة الدخول، وذلك تحدّده الجهة المشغّلة لا نحن، فسمِّ العنوان ونخبرك بصراحة بما هو ممكن.",
        },
      },
      {
        question: { en: "Can you drive us to Madinah from the airport?", ar: "هل تنقلوننا إلى المدينة المنورة من المطار؟" },
        answer: {
          en: "Yes — about 200 km east, quoted as an intercity journey rather than an airport run. Give the flight number and the Madinah address and the two legs are quoted as one.",
          ar: "نعم — نحو 200 كم شرقًا، وتُسعَّر رحلةً بين المدن لا تنقّل مطار. أعطِ رقم الرحلة وعنوان المدينة المنورة وتُسعَّر المرحلتان رحلةً واحدة.",
        },
      },
      {
        question: { en: "Is the airport near the old town?", ar: "هل المطار قريب من البلدة القديمة؟" },
        answer: {
          en: "Yanbu Al-Bahr, where the old town is, is the coastal part of the city and the usual destination from the terminal. Give the hotel name and the journey is quoted to the door where the access allows.",
          ar: "ينبع البحر، حيث البلدة القديمة، هي الجزء الساحلي من المدينة والوجهة المعتادة من الصالة. أعطِ اسم الفندق وتُسعَّر الرحلة حتى الباب حيث يسمح الوصول.",
        },
      },
    ],
    related: [
      { routeKey: "yanbu", label: { en: "Yanbu transfers", ar: "خدمات النقل في ينبع" }, note: { en: "The city hub: the three cities, the coast and the road from Madinah.", ar: "مركز المدينة: المدن الثلاث والساحل والطريق من المدينة المنورة." } },
      { routeKey: "madinah", label: { en: "Madinah transfers", ar: "خدمات النقل في المدينة المنورة" }, note: { en: "About 200 km east, and the region's main hub.", ar: "على نحو 200 كم شرقًا، ومركز المنطقة الرئيسي." } },
      { routeKey: "airportTransfers", label: { en: "Airport transfers", ar: "النقل من وإلى المطارات" }, note: { en: "How airport journeys are arranged across the Kingdom.", ar: "كيف تُرتَّب رحلات المطارات في أنحاء المملكة." } },
    ],
  },

  {
    routeKey: "qassimAirport",
    cityRouteKey: "buraydah",
    imageKey: "dest-buraydah",
    secondImageKey: "buraydah-date-market",
    iata: "ELQ",
    seo: {
      title: {
        en: "Qassim Airport Transfers (ELQ) | Buraydah & Unaizah",
        ar: "النقل من مطار القصيم (ELQ) | بريدة وعنيزة",
      },
      description: {
        en: "Private transfers from Prince Naif bin Abdulaziz International Airport to Buraydah, Unaizah and hotels. Flight-tracked pickups and a written quote.",
        ar: "نقل خاص من مطار الأمير نايف بن عبدالعزيز الدولي إلى بريدة وعنيزة والفنادق. استقبال مرتبط برقم الرحلة وعرض سعر مكتوب.",
      },
    },
    crumbLabel: { en: "Qassim airport transfers", ar: "النقل من مطار القصيم" },
    cityLabel: { en: "Buraydah", ar: "بريدة" },
    eyebrow: { en: "Qassim Region · Buraydah", ar: "منطقة القصيم · بريدة" },
    title: { en: "Qassim airport transfers", ar: "النقل من مطار القصيم" },
    standfirst: {
      en: "The airport serves the whole of Qassim, not just Buraydah — Unaizah is a normal destination from it rather than an extra. Name the city and the address, and the rest follows.",
      ar: "يخدم المطار القصيم كلها لا بريدة وحدها — وعنيزة وجهة معتادة منه لا إضافة. سمِّ المدينة والعنوان، ويتبع الباقي.",
    },
    airportName: {
      en: "Prince Naif bin Abdulaziz International Airport",
      ar: "مطار الأمير نايف بن عبدالعزيز الدولي",
    },
    facts: [
      { label: { en: "Serves", ar: "يخدم" }, value: { en: "Buraydah · Unaizah", ar: "بريدة · عنيزة" } },
      { label: { en: "Region", ar: "المنطقة" }, value: { en: "Qassim", ar: "القصيم" } },
    ],
    context: {
      en: "Qassim is the Kingdom's date country, and Buraydah's Dates City market is the reason a good share of visitors come at all — most of all in the season, when the city fills. Unaizah is the other main city, a short drive south-west, and the road in from Riyadh is a well-used one.",
      ar: "القصيم بلاد التمور في المملكة، وسوق مدينة التمور في بريدة هو سبب مجيء نصيب وافر من الزوار أصلًا — وأكثر ما يكون في الموسم حين تمتلئ المدينة. وعنيزة المدينة الرئيسية الأخرى، على مسافة قصيرة جنوبًا غربًا، والطريق من الرياض مطروق.",
    },
    arriving: {
      en: "Flight number, the city — Buraydah or Unaizah — and the address or hotel. In date season the city is busier than usual, which is worth saying if your timing is tight.",
      ar: "رقم الرحلة، والمدينة — بريدة أو عنيزة — والعنوان أو الفندق. وفي موسم التمور تكون المدينة أكثر ازدحامًا من المعتاد، ويستحق ذلك الذكر إن كان وقتك ضيقًا.",
    },
    departing: {
      en: "Check-in time and the pickup address. If you are leaving from the date market rather than a hotel, say so — it is a different part of the city and a different pickup point.",
      ar: "موعد إنهاء الإجراءات وعنوان الاستقبال. وإن كنت مغادرًا من سوق التمور لا من فندق فاذكر ذلك — فهي جهة أخرى من المدينة ونقطة استقبال أخرى.",
    },
    faqs: [
      {
        question: { en: "Do you cover Unaizah from the airport?", ar: "هل تغطّون عنيزة من المطار؟" },
        answer: {
          en: "Yes. The airport serves the region rather than one city, so Unaizah is quoted from it the same way Buraydah is. Give the address and the flight number.",
          ar: "نعم. فالمطار يخدم المنطقة لا مدينة واحدة، وتُسعَّر عنيزة منه كما تُسعَّر بريدة. أعطِ العنوان ورقم الرحلة.",
        },
      },
      {
        question: { en: "Can you take us to the date market?", ar: "هل تنقلوننا إلى سوق التمور؟" },
        answer: {
          en: "Yes, straight from the terminal if that is what you want — a lot of people do in season. Say roughly how long you want there and whether the car waits, because those are quoted differently.",
          ar: "نعم، من الصالة مباشرة إن أردت — وكثيرون يفعلون ذلك في الموسم. اذكر المدة التي تريدها تقريبًا وهل تنتظر السيارة، فلكلٍّ تسعيره.",
        },
      },
      {
        question: { en: "Is it quicker to fly or drive from Riyadh?", ar: "أيّهما أسرع من الرياض: الطيران أم القيادة؟" },
        answer: {
          en: "The road from Riyadh is a straightforward one and we quote it as a private intercity journey, which suits families and luggage. For a single traveller the flight is usually quicker once the airport time is counted. We will quote whichever you ask for.",
          ar: "الطريق من الرياض ميسور ونسعّره رحلةً خاصة بين المدن، وهو يناسب العائلات والأمتعة. وللمسافر المنفرد يكون الطيران أسرع عادةً بعد حساب وقت المطار. ونسعّر ما تطلبه.",
        },
      },
    ],
    related: [
      { routeKey: "buraydah", label: { en: "Buraydah transfers", ar: "خدمات النقل في بريدة" }, note: { en: "The city hub: local journeys, hotels and the date market.", ar: "مركز المدينة: التنقل المحلي والفنادق وسوق التمور." } },
      { routeKey: "unaizah", label: { en: "Unaizah transfers", ar: "خدمات النقل في عنيزة" }, note: { en: "The region's other main city, south-west of Buraydah.", ar: "المدينة الرئيسية الأخرى في المنطقة، جنوب غرب بريدة." } },
      { routeKey: "riyadhToBuraydah", label: { en: "Riyadh to Buraydah", ar: "من الرياض إلى بريدة" }, note: { en: "The road north, if you would rather drive than fly.", ar: "الطريق شمالًا، إن فضّلت القيادة على الطيران." } },
      { routeKey: "airportTransfers", label: { en: "All airport transfers", ar: "كل خدمات نقل المطارات" }, note: { en: "The service page: how arrivals and departures are arranged, and the other twelve airports with a page.", ar: "صفحة الخدمة: كيف تُرتَّب رحلات الوصول والمغادرة، والمطارات الاثنا عشر الأخرى التي لها صفحات." } },
    ],
  },

  {
    routeKey: "jazanAirport",
    cityRouteKey: "jazan",
    imageKey: "jazan-coast-sunset",
    iata: "GIZ",
    seo: {
      title: {
        en: "Jazan Airport Transfers (GIZ) | Jazan, Sabya & Abu Arish",
        ar: "النقل من مطار جازان (GIZ) | جازان وصبيا وأبو عريش",
      },
      description: {
        en: "Private transfers from King Abdullah bin Abdulaziz International Airport into Jazan city, about 3 km away. Flight-tracked pickups and a written quote.",
        ar: "نقل خاص من مطار الملك عبدالله بن عبدالعزيز الدولي إلى مدينة جازان، على نحو 3 كم. استقبال مرتبط برقم الرحلة وعرض سعر مكتوب.",
      },
    },
    crumbLabel: { en: "Jazan airport transfers", ar: "النقل من مطار جازان" },
    cityLabel: { en: "Jazan", ar: "جازان" },
    eyebrow: { en: "Jazan Region · Red Sea south", ar: "منطقة جازان · جنوب البحر الأحمر" },
    title: { en: "Jazan airport transfers", ar: "النقل من مطار جازان" },
    standfirst: {
      en: "The terminal sits about three kilometres from the city, on its edge — the shortest airport run on this list. For most arrivals the journey is short and the planning is about where you are met, not how far you go.",
      ar: "تقع الصالة على نحو ثلاثة كيلومترات من المدينة، على أطرافها — وهي أقصر رحلة مطار في هذه القائمة. ولمعظم الوافدين تكون الرحلة قصيرة، والتخطيط عن موضع لقائك لا عن بُعد المسافة.",
    },
    airportName: {
      en: "King Abdullah bin Abdulaziz International Airport",
      ar: "مطار الملك عبدالله بن عبدالعزيز الدولي",
    },
    facts: [
      { label: { en: "From the centre", ar: "من وسط المدينة" }, value: { en: "~3 km", ar: "~3 كم" } },
      { label: { en: "Also serves", ar: "ويخدم كذلك" }, value: { en: "Sabya · Abu Arish", ar: "صبيا · أبو عريش" } },
    ],
    context: {
      en: "Jazan is the Kingdom's south-western corner on the Red Sea, and the Farasan Islands lie offshore — a protected archipelago reached by government ferry from Jazan Port. Travellers heading for the ferry, for the mountains inland, or for Sabya and Abu Arish all pass through the same small terminal.",
      ar: "جازان ركن المملكة الجنوبي الغربي على البحر الأحمر، وجزر فرسان في البحر قبالتها — أرخبيل محمي يُبلغ بعبّارة حكومية من ميناء جازان. والمسافرون إلى العبّارة، أو إلى الجبال في الداخل، أو إلى صبيا وأبو عريش، يمرّون جميعًا من الصالة الصغيرة نفسها.",
    },
    arriving: {
      en: "Flight number and the address. If you are going on to Sabya or Abu Arish rather than Jazan city, name it — the journey is longer and it is quoted differently.",
      ar: "رقم الرحلة والعنوان. وإن كنت متجهًا إلى صبيا أو أبو عريش لا إلى مدينة جازان فسمِّها — فالرحلة أطول وتُسعَّر على نحو مختلف.",
    },
    departing: {
      en: "Check-in time and the pickup address. If you are coming back from the Farasan ferry, give the sailing you are on — the ferry sets the timing, and it is not ours to control.",
      ar: "موعد إنهاء الإجراءات وعنوان الاستقبال. وإن كنت عائدًا من عبّارة فرسان فاذكر الرحلة البحرية التي تركبها — فالعبّارة هي التي تحدّد التوقيت، وليست بيدنا.",
    },
    faqs: [
      {
        question: { en: "Can you take us to the Farasan ferry?", ar: "هل تنقلوننا إلى عبّارة فرسان؟" },
        answer: {
          en: "To Jazan Port, yes. The ferry itself is run by the government and its sailings, bookings and conditions are theirs rather than ours — so check those separately and give us the time you need to be there.",
          ar: "إلى ميناء جازان، نعم. أما العبّارة نفسها فتشغّلها الجهات الحكومية، ومواعيدها وحجوزاتها وشروطها شأنها لا شأننا — فتحقّق منها على حدة وأعطنا الوقت الذي يلزمك الوصول فيه.",
        },
      },
      {
        question: { en: "Do you cover Sabya and Abu Arish?", ar: "هل تغطّون صبيا وأبو عريش؟" },
        answer: {
          en: "Yes, from the airport or within the region. They are further than the city, so they are quoted as their own journeys — give the address and the flight number together.",
          ar: "نعم، من المطار أو داخل المنطقة. وهما أبعد من المدينة، فتُسعَّران رحلتين قائمتين — أعطِ العنوان ورقم الرحلة معًا.",
        },
      },
      {
        question: { en: "How far is the airport from Jazan city?", ar: "كم يبعد المطار عن مدينة جازان؟" },
        answer: {
          en: "About 3 km — it sits on the edge of the city. It is the shortest airport transfer on this site, which makes the meeting point the thing worth agreeing rather than the route.",
          ar: "نحو 3 كم — فهو على أطراف المدينة. وهو أقصر نقل مطار في هذا الموقع، ما يجعل نقطة اللقاء هي ما يستحق الاتفاق لا المسار.",
        },
      },
    ],
    related: [
      { routeKey: "jazan", label: { en: "Jazan, Sabya & Abu Arish", ar: "جازان وصبيا وأبو عريش" }, note: { en: "The regional hub, the coast and the Farasan Islands.", ar: "مركز المنطقة والساحل وجزر فرسان." } },
      { routeKey: "abha", label: { en: "Abha & Khamis Mushait", ar: "أبها وخميس مشيط" }, note: { en: "The highlands inland, and the next region north.", ar: "المرتفعات في الداخل، والمنطقة التالية شمالًا." } },
      { routeKey: "airportTransfers", label: { en: "Airport transfers", ar: "النقل من وإلى المطارات" }, note: { en: "How airport journeys are arranged across the Kingdom.", ar: "كيف تُرتَّب رحلات المطارات في أنحاء المملكة." } },
    ],
  },

  {
    routeKey: "najranAirport",
    cityRouteKey: "najran",
    imageKey: "najran-imarah-palace",
    secondImageKey: "najran-mud-tower",
    iata: "EAM",
    seo: {
      title: {
        en: "Najran Airport Transfers (EAM) | Private Car into the City",
        ar: "النقل من مطار نجران (EAM) | سيارة خاصة إلى المدينة",
      },
      description: {
        en: "Private transfers from Najran's airport to addresses across the city, on both banks of the valley. Flight-tracked pickups and a written quote.",
        ar: "نقل خاص من مطار نجران إلى العناوين في أنحاء المدينة، على ضفتَي الوادي. استقبال مرتبط برقم الرحلة وعرض سعر مكتوب.",
      },
    },
    crumbLabel: { en: "Najran airport transfers", ar: "النقل من مطار نجران" },
    cityLabel: { en: "Najran", ar: "نجران" },
    eyebrow: { en: "Najran Region · The southern valley", ar: "منطقة نجران · الوادي الجنوبي" },
    title: { en: "Najran airport transfers", ar: "النقل من مطار نجران" },
    standfirst: {
      en: "Najran spreads along both banks of its valley, so an address here needs the side as well as the street. Give us that with your flight number and the pickup is settled before you land.",
      ar: "تمتد نجران على ضفتَي واديها، فالعنوان هنا يحتاج الضفة كما يحتاج الشارع. أعطنا ذلك مع رقم رحلتك ويُحسم الاستقبال قبل هبوطك.",
    },
    airportName: { en: "Najran airport", ar: "مطار نجران" },
    facts: [
      { label: { en: "Serves", ar: "يخدم" }, value: { en: "Najran city", ar: "مدينة نجران" } },
      { label: { en: "Setting", ar: "الموقع" }, value: { en: "Edge of the Empty Quarter", ar: "على حافة الربع الخالي" } },
    ],
    context: {
      en: "Najran is the capital of its province and about seven in ten of the province's people live in the city, strung along one of the Kingdom's largest valleys on the edge of the Empty Quarter. Al-Aan Palace and the mud-brick tower houses are what most visitors come to see; the rest of the traffic is family and business travel.",
      ar: "نجران عاصمة منطقتها، ويقيم في المدينة نحو سبعة من كل عشرة من سكان المنطقة، ممتدين على أحد أكبر أودية المملكة عند حافة الربع الخالي. وقصر الإمارة والبيوت الطينية ذات الأبراج هي ما يقصده معظم الزوار؛ وبقية الحركة سفر عائلي وأعمال.",
    },
    arriving: {
      en: "Flight number and the address with the side of the valley named — north or south. The city is long rather than dense, so that one detail changes the journey more than you would expect.",
      ar: "رقم الرحلة والعنوان مع تسمية ضفة الوادي — شمالًا أو جنوبًا. فالمدينة ممتدة لا متراصّة، وتلك التفصيلة وحدها تغيّر الرحلة أكثر مما تتوقع.",
    },
    departing: {
      en: "Check-in time and the pickup address. Distances inside the city are longer than a map suggests because of how it is laid out, so the margin is set from the address rather than a rule of thumb.",
      ar: "موعد إنهاء الإجراءات وعنوان الاستقبال. والمسافات داخل المدينة أطول مما توحي الخريطة بسبب امتدادها، فيُحدَّد الهامش من العنوان لا بقاعدة عامة.",
    },
    faqs: [
      {
        question: { en: "Do you pick up from Najran's airport?", ar: "هل تستقبلون من مطار نجران؟" },
        answer: {
          en: "Yes, arrivals and departures both. Send the flight number and the address, and the meeting point is confirmed for your journey before the date.",
          ar: "نعم، وصولًا ومغادرة. أرسل رقم الرحلة والعنوان، وتُؤكَّد نقطة اللقاء لرحلتك قبل الموعد.",
        },
      },
      {
        question: { en: "Can you take us to Al-Aan Palace?", ar: "هل تنقلوننا إلى قصر الآن؟" },
        answer: {
          en: "Ask in the enquiry and say whether the car waits. Opening arrangements at the site are set by the site rather than by us, so check those for your date — we quote the driving.",
          ar: "اسأل في الطلب واذكر هل تنتظر السيارة. ومواعيد الموقع يحدّدها هو لا نحن، فتحقّق منها لتاريخك — ونحن نسعّر القيادة.",
        },
      },
      {
        question: { en: "Is there a transfer to Jazan or Abha?", ar: "هل يوجد نقل إلى جازان أو أبها؟" },
        answer: {
          en: "Those are intercity journeys rather than airport runs, and they are long ones across the south. Ask with both addresses and a date and you will get a straight answer on whether it is practical.",
          ar: "تلك رحلات بين المدن لا تنقّل مطار، وهي طويلة عبر الجنوب. اسأل بالعنوانين وبتاريخ وتحصل على جواب صريح في مدى عمليتها.",
        },
      },
    ],
    related: [
      { routeKey: "najran", label: { en: "Najran transfers", ar: "خدمات النقل في نجران" }, note: { en: "The city hub: both banks of the valley and journeys within it.", ar: "مركز المدينة: ضفتا الوادي والتنقل داخله." } },
      { routeKey: "jazan", label: { en: "Jazan transfers", ar: "خدمات النقل في جازان" }, note: { en: "The coast to the west, and the next region over.", ar: "الساحل غربًا، والمنطقة المجاورة." } },
      { routeKey: "airportTransfers", label: { en: "Airport transfers", ar: "النقل من وإلى المطارات" }, note: { en: "How airport journeys are arranged across the Kingdom.", ar: "كيف تُرتَّب رحلات المطارات في أنحاء المملكة." } },
    ],
  },
];
