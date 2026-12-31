import type { RoutePageContent } from "@/lib/content/riyadh/types";

/**
 * Taif → Makkah — the other half of the escarpment pair.
 *
 * **Sources and standing rules live in the sibling file**,
 * `lib/content/makkah-region/taif-road.ts`. Read its header before changing
 * anything here: it records where every figure came from, why the two
 * directions are separate pages, and the two things neither page may say — no
 * miqat location or ruling, and no holy site offered as a bookable stop.
 *
 * ## Why this direction is organised around a clock
 *
 * Going up, the decision is which road. Coming down, that question is settled
 * before anyone gets in the car and two others replace it.
 *
 * The first is **what time**. Almost nobody drives down from Taif to arrive
 * at a neutral hour: they are going for Umrah, or back to a hotel to pray at
 * the Haram, and what they actually need is the pickup time that puts them in
 * the city for a particular prayer. That is arithmetic this site can do
 * honestly — five computed times for Makkah's own coordinates, each less the
 * upper bound of the published driving range — so it is the signature
 * element and it sits high on the page. `/makkah-to-taif/` carries no such
 * band, and this page carries no `routeChoice`.
 *
 * The second is **who may travel**. Entry to Makkah is restricted to Muslims.
 * On the way up that is a footnote; on the way down it decides whether the
 * journey can be made at all, so it is a stat, a named section and an FAQ
 * rather than a line in a grid. Madinah's rule is a different rule and the
 * page says so, because the single most likely way for a reader to be misled
 * here is to generalise one city's restriction to the other.
 *
 * The price, the distance and the driving time are the same as the opposite
 * direction and are meant to be: the rate card marks row 11 `⇄`, so one fare
 * record serves both pages.
 */
export const taifToMakkah: RoutePageContent = {
  routeKey: "taifToMakkah",
  imageKey: "taif-al-hada-descent",

  seo: {
    // 52 characters.
    title: {
      en: "Taif to Makkah Private Transfer | From 500 SAR, 88 km",
      ar: "نقل خاص من الطائف إلى مكة | من 500 ريال، 88 كم",
    },
    description: {
      // 145 characters, price first, against the site's 155 ceiling.
      en: "From 500 SAR per vehicle, one way: Taif to Makkah by private car, 88 km in about 1¼ hours. What time to leave to arrive for the prayer you want.",
      ar: "من 500 ريال للمركبة ذهابًا: سيارة خاصة من الطائف إلى مكة، 88 كم في نحو ساعة وربع. ومتى تنطلق لتصل في وقت الصلاة التي تريدها.",
    },
  },

  crumbLabel: { en: "Taif to Makkah", ar: "الطائف إلى مكة" },

  hero: {
    eyebrow: { en: "Intercity · Makkah Region", ar: "بين المدن · منطقة مكة المكرمة" },
    h1: {
      en: "Taif to Makkah private transfer",
      ar: "نقل خاص من الطائف إلى مكة المكرمة",
    },
    lead: {
      en: "Down about 1,500 metres in a little over an hour, from the cool of the escarpment into the valley. Two things matter on this journey and neither of them is the distance: what time you want to arrive, and whether everyone travelling may enter the city.",
      ar: "هبوط نحو 1,500 متر في ما يزيد قليلًا على الساعة، من برد الحافة الجبلية إلى الوادي. وأمران يهمان في هذه الرحلة وليس أحدهما المسافة: متى تريد الوصول، ومن في المجموعة يجوز له دخول المدينة.",
    },
  },

  stats: [
    {
      label: { en: "Distance", ar: "المسافة" },
      value: { en: "88 km", ar: "88 كم" },
      note: {
        en: "The same road in reverse, and the same price — the rate card prices this route identically in both directions.",
        ar: "الطريق نفسه معكوسًا والسعر نفسه، فقائمة الأسعار تسعّر هذا المسار بالقيمة ذاتها في الاتجاهين.",
      },
    },
    {
      label: { en: "Typical driving time", ar: "زمن القيادة المعتاد" },
      value: { en: "1¼–1½ hours", ar: "ساعة وربع إلى ساعة ونصف" },
      note: {
        en: "Driving only, via Al Hada. The variable at this end is not the road but the last two kilometres: the streets around the Haram fill before a prayer and empty slowly after one.",
        ar: "للقيادة وحدها عبر طريق الهدا. والمتغير في هذا الطرف ليس الطريق بل الكيلومتران الأخيران: فشوارع محيط الحرم تمتلئ قبل الصلاة وتفرغ بعدها ببطء.",
      },
    },
    {
      label: { en: "Descent", ar: "الهبوط" },
      value: { en: "~1,500 m", ar: "~1,500 متر" },
      note: {
        en: "From about 1,800 m at Taif to about 277 m at Makkah, over the Al Hada ridge at roughly 2,177 m on the way. The temperature climbs about ten degrees as you go down.",
        ar: "من نحو 1,800 متر في الطائف إلى نحو 277 مترًا في مكة، فوق حافة الهدا على نحو 2,177 مترًا في الطريق. وترتفع الحرارة نحو عشر درجات وأنت نازل.",
      },
    },
    {
      label: { en: "Entry to Makkah", ar: "دخول مكة المكرمة" },
      value: { en: "Muslims only", ar: "للمسلمين فقط" },
      note: {
        en: "A legal restriction on the city, set by the authorities, not a policy of ours. If anyone in your party is not Muslim the destination has to change — say so in the enquiry and we will plan something that works.",
        ar: "قيد نظامي على المدينة تضعه الجهات المختصة لا سياسة منا. فإن كان في مجموعتك من ليس مسلمًا وجب تغيير الوجهة — اذكر ذلك في الاستفسار ونخطط ما يصلح.",
      },
    },
  ],

  statsChecked: {
    en: "Distance and driving time are the owner's December 2026 rate card; the road and elevation figures were last checked against published sources in December 2026.",
    ar: "المسافة وزمن القيادة من قائمة أسعار المالك لديسمبر 2026، وروجعت أرقام الطريق والارتفاعات على المصادر المنشورة في ديسمبر 2026.",
  },

  overview: {
    heading: { en: "The journey down", ar: "رحلة النزول" },
    paragraphs: [
      {
        en: "Going up, this road is a question about vehicles and weather. Coming down, it is a question about time. Almost everyone we take from Taif to Makkah is going for a reason that has an hour attached to it — a prayer at the Haram, an Umrah they want to begin before the heat, a flight out of Jeddah the following morning — and the journey is planned backwards from that hour rather than forwards from the pickup.",
        ar: "في الصعود يكون هذا الطريق سؤالًا عن المركبات والطقس. وفي النزول يكون سؤالًا عن الوقت. فمن ننقلهم من الطائف إلى مكة يكادون جميعًا يقصدون أمرًا له ساعة معلومة — صلاة في الحرم، أو عمرة يريدون بدأها قبل اشتداد الحر، أو رحلة طيران من جدة صباح الغد — وتُخطَّط الرحلة رجوعًا من تلك الساعة لا تقدمًا من موعد الاستقبال.",
      },
      {
        en: "The road itself is the Al Hada descent: off the ridge at roughly 2,177 metres, down the Aqabat al-Kurr in a long series of turns and viaducts, and out onto the plain. It is the same tarmac in both directions and the same two alternatives — a large bus is no more welcome on Al Hada coming down than going up, and fog closes it to everyone either way.",
        ar: "والطريق نفسه هو منحدر الهدا: من الحافة على نحو 2,177 مترًا، نزولًا على عقبة الكر في سلسلة طويلة من المنعطفات والجسور، ثم إلى السهل. وهو الإسفلت ذاته في الاتجاهين والبديلان ذاتهما — فالحافلة الكبيرة ليست أحظى بالهدا نازلة منها صاعدة، والضباب يغلقه أمام الجميع في الحالين.",
      },
      {
        en: "Then the thing that makes this direction different from every other route page on the site: the destination is a city not everyone is permitted to enter. That is dealt with plainly below, because the one way to handle it badly is to leave it until the car is moving.",
        ar: "ثم يأتي ما يميّز هذا الاتجاه عن كل صفحة مسار أخرى في الموقع: أن الوجهة مدينة لا يُؤذن للجميع بدخولها. وذلك مبسوط أدناه بوضوح، فإن أسوأ طريقة لمعالجته تأجيله إلى أن تتحرك السيارة.",
      },
    ],
  },

  prayerArrival: {
    heading: { en: "What time to leave Taif", ar: "متى تنطلق من الطائف" },
    lead: {
      en: "The five prayer times at Makkah and the latest hour to set off from Taif and still be in the city for each. Worked out on your own device, so it is right at the moment you are reading it — and once a departure has passed, that row shows tomorrow's rather than a time you can no longer use.",
      ar: "أوقات الصلوات الخمس في مكة المكرمة، وآخر ساعة تنطلق فيها من الطائف فتبلغ المدينة لكل منها. محسوبة على جهازك أنت، فهي صحيحة ساعةَ قراءتك لها — وإذا فات موعد انطلاقٍ أظهر صفُّه موعد الغد بدل وقتٍ لم يعد ينفعك.",
    },
    columns: {
      prayer: { en: "Prayer", ar: "الصلاة" },
      at: { en: "At Makkah", ar: "في مكة" },
      leaveBy: { en: "Leave Taif by", ar: "انطلق من الطائف قبل" },
    },
    prayers: {
      fajr: { en: "Fajr", ar: "الفجر" },
      dhuhr: { en: "Dhuhr", ar: "الظهر" },
      asr: { en: "Asr", ar: "العصر" },
      maghrib: { en: "Maghrib", ar: "المغرب" },
      isha: { en: "Isha", ar: "العشاء" },
    },
    loading: { en: "Calculating today's times…", ar: "جارٍ حساب أوقات اليوم…" },
    nextDayLabel: { en: "Tomorrow", ar: "غدًا" },
    method: {
      en: "Prayer times calculated for Makkah's coordinates using the Umm al-Qura convention and shown in Saudi local time. Each departure is that time less an hour and a half, the upper bound of the published driving range. A row marked tomorrow is one whose departure today has already gone.",
      ar: "أوقات الصلاة محسوبة لإحداثيات مكة المكرمة بطريقة أم القرى ومعروضة بالتوقيت المحلي للسعودية. وكل موعد انطلاق هو ذلك الوقت ناقص ساعة ونصف، وهي الحد الأعلى لنطاق زمن القيادة المنشور. والصف الموسوم بـ«غدًا» هو ما فات موعد انطلاقه اليوم.",
    },
    footnote: {
      en: "Arithmetic, not a promise. The departure times above cover the drive and nothing else: not the traffic on the day, not the last two kilometres into the Haram area, not parking, and not the walk from wherever the car can stop. Leave yourself a margin on top, and treat the prayer times as indicative — the mosque in front of you is the authority, not this page.",
      ar: "حسابٌ لا وعد. فمواعيد الانطلاق أعلاه تغطي القيادة وحدها: لا زحام اليوم، ولا الكيلومترين الأخيرين إلى محيط الحرم، ولا المواقف، ولا المشي من حيث تقف السيارة. فاترك لنفسك هامشًا فوق ذلك، وعُدّ أوقات الصلاة استرشادية — فالمسجد الذي أمامك هو المرجع لا هذه الصفحة.",
    },
    driveHours: 1.5,
  },

  /*
    The same three published heights as the sibling page, read the other way
    round, because downhill they are a different fact. Uphill the number that
    matters is 2,177 — can the vehicle do it. Downhill the number that matters
    is 1,900, the drop, which is what a brake fade warning is actually about.
    The sources are listed on the sibling page; nothing new is claimed here.
  */
  elevation: {
    heading: {
      en: "Up to the pass, then nineteen hundred metres down",
      ar: "صعود إلى الممر، ثم هبوط تسعمئة وألف متر",
    },
    lead: {
      en: "Drawn from the published elevations. The first stretch out of Taif goes up, not down — the pass is above the city — and the nineteen hundred metres of descent all come after it. Net, Makkah is about 1,500 m below Taif.",
      ar: "مرسوم من الارتفاعات المنشورة. فالمرحلة الأولى بعد الخروج من الطائف صعود لا نزول — إذ الممر أعلى من المدينة — وتسعمئة وألف متر من الهبوط تأتي كلها بعده. وصافي الفرق أن مكة أخفض من الطائف بنحو 1,500 متر.",
    },
    points: [
      {
        name: { en: "Taif", ar: "الطائف" },
        metres: 1800,
        note: {
          en: "You start high and you still climb for the first stretch. Many visitors assume the descent begins at the city limit; it does not.",
          ar: "تبدأ من ارتفاع، ومع ذلك تواصل الصعود في المرحلة الأولى. ويظن كثير من الزوار أن الهبوط يبدأ من حدود المدينة، وليس كذلك.",
        },
      },
      {
        name: { en: "Al Hada pass", ar: "ممر الهدا" },
        metres: 2177,
        note: {
          en: "The top. From here the road gives back nineteen hundred metres, and the hard part of the drive begins rather than ends.",
          ar: "القمة. ومن هنا يردّ الطريق تسعمئة وألفًا من الأمتار، ويبدأ الجزء الصعب من الرحلة لا ينتهي.",
        },
      },
      {
        name: { en: "Makkah", ar: "مكة المكرمة" },
        metres: 277,
        note: {
          en: "The valley floor, and about ten degrees warmer than where you got in.",
          ar: "قاع الوادي، وأدفأ بنحو عشر درجات من المكان الذي ركبت فيه.",
        },
      },
    ],
    footnote: {
      en: "Heights are published figures: Taif about 1,800 m, the Al Hada peak about 2,177 m, Makkah about 277 m. The horizontal axis is the order of the journey, not its distances — no published per-section distances exist for this road, and spacing them by eye would make the chart look more precise than it is.",
      ar: "الارتفاعات أرقام منشورة: الطائف نحو 1,800 متر، وقمة الهدا نحو 2,177 مترًا، ومكة نحو 277 مترًا. والمحور الأفقي ترتيب الرحلة لا مسافاتها — إذ لا توجد مسافات منشورة لأقسام هذا الطريق، وتوزيعها بالتقدير يجعل الرسم أدق مظهرًا مما هو حقيقة.",
    },
  },

  /*
    Downhill, the photograph that belongs here is the one taken from above —
    the plain the descent is heading for, seen before you are in it. The ISS
    night frame shows Jeddah, Makkah and Taif in one image, which is the
    whole geography of this page in a single picture.
  */
  interlude: {
    imageKey: "makkah-region-night",
    quote: {
      en: "From up here the plain is a smudge of light. An hour and a half later you are in it.",
      ar: "من هنا في الأعلى يبدو السهل لطخة من الضوء. وبعد ساعة ونصف تكون بداخله.",
    },
    support: {
      en: "Jeddah, Makkah and Taif at night from the International Space Station. Taif is the light on the escarpment, Makkah the one in the middle, and the coast is away to the west.",
      ar: "جدة ومكة المكرمة والطائف ليلًا من محطة الفضاء الدولية. الطائف هي الضوء على الحافة الجبلية، ومكة في الوسط، والساحل بعيدًا إلى الغرب.",
    },
  },

  climate: {
    heading: { en: "Dress for where you are going", ar: "البس لما أنت ذاهب إليه" },
    lead: {
      en: "The usual mistake on this journey is getting into the car dressed for Taif. You leave a hill station and arrive, an hour and a quarter later, roughly ten degrees warmer and about 1,500 metres lower, in a valley city that holds its heat.",
      ar: "والخطأ المعتاد في هذه الرحلة أن تركب السيارة بلباس الطائف. فأنت تغادر مصيفًا جبليًا وتصل بعد ساعة وربع إلى حرارة أعلى بنحو عشر درجات وارتفاع أدنى بنحو 1,500 متر، في مدينة وادٍ تحتفظ بحرها.",
    },
    ends: [
      {
        name: { en: "Taif, where you set off", ar: "الطائف، حيث تنطلق" },
        elevation: { en: "~1,800 m", ar: "~1,800 متر" },
        readings: [
          {
            season: { en: "January, by day", ar: "يناير نهارًا" },
            value: { en: "about 22°C", ar: "نحو 22 درجة" },
          },
          {
            season: { en: "High summer, by day", ar: "ذروة الصيف نهارًا" },
            value: { en: "low to mid 30s °C", ar: "أوائل الثلاثينات إلى أواسطها" },
          },
        ],
      },
      {
        name: { en: "Makkah, where you arrive", ar: "مكة المكرمة، حيث تصل" },
        elevation: { en: "~277 m", ar: "~277 مترًا" },
        readings: [
          {
            season: { en: "January, by day", ar: "يناير نهارًا" },
            value: { en: "about 31°C", ar: "نحو 31 درجة" },
          },
          {
            season: { en: "High summer, by day", ar: "ذروة الصيف نهارًا" },
            value: { en: "low 40s °C", ar: "أوائل الأربعينات" },
          },
        ],
      },
    ],
    gap: {
      value: { en: "+10°C", ar: "+10 درجات" },
      label: {
        en: "Roughly what the descent adds, in any month",
        ar: "ما يضيفه النزول تقريبًا في أي شهر",
      },
    },
    advice: [
      {
        title: {
          en: "Arrive early or late, not at midday",
          ar: "اقصد الوصول مبكرًا أو متأخرًا لا ظهرًا",
        },
        detail: {
          en: "An arrival timed for Fajr or for after Maghrib puts you in Makkah at the two coolest points of its day. Between April and October the difference between a midday arrival and an evening one is the difference between a difficult first hour and an easy one.",
          ar: "الوصول الموقوت على الفجر أو على ما بعد المغرب يضعك في مكة عند أبرد نقطتين في نهارها. وما بين أبريل وأكتوبر يكون الفرق بين وصول ظهرًا ووصول مساءً هو الفرق بين ساعة أولى شاقة وأخرى هيّنة.",
        },
      },
      {
        title: {
          en: "Water in the car, not at the other end",
          ar: "الماء في السيارة لا عند الوصول",
        },
        detail: {
          en: "An hour and a quarter is short enough that people do not think to bring any, and the descent is exactly when the air stops being cool. Pick some up before you leave Taif rather than planning to find it in the first few minutes after you arrive.",
          ar: "ساعة وربع مدة قصيرة بحيث لا يخطر لأحد أن يحمل ماء، والنزول هو بالضبط حين يكف الهواء عن البرودة. فتزوّد به قبل مغادرة الطائف بدل أن تنوي البحث عنه في الدقائق الأولى بعد الوصول.",
        },
      },
      {
        title: {
          en: "Heading for Umrah on arrival",
          ar: "إن كنت قاصدًا العمرة عند الوصول",
        },
        detail: {
          en: "If the plan is to go more or less straight from the car to the Haram, the temperature you will be standing in is Makkah's, not the one you woke up to. It is a short journey and an abrupt change, and allowing a quiet half hour at the hotel first is time well spent.",
          ar: "إن كانت الخطة أن تمضي من السيارة إلى الحرم مباشرة تقريبًا، فالحرارة التي ستقف فيها حرارة مكة لا الحرارة التي استيقظت عليها. فهي رحلة قصيرة وتبدّل مفاجئ، وإفساح نصف ساعة هادئة في الفندق أولًا وقتٌ في موضعه.",
        },
      },
    ],
    footnote: {
      en: "Long-term averages, not a forecast — check the forecast near your travel date. Published datasets for both cities differ by several degrees, so these are rounded daytime figures that every source agrees on. Rainfall is left out entirely: the datasets conflict too badly to publish a number.",
      ar: "معدلات طويلة الأمد لا نشرة جوية، فراجع التوقعات قرب موعد سفرك. وتختلف البيانات المنشورة للمدينتين بعدة درجات، فهذه أرقام نهارية مقرَّبة تتفق عليها المصادر. وقد تُركت كميات المطر كلها: فالبيانات متعارضة أكثر من أن يُنشر منها رقم.",
    },
  },

  stages: {
    heading: { en: "How the descent goes", ar: "كيف يمضي النزول" },
    lead: {
      en: "Via Al Hada, in order, from a Taif address to a Makkah hotel door.",
      ar: "عبر طريق الهدا، بالترتيب، من عنوان في الطائف إلى باب فندق في مكة.",
    },
    items: [
      {
        name: { en: "Out of Taif", ar: "الخروج من الطائف" },
        detail: {
          en: "If you are staying in Al Shafa rather than the city, the journey starts with a descent of its own on mountain roads before it reaches the Makkah road at all. Build that in: it is the part people forget when they work backwards from a prayer time.",
          ar: "إن كنت مقيمًا في الشفا لا في المدينة فالرحلة تبدأ بنزول خاص بها على طرق جبلية قبل أن تبلغ طريق مكة أصلًا. فاحسب حسابه: فهو الجزء الذي يُنسى حين يحسب الناس رجوعًا من وقت صلاة.",
        },
      },
      {
        name: { en: "Up to the ridge at Al Hada", ar: "صعودًا إلى حافة الهدا" },
        detail: {
          en: "Counter-intuitively, the first thing a journey down to Makkah does is climb: Taif sits at about 1,800 metres and the Al Hada pass is higher still, at roughly 2,177. This is also where any cloud will be.",
          ar: "وعلى خلاف المتوقع، فأول ما تفعله رحلة النزول إلى مكة هو الصعود: إذ تقع الطائف على نحو 1,800 متر ومَمَرّ الهدا أعلى منها على نحو 2,177 مترًا. وهنا أيضًا يكون السحاب إن كان.",
        },
      },
      {
        name: { en: "The Aqabat al-Kurr", ar: "عقبة الكر" },
        detail: {
          en: "The long descent proper — turn after turn, with the viaducts carrying the road out across the rock face and the plain opening up below. It is the part of the drive people photograph, and the part where a steady pace matters more than a quick one.",
          ar: "النزول الطويل حقًّا — منعطف بعد منعطف، والجسور تحمل الطريق فوق وجه الصخر والسهل ينفتح في الأسفل. وهو الجزء الذي يصوّره الناس، والجزء الذي تكون فيه الرتابة في السير أهم من السرعة.",
        },
      },
      {
        name: { en: "Onto the plain", ar: "إلى السهل" },
        detail: {
          en: "Flat, open and noticeably hotter. From the bottom of the escarpment it is a straightforward run west, and the clock becomes predictable again after the mountain section.",
          ar: "مستوٍ مفتوح وأشد حرًّا بوضوح. ومن أسفل الحافة يكون المسير غربًا سهلًا، وتعود الساعة إلى الانتظام بعد قطعة الجبل.",
        },
      },
      {
        name: { en: "Into the valley", ar: "إلى الوادي" },
        detail: {
          en: "Makkah sits in a narrow valley at about 277 metres and the approach drops into it. The last two kilometres to a hotel near the Haram are the least predictable part of the entire journey, and they are the reason the departure times on this page carry a margin.",
          ar: "تقع مكة في وادٍ ضيق على نحو 277 مترًا، والاقتراب منها هبوط إليه. والكيلومتران الأخيران إلى فندق قريب من الحرم أقل أجزاء الرحلة كلها قابلية للتنبؤ، وهما سبب الهامش في مواعيد الانطلاق المذكورة في هذه الصفحة.",
        },
      },
    ],
  },

  pickup: {
    heading: { en: "Pickup in Taif", ar: "الاستقبال في الطائف" },
    paragraphs: [
      {
        en: "Give the address, not the district. Summer villas, farms and rest houses in Al Hada and Al Shafa are frequently unsigned and often unlit, and a driver working from a district name at five in the morning is a driver making phone calls instead of driving.",
        ar: "أعطِ العنوان لا اسم الحي. فالفلل الصيفية والمزارع والاستراحات في الهدا والشفا كثيرًا ما تكون بلا لوحات وبلا إنارة، والسائق الذي يعمل باسم حي في الخامسة فجرًا سائق يُجري اتصالات بدل أن يقود.",
      },
      {
        en: "A Fajr departure is normal on this route and worth saying out loud when you book, because it is the one hour where everything else — the gates, the lighting, the people who would otherwise direct you — is at its least helpful.",
        ar: "والانطلاق فجرًا معتاد على هذا المسار، ويحسن التصريح به عند الحجز، فهو الساعة التي يكون فيها كل ما عداه — البوابات والإنارة ومن يرشدك عادةً — في أقل حالاته عونًا.",
      },
      {
        en: "Coming from Taif International Airport instead, send the flight number. The airport is about 27 km out on the north-east side, so a transfer from there crosses the city before it starts down at all.",
        ar: "وإن كنت قادمًا من مطار الطائف الدولي فأرسل رقم الرحلة. فالمطار على نحو 27 كم في الجهة الشمالية الشرقية، فالرحلة منه تعبر المدينة قبل أن تبدأ النزول أصلًا.",
      },
    ],
  },

  dropoff: {
    heading: { en: "Arriving in Makkah", ar: "الوصول إلى مكة المكرمة" },
    paragraphs: [
      {
        en: "Name the hotel and, for the towers close to the Haram, the entrance. Several have one approach for coaches and another for cars, and arriving at the wrong one with luggage before Fajr is a long walk at the worst moment to be taking one.",
        ar: "سمِّ الفندق، وفي أبراج محيط الحرم سمِّ المدخل. فلعدد منها مدخل للحافلات وآخر للسيارات، والوصول إلى الخطأ منهما بالحقائب قبل الفجر مشيٌ طويل في أسوأ وقت للمشي.",
      },
      {
        en: "Traffic around the Haram follows the prayer timetable rather than the working day. It fills before a prayer and clears slowly afterwards, which is why an arrival aimed at the exact minute of a prayer is the one arrangement almost guaranteed to miss it.",
        ar: "وحركة السير حول الحرم تتبع جدول الصلاة لا جدول الدوام. فتمتلئ قبل الصلاة وتنحسر بعدها ببطء، ولهذا كان الوصول المصوَّب على دقيقة الصلاة بعينها هو الترتيب الذي يكاد يضمن فواتها.",
      },
      {
        en: "Going on to Jeddah or its airport the same day rather than stopping in Makkah? Say so in the enquiry — it is one continuous journey priced as one, not two bookings, and we will plan the stop in Makkah around it.",
        ar: "وإن كنت متجهًا إلى جدة أو مطارها في اليوم نفسه لا متوقفًا في مكة فاذكر ذلك في الاستفسار — فهي رحلة واحدة متصلة تُسعّر واحدة لا حجزين، ونخطط التوقف في مكة على أساسها.",
      },
    ],
  },

  practical: {
    heading: { en: "Worth knowing before the day", ar: "ما يحسن معرفته قبل الموعد" },
    items: [
      {
        heading: { en: "Who may travel into Makkah", ar: "من يجوز له دخول مكة" },
        paragraphs: [
          {
            en: "Entry to Makkah is restricted to Muslims. It is a restriction on the city, set by the authorities, and it applies to everyone in the vehicle rather than to whoever booked it. If any member of your party is not Muslim, the journey cannot end in Makkah — tell us in the enquiry and we will plan a different destination or a different split, rather than anyone finding out at the edge of the city.",
            ar: "دخول مكة المكرمة مقصور على المسلمين. وهو قيد على المدينة تضعه الجهات المختصة، ويسري على كل من في المركبة لا على من حجزها. فإن كان في مجموعتك من ليس مسلمًا فلا يمكن أن تنتهي الرحلة في مكة — أخبرنا في الاستفسار لنخطط وجهة أخرى أو تقسيمًا آخر، بدل أن يُعرف الأمر عند أطراف المدينة.",
          },
          {
            en: "Madinah's rule is a different rule and must not be assumed from this one. And nothing here is an opinion of ours: we arrange the transport, and entry is the authorities' decision.",
            ar: "وحكم المدينة المنورة حكم آخر لا يُقاس على هذا. وليس في ما هنا رأي لنا: فنحن نرتب النقل، والدخول قرار الجهات المختصة.",
          },
        ],
      },
      {
        heading: { en: "A stop at the miqat", ar: "التوقف عند الميقات" },
        paragraphs: [
          {
            en: "A stop on the way, at the miqat or anywhere else, goes in the quotation. Ask for it when you enquire and the timing is built around it — which on this route matters, because a stop added to a journey planned backwards from a prayer time moves the departure, not the arrival. What the miqat is and what it obliges are not for this page to state.",
            ar: "التوقف في الطريق، عند الميقات أو في غيره، يدخل في عرض السعر. فاطلبه عند الاستفسار ليُبنى التوقيت عليه — وهو على هذا المسار مهم، إذ إن توقفًا يُضاف إلى رحلة مخططة رجوعًا من وقت صلاة يحرّك موعد الانطلاق لا موعد الوصول. وأما ما الميقات وما يترتب عليه فليس من شأن هذه الصفحة بيانه.",
          },
        ],
      },
      {
        heading: { en: "The road can still close", ar: "الطريق قد يُغلق أيضًا" },
        paragraphs: [
          {
            en: "Al Hada closes in fog and heavy rain in this direction exactly as it does in the other, and a large bus is prohibited on it either way. If it is shut on your morning the journey goes via Al Sail and takes longer — which, on a journey timed against a prayer, is the one kind of delay worth knowing about in advance. We tell you as soon as we know.",
            ar: "يُغلق طريق الهدا في الضباب والأمطار الغزيرة في هذا الاتجاه كما في الآخر، والحافلة الكبيرة ممنوعة منه في الحالين. فإن أُغلق صباح رحلتك مضت عبر السيل وطالت — وذلك، في رحلة موقوتة على صلاة، نوع التأخير الجدير بأن يُعلم مسبقًا. ونحن نخبرك فور علمنا.",
          },
        ],
      },
      {
        heading: { en: "Luggage coming down", ar: "الحقائب في النزول" },
        paragraphs: [
          {
            en: "Parties leaving a summer stay almost always come down with more than they went up with. Count it honestly in the enquiry — the vehicle category is decided by passengers and bags together, and the category decides whether Al Hada is available at all.",
            ar: "والمجموعات المغادرة من مصيف تنزل غالبًا بأكثر مما صعدت به. فأحصِ ذلك بصدق في الاستفسار — ففئة المركبة تتحدد بالركاب والحقائب معًا، والفئة هي التي تحدد أيتاح طريق الهدا أصلًا أم لا.",
          },
        ],
      },
    ],
  },

  booking: {
    heading: { en: "What to send us", ar: "ما ترسله إلينا" },
    paragraphs: [
      {
        en: "The Taif, Al Hada or Al Shafa address, the Makkah hotel and its entrance, the date, and either the pickup time or the prayer you want to arrive for — the second is often easier to give, and we will work the first out from it. Passengers and suitcases, and whether everyone travelling is Muslim.",
        ar: "العنوان في الطائف أو الهدا أو الشفا، والفندق في مكة ومدخله، والتاريخ، وإما وقت الاستقبال وإما الصلاة التي تريد الوصول لها — والثانية أيسر في الذكر غالبًا ونستخرج منها الأولى. وعدد الركاب والحقائب، وهل جميع المسافرين مسلمون.",
      },
      {
        en: "We reply in writing with a price, the vehicle category and the road the time is based on. Nothing is reserved until you accept it.",
        ar: "ونرد كتابةً بسعر وفئة المركبة والطريق الذي بُني عليه الزمن. ولا يُحجز شيء حتى تقبل العرض.",
      },
    ],
  },

  faqHeading: {
    en: "Taif to Makkah: what travellers ask",
    ar: "من الطائف إلى مكة: ما يسأل عنه المسافرون",
  },

  faqs: [
    {
      question: {
        en: "What time should I leave Taif to pray Fajr in Makkah?",
        ar: "متى أنطلق من الطائف لأدرك الفجر في مكة؟",
      },
      answer: {
        en: "An hour and a half before Fajr at Makkah covers the drive, and the band on this page works today's time out on your own device. Leave a margin on top of it for the last couple of kilometres into the Haram area and for the walk from wherever the car can stop — those are not in the arithmetic. If you are staying in Al Shafa rather than Taif itself, add the descent from the highlands as well.",
        ar: "ساعة ونصف قبل الفجر في مكة تغطي القيادة، والقائمة في هذه الصفحة تحسب وقت اليوم على جهازك أنت. واترك هامشًا فوق ذلك للكيلومترين الأخيرين إلى محيط الحرم وللمشي من حيث تقف السيارة — فليسا في الحساب. وإن كنت مقيمًا في الشفا لا في الطائف نفسها فأضف النزول من المرتفعات أيضًا.",
      },
    },
    {
      question: {
        en: "Can a non-Muslim travel with us from Taif to Makkah?",
        ar: "هل يمكن لغير المسلم السفر معنا من الطائف إلى مكة؟",
      },
      answer: {
        en: "No — entry to Makkah is restricted to Muslims, and the restriction applies to everyone in the vehicle. Tell us in the enquiry if anyone in the party is not Muslim and we will plan a route and a destination that work, such as continuing to Jeddah on a road that avoids the city. This is the authorities' rule, not ours, and Madinah's rule is a separate matter that should not be assumed from it.",
        ar: "لا — فدخول مكة المكرمة مقصور على المسلمين، والقيد يسري على كل من في المركبة. فأخبرنا في الاستفسار إن كان في المجموعة من ليس مسلمًا لنخطط طريقًا ووجهة يصلحان، كالمضي إلى جدة على طريق لا يمر بالمدينة. وهذا حكم الجهات المختصة لا حكمنا، وحكم المدينة المنورة أمر منفصل لا يُقاس عليه.",
      },
    },
    {
      question: {
        en: "How much is a private transfer from Taif to Makkah?",
        ar: "كم تكلفة النقل الخاص من الطائف إلى مكة؟",
      },
      answer: {
        en: "From 500 SAR per vehicle one way for a sedan and from 600 SAR for a mid-size SUV — the same starting prices as the journey in the opposite direction, because the rate card prices this route identically both ways. The price is for the whole vehicle, not per seat. A full-size SUV is quoted per journey.",
        ar: "من 500 ريال للمركبة ذهابًا للسيارة السيدان، ومن 600 ريال للدفع الرباعي المتوسط — وهي الأسعار الابتدائية ذاتها للرحلة في الاتجاه المعاكس، لأن قائمة الأسعار تسعّر هذا المسار بالقيمة نفسها في الاتجاهين. والسعر للمركبة كاملة لا لكل مقعد. وأما الدفع الرباعي الكبير فيُسعّر لكل رحلة.",
      },
    },
    {
      question: {
        en: "Can we stop at the miqat on the way down?",
        ar: "هل يمكننا التوقف عند الميقات في النزول؟",
      },
      answer: {
        en: "Yes. Put it in the enquiry and the stop is priced and timed into the journey rather than argued about on the road. On this route it moves the departure time rather than the arrival time, which is the whole reason to mention it at the booking stage. Where the miqat is and what it obliges are not things we state — we arrange the stop, not the ruling.",
        ar: "نعم. اذكره في الاستفسار ليُسعَّر التوقف ويُحسب في زمن الرحلة بدل أن يُناقَش في الطريق. وهو على هذا المسار يحرّك موعد الانطلاق لا موعد الوصول، وذلك كل السبب في ذكره عند الحجز. وأما موضع الميقات وما يترتب عليه فلسنا نبيّنه — فنحن نرتب التوقف لا الحكم.",
      },
    },
    {
      question: {
        en: "Is Taif to Makkah quicker than Makkah to Taif?",
        ar: "هل النزول من الطائف إلى مكة أسرع من الصعود؟",
      },
      answer: {
        en: "Not meaningfully. Both directions are quoted at an hour and a quarter to an hour and a half for the driving, on the same 88 km. What changes is where the uncertainty sits: going up it is the climb and the weather on it; coming down it is the last two kilometres into the Haram area, which can take longer than the mountain did.",
        ar: "لا فرق يُعتد به. فالاتجاهان مُسعَّران بساعة وربع إلى ساعة ونصف للقيادة على 88 كم نفسها. وإنما يتغير موضع عدم اليقين: ففي الصعود هو العقبة وطقسها، وفي النزول هو الكيلومتران الأخيران إلى محيط الحرم، وقد يستغرقان أكثر مما استغرقه الجبل.",
      },
    },
    {
      question: {
        en: "We are going on to Jeddah airport the same day. One booking or two?",
        ar: "سنكمل إلى مطار جدة في اليوم نفسه. حجز واحد أم حجزان؟",
      },
      answer: {
        en: "One, if the car stays with you. Say in the enquiry that Makkah is a stop rather than the destination, give the flight number for the Jeddah leg, and it is planned and priced as a single continuous journey. Two separate bookings for the same day is the arrangement that leaves you waiting between them.",
        ar: "واحد، إن بقيت السيارة معكم. فاذكر في الاستفسار أن مكة محطة لا وجهة، وأعطِ رقم الرحلة لمرحلة جدة، فتُخطَّط وتُسعَّر رحلةً واحدة متصلة. وأما حجزان منفصلان في اليوم نفسه فهو الترتيب الذي يتركك منتظرًا بينهما.",
      },
    },
    {
      question: {
        en: "Does the Al Hada road close in this direction too?",
        ar: "هل يُغلق طريق الهدا في هذا الاتجاه أيضًا؟",
      },
      answer: {
        en: "Yes — fog and heavy rain close it to all traffic in both directions, and trucks and large buses are prohibited on it year-round either way. If it is closed on the day, your journey goes via Al Sail, which is longer. On a journey timed against a prayer that is worth knowing early, so we tell you as soon as we know rather than at the barrier.",
        ar: "نعم — فالضباب والأمطار الغزيرة تغلقه أمام جميع المركبات في الاتجاهين، والشاحنات والحافلات الكبيرة ممنوعة منه طوال العام في الحالين. فإن أُغلق يوم رحلتك مضت عبر السيل وهو أطول. وفي رحلة موقوتة على صلاة يستحق ذلك أن يُعلم مبكرًا، فنخبرك فور علمنا لا عند الحاجز.",
      },
    },
    {
      question: {
        en: "Can you collect us from a farm or rest house in Al Shafa?",
        ar: "هل تستقبلوننا من مزرعة أو استراحة في الشفا؟",
      },
      answer: {
        en: "Yes, and the thing that makes it work is the address — a precise location rather than a district name. Al Shafa is reached by mountain roads of its own, so that first descent is part of the journey and part of the quotation, and it is the piece people most often leave out when working backwards from a prayer time.",
        ar: "نعم، والذي يُنجح ذلك هو العنوان — موقع دقيق لا اسم حي. فالشفا يُوصل إليها بطرق جبلية خاصة بها، فذلك النزول الأول جزء من الرحلة وجزء من عرض السعر، وهو القطعة التي يغفلها الناس أكثر من غيرها حين يحسبون رجوعًا من وقت صلاة.",
      },
    },
  ],

  related: [
    {
      routeKey: "jeddahToTaif",
      label: { en: "Jeddah to Taif", ar: "من جدة إلى الطائف" },
      note: {
        en: "Going up from the coast rather than down to it — and the page to read if your party includes a non-Muslim traveller.",
        ar: "الصعود من الساحل لا النزول إليه — وهي الصفحة التي تقرؤها إن كان في مجموعتك مسافر غير مسلم.",
      },
    },

    {
      routeKey: "taifToJeddah",
      label: { en: "Taif to Jeddah", ar: "الطائف إلى جدة" },
      note: {
        en: "The other way down off the same escarpment, for anyone whose flight out goes from King Abdulaziz rather than ending in Makkah.",
        ar: "الطريق الآخر نزولًا عن الحافة نفسها، لمن كانت رحلته من مطار الملك عبدالعزيز لا منتهاه مكة.",
      },
    },
    {
      routeKey: "makkahToTaif",
      label: { en: "Makkah to Taif", ar: "مكة المكرمة إلى الطائف" },
      note: {
        en: "The same road upward, where the question is which of the two roads your vehicle is allowed on.",
        ar: "الطريق نفسه صعودًا، والسؤال فيه أي الطريقين تُسمح به مركبتك.",
      },
    },
    {
      routeKey: "makkah",
      label: { en: "Private transfers in Makkah", ar: "توصيل خاص في مكة المكرمة" },
      note: {
        en: "Where this journey ends: hotels around the Haram, the Haramain station and onward journeys.",
        ar: "حيث تنتهي هذه الرحلة: فنادق محيط الحرم ومحطة قطار الحرمين والرحلات التالية.",
      },
    },
    {
      routeKey: "umrahTransfers",
      label: { en: "Umrah transfers", ar: "نقل المعتمرين" },
      note: {
        en: "If the descent is the start of an Umrah rather than the end of a holiday.",
        ar: "إن كان النزول بداية عمرة لا نهاية إجازة.",
      },
    },
    {
      routeKey: "taif",
      label: { en: "Taif transfers and the highlands", ar: "التوصيل في الطائف والمرتفعات" },
      note: {
        en: "Where this journey starts: the city, Al Hada, Al Shafa and the airport on the north-east side.",
        ar: "حيث تبدأ هذه الرحلة: المدينة والهدا والشفا والمطار في الجهة الشمالية الشرقية.",
      },
    },
    {
      routeKey: "makkahToMadinah",
      label: { en: "Makkah to Madinah", ar: "مكة المكرمة إلى المدينة المنورة" },
      note: {
        en: "The long journey north, often the next leg after coming down off the mountain.",
        ar: "الرحلة الطويلة شمالًا، وكثيرًا ما تكون المرحلة التالية بعد النزول من الجبل.",
      },
    },
    {
      routeKey: "jeddahToMakkah",
      label: { en: "Jeddah to Makkah", ar: "جدة إلى مكة المكرمة" },
      note: {
        en: "The approach from the coast, and the route to ask about if your party includes a non-Muslim traveller.",
        ar: "الاقتراب من الساحل، والمسار الذي تسأل عنه إن كان في مجموعتك مسافر غير مسلم.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "Down to the valley", ar: "نزولًا إلى الوادي" },
    heading: {
      en: "Get a price for Taif to Makkah",
      ar: "احصل على سعر من الطائف إلى مكة",
    },
    body: {
      en: "Give us the address at the top, the hotel at the bottom, and either a pickup time or the prayer you want to arrive for. We reply with a written price and the vehicle category.",
      ar: "أعطنا العنوان في الأعلى، والفندق في الأسفل، وإما وقت الاستقبال وإما الصلاة التي تريد الوصول لها. ونرد بسعر مكتوب وفئة المركبة.",
    },
    button: { en: "Get a Taif–Makkah quote", ar: "اطلب سعر الطائف – مكة" },
  },
};
