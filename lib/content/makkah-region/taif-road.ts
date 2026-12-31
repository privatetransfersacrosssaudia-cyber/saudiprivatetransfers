import type { RoutePageContent } from "@/lib/content/riyadh/types";

/**
 * The escarpment pair: Makkah → Taif and Taif → Makkah.
 *
 * ## Why two pages for 88 km of the same tarmac
 *
 * Because they are not the same journey. Going up, the decision is **which
 * road** — Al Hada bans trucks and large buses outright and closes in fog, so
 * a party of fourteen in a minibus is physically not allowed on the road a
 * party of three will take, and the weather can move either of them onto the
 * other road on the morning. Coming down, that question is settled before
 * anyone gets in the car, and two entirely different ones replace it: **who
 * in the party may continue into Makkah**, and **what time to leave so as to
 * arrive for the prayer you are coming for**.
 *
 * One page answering all four would answer none of them well, and would be
 * the same page read twice. So the signature elements are different by type:
 * `/makkah-to-taif/` carries the `routeChoice`, `/taif-to-makkah/` carries
 * the live `prayerArrival` band. Neither carries the other's.
 *
 * Both carry a `climate` block, in opposite directions, and that is the one
 * deliberate overlap. The 1,500-metre gap is why the journey exists at all;
 * stating it only once would mean one of the two pages omitting its own
 * reason for being. Going up it is relief, coming down it is a warning, and
 * the copy is written as two different facts rather than one fact mirrored.
 *
 * ## What the Taif hub owns, and what these pages own
 *
 * `lib/content/makkah-region/taif.ts` is the destination: what Taif is, the
 * airport, Al Hada and Al Shafa as places to stay, the roses. Its header used
 * to say it owned the Makkah↔Taif journey outright; that is no longer true
 * and has been corrected. The hub keeps a short account of the two roads
 * because a reader arriving at the destination page still needs it, and links
 * here for the journey itself. These pages do not restate what Taif is.
 *
 * ## Facts, and where each came from
 *
 * - **88 km, 1¼–1½ hours** — the owner's rate card, sheet row 11, which is
 *   also where the fares come from. The Taif hub separately gives the Al Hada
 *   road's own length as 87 km end to end (Saudipedia), which is the road,
 *   not the door-to-door journey. Both figures are published, and the page
 *   says which is which rather than averaging them into a third number that
 *   is neither.
 * - **Al Hada road (Aqabat al-Kurr)**: peak about 2,177 m; trucks and large
 *   buses prohibited at all times of year; temporary closures for all traffic
 *   in fog and heavy rain, among the most frequently closed roads in the
 *   Kingdom. Al Sail is the alternative and the route for a large bus.
 *   Saudipedia, via the research already cited in taif.ts.
 * - **Makkah sits about 277 m above sea level in a narrow valley** — English
 *   Wikipedia, "Mecca". **Taif about 1,800 m** — Saudipedia, the figure this
 *   site already publishes; some references give up to about 1,880 m, and
 *   `lib/content/riyadh/taif.ts` already documents that disagreement. The
 *   climb is therefore *about* 1,500 m and is written as about.
 * - **Climate**: long-term normals. Published datasets for both cities differ
 *   by several degrees, so only figures every source agrees on are given —
 *   rounded day temperatures for the coolest and hottest months at each end,
 *   and the gap between them, which is about 10°C and is the one thing no
 *   source disputes. Rainfall is omitted entirely: the datasets conflict
 *   badly enough that any number would be invented precision. Same rule the
 *   Riyadh hub's climate section runs on.
 * - **Prayer times** are computed on the reader's device from Makkah's own
 *   coordinates, 21.4225 N, 39.8233 E — English Wikipedia, "Mecca".
 *
 * ## What these pages do not say
 *
 * No miqat location and no ruling about ihram, on either page. The site's
 * standing position, set on the Taif hub, is that a stop at the miqat is a
 * **service** we will put in a quotation and that where it is and what it
 * obliges are not ours to state. Both pages offer the stop and neither
 * explains it.
 *
 * No Mina, Arafat, Muzdalifah or Jabal Rahmah as a bookable stop anywhere,
 * notwithstanding that the Al Hada road's published description names Arafat
 * among the places it passes. A road passing somewhere is not an offer to
 * stop there, and these pages do not turn it into one.
 *
 * Nothing about the cable car's status, fares or operating season. Nothing
 * about live road-closure status — we can say Al Hada closes in fog, and we
 * cannot say whether it is closed this morning.
 */

export const makkahToTaif: RoutePageContent = {
  routeKey: "makkahToTaif",
  imageKey: "taif-al-hada-viaduct",

  seo: {
    // 56 characters.
    title: {
      en: "Makkah to Taif Private Transfer | From 500 SAR, 88 km",
      ar: "نقل خاص من مكة إلى الطائف | من 500 ريال، 88 كم",
    },
    description: {
      // 152 characters, against the site's 155 ceiling, price first.
      en: "From 500 SAR per vehicle, one way: Makkah to Taif by private car, 88 km and about 1¼ hours. Al Hada or Al Sail, and why the vehicle decides which.",
      ar: "من 500 ريال للمركبة ذهابًا: سيارة خاصة من مكة إلى الطائف، 88 كم ونحو ساعة وربع. طريق الهدا أو السيل، ولماذا تحدد المركبة أيهما.",
    },
  },

  crumbLabel: { en: "Makkah to Taif", ar: "مكة إلى الطائف" },

  hero: {
    eyebrow: { en: "Intercity · Makkah Region", ar: "بين المدن · منطقة مكة المكرمة" },
    h1: {
      en: "Makkah to Taif private transfer",
      ar: "نقل خاص من مكة المكرمة إلى الطائف",
    },
    lead: {
      en: "Eighty-eight kilometres, a little over an hour, and about 1,500 metres straight up. It is the shortest priced journey we publish and the only one where the question is not how far but which road — because one of the two will not take a large bus, and neither will take anything in thick fog.",
      ar: "ثمانية وثمانون كيلومترًا، وما يزيد قليلًا على الساعة، ونحو 1,500 متر صعودًا. إنها أقصر رحلة مسعّرة ننشرها، والوحيدة التي ليس السؤال فيها عن المسافة بل عن الطريق — فأحد الطريقين لا يقبل حافلة كبيرة، وكلاهما لا يقبل شيئًا في ضباب كثيف.",
    },
  },

  stats: [
    {
      label: { en: "Distance", ar: "المسافة" },
      value: { en: "88 km", ar: "88 كم" },
      note: {
        en: "Door to door, as the rate card measures it. The Al Hada road itself is 87 km end to end — a figure for the road, not for your journey, which begins at a hotel and finishes at an address.",
        ar: "من الباب إلى الباب كما تقيسها قائمة الأسعار. أما طريق الهدا نفسه فطوله 87 كم بتمامه، وهو رقم للطريق لا لرحلتك التي تبدأ من فندق وتنتهي عند عنوان.",
      },
    },
    {
      label: { en: "Typical driving time", ar: "زمن القيادة المعتاد" },
      value: { en: "1¼–1½ hours", ar: "ساعة وربع إلى ساعة ونصف" },
      note: {
        en: "Via Al Hada, driving only. Al Sail is the longer road and takes longer; we quote the time for the route actually planned rather than the quicker of the two.",
        ar: "عبر طريق الهدا، للقيادة وحدها. وطريق السيل أطول ويستغرق وقتًا أكثر، ونحن نُسعّر زمن الطريق المخطط فعلًا لا أسرع الطريقين.",
      },
    },
    {
      label: { en: "Climb", ar: "الصعود" },
      value: { en: "~1,500 m", ar: "~1,500 متر" },
      note: {
        en: "Makkah lies at about 277 m in a narrow valley; Taif sits at about 1,800 m on the escarpment above it. The Al Hada road touches roughly 2,177 m at its highest point before dropping into the city.",
        ar: "تقع مكة المكرمة على نحو 277 مترًا في وادٍ ضيق، وتقع الطائف على نحو 1,800 متر فوق الحافة الجبلية المطلة عليها. ويبلغ طريق الهدا نحو 2,177 مترًا في أعلى نقطة فيه قبل أن يهبط إلى المدينة.",
      },
    },
    {
      label: { en: "Roads up", ar: "طرق الصعود" },
      value: { en: "Two", ar: "اثنان" },
      note: {
        en: "Al Hada and Al Sail. Which one your journey takes is decided by the vehicle and the weather, not by preference — and that is the whole of this page's first section.",
        ar: "الهدا والسيل. ويحدد المركبةُ والطقسُ أيهما تسلك رحلتك لا التفضيل الشخصي، وهذا هو كل مضمون أول أقسام هذه الصفحة.",
      },
    },
  ],

  statsChecked: {
    en: "Distance and driving time are the owner's December 2026 rate card; the road and elevation figures were last checked against published sources in December 2026.",
    ar: "المسافة وزمن القيادة من قائمة أسعار المالك لديسمبر 2026، وروجعت أرقام الطريق والارتفاعات على المصادر المنشورة في ديسمبر 2026.",
  },

  overview: {
    heading: { en: "Why anybody makes this drive", ar: "لماذا يقطع الناس هذا الطريق" },
    paragraphs: [
      {
        en: "Makkah sits in a narrow valley about 277 metres above the sea, and in summer it is one of the hottest inhabited places on earth. Taif sits about 1,500 metres higher on the escarpment behind it, close enough that you can be there in an hour and a quarter, and cool enough that families have been moving up for the summer for as long as anyone has been keeping records. That is the journey: not a transfer between two cities so much as a change of climate you can drive to before lunch.",
        ar: "تقع مكة المكرمة في وادٍ ضيق يرتفع نحو 277 مترًا عن سطح البحر، وهي في الصيف من أشد البقاع المأهولة حرًّا. وتقع الطائف على ارتفاع يزيد نحو 1,500 متر فوقها على الحافة الجبلية خلفها، قريبة بحيث تبلغها في ساعة وربع، ومعتدلة بحيث ظلت الأسر تصعد إليها للمصيف منذ أن عُرف التدوين. تلك هي الرحلة: ليست نقلًا بين مدينتين بقدر ما هي تبدّل مناخ تقطعه بالسيارة قبل الغداء.",
      },
      {
        en: "Most of the people we move on this road are doing one of three things. They have finished Umrah and want two or three days somewhere green before flying home. They are staying in Makkah for a week and want one day out, up to Al Hada or Al Shafa and back the same evening. Or they are a Gulf family arriving for the summer with the luggage to prove it, and the whole party plus six suitcases will not fit in a sedan however optimistically it is counted.",
        ar: "ومعظم من ننقلهم على هذا الطريق يفعلون واحدًا من ثلاثة. فرغوا من العمرة ويريدون يومين أو ثلاثة في مكان أخضر قبل العودة. أو يقيمون في مكة أسبوعًا ويريدون يومًا واحدًا خارجها صعودًا إلى الهدا أو الشفا وعودة في المساء نفسه. أو هم أسرة خليجية قدمت للمصيف ومعها من الحقائب ما يشهد بذلك، ولن تتسع سيارة سيدان للمجموعة وستّ حقائب مهما حُسبت بتفاؤل.",
      },
      {
        en: "A private transfer here means the vehicle is reserved for your party alone and the price is agreed in writing before the day. On a mountain road that matters more than it sounds: there is no second vehicle to change into at the top, no shared pickup on the way, and nowhere sensible to stand on the Aqabat al-Kurr while something is worked out.",
        ar: "والنقل الخاص هنا يعني أن المركبة محجوزة لمجموعتك وحدها وأن السعر متفق عليه كتابةً قبل الموعد. وعلى طريق جبلي يكون لذلك وزن أثقل مما يبدو: فلا مركبة ثانية تنتقل إليها في الأعلى، ولا راكب يُقلّ في الطريق، ولا موضع معقول تقف فيه على عقبة الكر ريثما يُدبَّر أمر.",
      },
    ],
  },

  routeChoice: {
    heading: { en: "Al Hada or Al Sail: which road, and why", ar: "الهدا أم السيل: أي الطريقين ولماذا" },
    lead: {
      en: "There are two roads from Makkah up to Taif, and the choice between them is not a matter of taste. One of them is closed to large buses every day of the year and to everything on a foggy morning. Whichever road your journey ends up on is the road your quotation is priced and timed on.",
      ar: "هناك طريقان من مكة صعودًا إلى الطائف، والاختيار بينهما ليس مسألة ذوق. فأحدهما مغلق أمام الحافلات الكبيرة كل يوم من أيام السنة، ومغلق أمام الجميع في صباح ضبابي. وأي طريق انتهت إليه رحلتك فهو الطريق الذي يُسعَّر عليه عرضك ويُحسب عليه زمنك.",
    },
    options: [
      {
        name: { en: "Al Hada road (Aqabat al-Kurr)", ar: "طريق الهدا (عقبة الكر)" },
        via: { en: "The mountain road — the direct climb", ar: "الطريق الجبلي — الصعود المباشر" },
        distance: { en: "87 km end to end", ar: "87 كم بتمامه" },
        duration: { en: "About 1¼–1½ hours", ar: "نحو ساعة وربع إلى ساعة ونصف" },
        note: {
          en: "The shorter and far more dramatic of the two: a twisting climb to roughly 2,177 metres, carried on viaducts across the rock face. Trucks and large buses are prohibited on it at every time of year — a permanent restriction, not a seasonal one — and it does not apply to private cars. Separately, it closes to all traffic in fog and heavy rain, and it is among the most frequently closed roads in the Kingdom.",
          ar: "أقصر الطريقين وأشدهما إثارة: صعود متعرج إلى نحو 2,177 مترًا محمول على جسور تعبر وجه الصخر. ويُمنع عليه سير الشاحنات والحافلات الكبيرة في كل أوقات السنة — قيد دائم لا موسمي — ولا يسري على السيارات الخاصة. وبمعزل عن ذلك يُغلق أمام جميع المركبات في الضباب والأمطار الغزيرة، وهو من أكثر طرق المملكة تعرضًا للإغلاق.",
        },
      },
      {
        name: { en: "Al Sail road", ar: "طريق السيل" },
        via: { en: "The alternative — no Al Hada climb", ar: "الطريق البديل — دون عقبة الهدا" },
        distance: { en: "Longer; we do not publish a figure", ar: "أطول، ولا ننشر له رقمًا" },
        duration: { en: "Quoted on the day's route", ar: "يُسعّر على طريق اليوم نفسه" },
        note: {
          en: "The road a group in a large bus takes, because Al Hada will not have them, and the road everything takes when Al Hada is shut. Longer than Al Hada and without the climb. We do not publish a distance for it because the sources disagree and a number invented from the difference would be a number somebody travels on.",
          ar: "الطريق الذي تسلكه المجموعة في حافلة كبيرة لأن الهدا لا يقبلها، والطريق الذي يسلكه الجميع حين يُغلق الهدا. وهو أطول من الهدا وبلا عقبة الصعود. ولا ننشر له مسافة لأن المصادر مختلفة، ورقمٌ يُستنبط من الفارق رقمٌ يسافر عليه أحد.",
        },
      },
    ],
    footnote: {
      en: "In practice: a sedan, a mid-size SUV or a van normally goes via Al Hada when it is open. A large bus never does. And if Al Hada is temporarily closed on your morning, your journey goes via Al Sail and takes longer — that is weather, not a change of plan, and we will tell you rather than let you discover it at the roadblock. Want a stop on the way, at the miqat or anywhere else? Put it in the enquiry and it is built into the quotation.",
      ar: "وعمليًا: تسلك السيارة السيدان أو الدفع الرباعي المتوسط أو الڤان طريق الهدا عادةً إن كان مفتوحًا. ولا تسلكه الحافلة الكبيرة أبدًا. وإن أُغلق الهدا مؤقتًا صباح رحلتك فتكون عبر السيل وتطول — وذلك طقس لا تغيير خطة، وسنخبرك به بدل أن تكتشفه عند الحاجز. وإن أردت التوقف في الطريق، عند الميقات أو في أي مكان آخر، فاذكره في الاستفسار ليُبنى عليه عرض السعر.",
    },
  },

  /**
   * The climb, drawn from published elevations.
   *
   * Three sourced points and no fourth: Makkah's valley floor, the Al Hada
   * pass, and Taif. The foot of the escarpment would make a better-shaped
   * chart and is left out because no elevation for it was found, and a point
   * placed by eye in a diagram captioned "to scale" is a lie with a ruler
   * next to it.
   *
   * The horizontal axis is sequence, not distance — the footnote says so.
   * `/riyadh-to-taif/` carries a profile too, and the two are not the same
   * chart: that one climbs 612 m to 1,879 m across 740 km of desert, where
   * this one goes 277 m to 2,177 m and back down to 1,800 m in 88. The same
   * destination from two directions, and the shape of the data says which
   * is which without a word.
   */
  elevation: {
    heading: { en: "Eighty-eight kilometres, straight up", ar: "ثمانية وثمانون كيلومترًا صعودًا" },
    lead: {
      en: "Drawn from the published elevations. The road does not arrive at Taif — it climbs over the top of it, crests at the Al Hada pass, and comes back down a few hundred metres into the city.",
      ar: "مرسوم من الارتفاعات المنشورة. فالطريق لا يصل إلى الطائف وحسب، بل يعلو فوقها، ويبلغ ذروته عند ممر الهدا، ثم يعود فيهبط بضع مئات من الأمتار إلى المدينة.",
    },
    points: [
      {
        name: { en: "Makkah", ar: "مكة المكرمة" },
        metres: 277,
        note: {
          en: "A narrow valley floor. Every road out of the city climbs from the first minute.",
          ar: "قاع وادٍ ضيق. وكل طريق يخرج من المدينة يصعد من الدقيقة الأولى.",
        },
      },
      {
        name: { en: "Al Hada pass", ar: "ممر الهدا" },
        metres: 2177,
        note: {
          en: "The highest point on the road, at the top of the Aqabat al-Kurr. Where the cloud sits, and where the closures happen.",
          ar: "أعلى نقطة في الطريق، في أعلى عقبة الكر. وحيث يجثم السحاب، وحيث تقع الإغلاقات.",
        },
      },
      {
        name: { en: "Taif", ar: "الطائف" },
        metres: 1800,
        note: {
          en: "Below the pass, not above it. The last few minutes of the drive are a descent.",
          ar: "دون الممر لا فوقه. فآخر دقائق الرحلة نزول.",
        },
      },
    ],
    footnote: {
      en: "Heights are published figures: Makkah about 277 m, the Al Hada peak about 2,177 m, Taif about 1,800 m — some references put Taif as high as about 1,880 m, and we give the lower, better-sourced figure. The horizontal axis is the order of the journey, not its distances, because no published per-section distances exist for this road and spacing them by eye would make the chart look more precise than it is.",
      ar: "الارتفاعات أرقام منشورة: مكة نحو 277 مترًا، وقمة الهدا نحو 2,177 مترًا، والطائف نحو 1,800 متر — وبعض المراجع ترفع الطائف إلى نحو 1,880 مترًا، ونحن نثبت الرقم الأدنى الأوثق. والمحور الأفقي ترتيب الرحلة لا مسافاتها، إذ لا توجد مسافات منشورة لأقسام هذا الطريق، وتوزيعها بالتقدير يجعل الرسم أدق مظهرًا مما هو حقيقة.",
    },
  },

  /*
    The switchback photograph, full width, placed where the reader has just
    been told what the climb does to the temperature and is about to be
    walked through it stage by stage. One sentence, because the picture is
    doing the talking.
  */
  interlude: {
    imageKey: "taif-al-hada-descent",
    quote: {
      en: "Twenty minutes of switchbacks, and you arrive somewhere that does not feel like the country you left.",
      ar: "عشرون دقيقة من المنعطفات، ثم تصل إلى مكان لا يشبه المكان الذي غادرته.",
    },
    support: {
      en: "The Al Hada road is the one people photograph. It is also the one a driver who does not know it should not be learning on at night.",
      ar: "طريق الهدا هو الطريق الذي يصوّره الناس. وهو أيضًا الطريق الذي لا ينبغي لسائق لا يعرفه أن يتعلمه ليلًا.",
    },
  },

  climate: {
    heading: { en: "What 1,500 metres does to the air", ar: "ماذا يصنع 1,500 متر بالهواء" },
    lead: {
      en: "This is the whole argument for the journey, and it is worth seeing as numbers rather than as a feeling. Taif runs roughly ten degrees cooler than Makkah by day, right through the year — not only in summer, when the gap is simply more useful.",
      ar: "هذه هي حجة الرحلة كلها، ويحسن أن تُرى أرقامًا لا إحساسًا. فالطائف أبرد من مكة بنحو عشر درجات نهارًا على مدار السنة كلها — لا في الصيف وحده، وإن كان الفارق في الصيف أنفع.",
    },
    ends: [
      {
        name: { en: "Makkah", ar: "مكة المكرمة" },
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
      {
        name: { en: "Taif", ar: "الطائف" },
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
    ],
    gap: {
      value: { en: "~10°C", ar: "~10 درجات" },
      label: {
        en: "The difference by day, in any month of the year",
        ar: "الفارق نهارًا في أي شهر من شهور السنة",
      },
    },
    advice: [
      {
        title: { en: "Take something warm, even in August", ar: "خذ ما يدفئ ولو في أغسطس" },
        detail: {
          en: "January nights in Taif drop to single figures, and even midsummer evenings in Al Hada are cool enough to notice after a day in Makkah. Nobody packs a jacket for Saudi Arabia in summer and almost everybody wishes they had on the first evening up there.",
          ar: "تنزل ليالي يناير في الطائف إلى أرقام أحادية، وحتى أمسيات الهدا في قلب الصيف أبرد مما يُتوقع بعد يوم في مكة. ولا أحد يحزم معطفًا للسعودية صيفًا، ويكاد الجميع يتمنى لو فعل في أول أمسية هناك.",
        },
      },
      {
        title: { en: "The cool is why the road closes", ar: "البرودة نفسها سبب إغلاق الطريق" },
        detail: {
          en: "Warm air off the lowland hitting the escarpment is what makes the cloud that sits on Al Hada, and that cloud is fog when you are driving through it. The same thousand metres that make Taif pleasant are the reason the direct road up to it shuts more often than any other in the country.",
          ar: "الهواء الدافئ الصاعد من المنخفض حين يصطدم بالحافة الجبلية هو ما يصنع السحاب الجاثم على الهدا، وذلك السحاب ضبابٌ حين تقوده. فالألف متر نفسها التي تجعل الطائف لطيفة هي سبب إغلاق الطريق المباشر إليها أكثر من أي طريق آخر في البلاد.",
        },
      },
      {
        title: { en: "Morning up, evening down", ar: "الصعود صباحًا والهبوط مساءً" },
        detail: {
          en: "For a day trip, going up early and coming back after sunset puts the two hot ends of the day at the cool end of the road. It costs nothing to ask for and it is the single easiest improvement to a summer day out from Makkah.",
          ar: "في رحلة اليوم الواحد، الصعود مبكرًا والعودة بعد المغرب يضعان طرفي النهار الحارّين في الطرف البارد من الطريق. ولا يكلفك طلب ذلك شيئًا، وهو أيسر تحسين منفرد ليوم صيفي خارج مكة.",
        },
      },
    ],
    footnote: {
      en: "Long-term averages, not a forecast — check the forecast near your travel date. Published datasets for both cities differ by several degrees, so these are rounded daytime figures that every source agrees on rather than precise ones that only one does. Rainfall is left out entirely: the datasets conflict too badly to publish a number.",
      ar: "معدلات طويلة الأمد لا نشرة جوية، فراجع التوقعات قرب موعد سفرك. وتختلف البيانات المنشورة للمدينتين بعدة درجات، فهذه أرقام نهارية مقرَّبة تتفق عليها المصادر لا أرقام دقيقة ينفرد بها مصدر واحد. وقد تُركت كميات المطر كلها: فالبيانات متعارضة أكثر من أن يُنشر منها رقم.",
    },
  },

  stages: {
    heading: { en: "How the hour and a quarter goes", ar: "كيف تمضي الساعة والربع" },
    lead: {
      en: "Short enough that nobody needs a comfort stop, and steep enough that it does not feel short. Via Al Hada, in order.",
      ar: "قصيرة بحيث لا يحتاج أحد إلى استراحة، وشديدة الانحدار بحيث لا تبدو قصيرة. عبر طريق الهدا، بالترتيب.",
    },
    items: [
      {
        name: { en: "Out of the valley", ar: "الخروج من الوادي" },
        detail: {
          en: "Makkah is built into a valley floor and every road out of it climbs from the first minute. The pickup is at your hotel door; traffic around the Haram is the slowest part of the whole journey and is worth leaving a margin for, particularly after a prayer.",
          ar: "مكة مبنية في قاع وادٍ، وكل طريق يخرج منها يصعد من الدقيقة الأولى. والاستقبال عند باب فندقك، وزحام محيط الحرم أبطأ أجزاء الرحلة كلها ويستحق هامشًا من الوقت، ولا سيما بعد الصلاة.",
        },
      },
      {
        name: { en: "The run east", ar: "الامتداد شرقًا" },
        detail: {
          en: "Open, fast, flat and still at Makkah's temperature. The mountains are visible ahead for most of it, which gives a misleading impression of how soon you will be in them — you are looking at the cool from inside the heat for a good twenty minutes.",
          ar: "مفتوح سريع مستوٍ، وما زال على حرارة مكة. والجبال ظاهرة أمامك في معظمه، وهو ما يعطي انطباعًا مضللًا عن قرب بلوغها — فأنت تنظر إلى البرد من داخل الحر عشرين دقيقة كاملة.",
        },
      },
      {
        name: { en: "The foot of the escarpment", ar: "سفح الحافة الجبلية" },
        detail: {
          en: "The road reaches the wall and starts up it. On Al Hada this is where the character changes completely — hairpins, concrete viaducts out over the drop, and the temperature beginning to fall. If there is cloud on the mountain, this is where you meet it.",
          ar: "يبلغ الطريق الجدار ويبدأ صعوده. وعلى الهدا هنا يتبدل الطابع تمامًا — منعطفات حادة، وجسور خرسانية ممتدة فوق الهوّة، والحرارة تأخذ في الانخفاض. وإن كان على الجبل سحاب فهنا تلقاه.",
        },
      },
      {
        name: { en: "Over the top at Al Hada", ar: "فوق القمة عند الهدا" },
        detail: {
          en: "Roughly 2,177 metres at the highest point, and the first of the highlands. Many summer stays are here rather than in Taif itself; if yours is, this is where the journey ends and the address matters more than the city name.",
          ar: "نحو 2,177 مترًا في أعلى نقطة، وهي أولى المرتفعات. وكثير من إقامات الصيف هنا لا في الطائف نفسها؛ فإن كانت إقامتك منها فهنا تنتهي الرحلة، والعنوان أهم من اسم المدينة.",
        },
      },
      {
        name: { en: "Down into Taif", ar: "الهبوط إلى الطائف" },
        detail: {
          en: "The road drops off the ridge to the city at about 1,800 metres. From here Al Shafa is a further climb on mountain roads to the south, and Taif's airport is out on the north-east side, the far side from where you have come.",
          ar: "يهبط الطريق من الحافة إلى المدينة على نحو 1,800 متر. ومن هنا تكون الشفا صعودًا آخر على طرق جبلية إلى الجنوب، ويكون مطار الطائف في الجهة الشمالية الشرقية، أي الجهة المقابلة لما جئت منه.",
        },
      },
    ],
  },

  pickup: {
    heading: { en: "Pickup in Makkah", ar: "الاستقبال في مكة المكرمة" },
    paragraphs: [
      {
        en: "Give the hotel name and, if it is one of the big towers near the Haram, the entrance you will be standing at. Several of them have a separate drop-off road for coaches and another for cars, and the two can be a long walk apart with luggage.",
        ar: "اذكر اسم الفندق، وإن كان من الأبراج الكبيرة القريبة من الحرم فاذكر المدخل الذي ستقف عنده. فلعدد منها طريق إنزال مستقل للحافلات وآخر للسيارات، وقد يفصل بينهما مشي طويل بالحقائب.",
      },
      {
        en: "If you are travelling straight after a prayer, say which one. The streets around the Haram empty slowly, and a pickup timed for the minute the prayer ends spends that time stationary. Fifteen or twenty minutes later usually costs nothing and saves more.",
        ar: "وإن كنت مسافرًا عقب صلاة فاذكر أيّها. فشوارع محيط الحرم تفرغ ببطء، والاستقبال المضبوط على دقيقة انتهاء الصلاة يقضي ذلك الوقت واقفًا. وربع ساعة أو عشرون دقيقة بعدها لا تكلف شيئًا غالبًا وتوفر أكثر.",
      },
      {
        en: "Coming from the Haramain station rather than a hotel, say so — the station is on the city's northern side and the Taif road leaves east, so it is a different first ten minutes.",
        ar: "وإن كنت قادمًا من محطة قطار الحرمين لا من فندق فاذكر ذلك، فالمحطة في الجهة الشمالية من المدينة وطريق الطائف يخرج شرقًا، فتكون العشر دقائق الأولى مختلفة.",
      },
    ],
  },

  dropoff: {
    heading: { en: "Arriving in Taif", ar: "الوصول إلى الطائف" },
    paragraphs: [
      {
        en: "Taif is not one place. The city itself sits at about 1,800 metres; Al Hada is up on the ridge you crossed to get there, and Al Shafa is a separate climb to the south on mountain roads of its own. A quotation to \u201cTaif\u201d and a quotation to an address in Al Shafa are not the same quotation.",
        ar: "الطائف ليست مكانًا واحدًا. فالمدينة نفسها على نحو 1,800 متر، والهدا فوق الحافة التي عبرتها للوصول، والشفا صعود منفصل إلى الجنوب على طرق جبلية خاصة بها. وعرض السعر إلى «الطائف» غير عرض السعر إلى عنوان في الشفا.",
      },
      {
        en: "Give the address rather than the district, especially for a farm, a rest house or a summer villa in the highlands. Those last few kilometres are often unlit, frequently unsigned, and are exactly where a driver with only a district name starts making phone calls.",
        ar: "وأعطِ العنوان لا اسم الحي، ولا سيما لمزرعة أو استراحة أو فيلا صيفية في المرتفعات. فتلك الكيلومترات الأخيرة كثيرًا ما تكون بلا إنارة وبلا لوحات، وهي بالضبط حيث يبدأ السائق الذي معه اسم حي فقط في إجراء الاتصالات.",
      },
      {
        en: "If you are going on to Taif International Airport, note that it is about 27 km out on the north-east side — you cross the city to reach it, so it is not a short add-on to a drop-off downtown.",
        ar: "وإن كنت متجهًا إلى مطار الطائف الدولي فاعلم أنه على نحو 27 كم في الجهة الشمالية الشرقية، فتعبر المدينة للوصول إليه، وليس إضافة قصيرة على إنزال في وسط المدينة.",
      },
    ],
  },

  prayerBoard: {
    heading: { en: "Prayer times in Taif today", ar: "أوقات الصلاة اليوم في الطائف" },
    lead: {
      en: "Worth a look before you fix the pickup hour. Taif is only about half a degree of longitude east of Makkah, so the times run a couple of minutes earlier — but on the mountain the sun goes behind the ridge well before maghrib, and an evening in Al Hada gets dark sooner than the clock suggests.",
      ar: "يستحق النظر قبل أن تحدد ساعة الانطلاق. فالطائف لا تبعد عن مكة شرقًا إلا نحو نصف درجة طول، فتأتي الأوقات أبكر بدقيقتين — لكن الشمس على الجبل تغيب خلف الحافة قبل المغرب بكثير، وأمسية الهدا تُظلم أسرع مما توحي به الساعة.",
    },
    labels: {
      fajr: { en: "Fajr", ar: "الفجر" },
      sunrise: { en: "Sunrise", ar: "الشروق" },
      dhuhr: { en: "Dhuhr", ar: "الظهر" },
      asr: { en: "Asr", ar: "العصر" },
      maghrib: { en: "Maghrib", ar: "المغرب" },
      isha: { en: "Isha", ar: "العشاء" },
    },
    loading: { en: "Calculating…", ar: "جارٍ الحساب…" },
    method: {
      en: "Calculated on your device for Taif using the Umm al-Qura convention, shown in local time.",
      ar: "محسوبة على جهازك للطائف بطريقة أم القرى، ومعروضة بالتوقيت المحلي.",
    },
    footnote: {
      en: "Indicative rather than authoritative — the mosque nearest you is the authority, not this page. A prayer stop on the way up belongs in the quotation, so mention it when you enquire and the timing is built around it rather than argued about on the Aqabat al-Kurr.",
      ar: "استرشادية لا مرجعية — فأقرب مسجد إليك هو المرجع لا هذه الصفحة. والتوقف للصلاة في الصعود جزء من عرض السعر، فاذكره عند استفسارك ليُبنى التوقيت عليه بدل أن يُناقَش على عقبة الكر.",
    },
  },

  practical: {
    heading: { en: "Worth knowing before the day", ar: "ما يحسن معرفته قبل الموعد" },
    items: [
      {
        heading: { en: "Fog is a real possibility", ar: "الضباب احتمال حقيقي" },
        paragraphs: [
          {
            en: "Al Hada is among the most frequently closed roads in the Kingdom, and fog is the usual reason. We cannot tell you in advance whether it will be shut on your morning, and we will not pretend to. What we can tell you is what happens if it is: the journey goes via Al Sail, it takes longer, and you hear about it from us rather than from a barrier.",
            ar: "طريق الهدا من أكثر طرق المملكة تعرضًا للإغلاق، والضباب هو السبب المعتاد. ولا نستطيع أن نخبرك مسبقًا أيُغلق صباح رحلتك أم لا، ولن ندّعي ذلك. والذي نستطيع إخبارك به هو ما يحدث إن أُغلق: تمضي الرحلة عبر السيل، وتطول، وتسمع ذلك منا لا من حاجز.",
          },
        ],
      },
      {
        heading: { en: "Vehicle size decides the road", ar: "حجم المركبة يحدد الطريق" },
        paragraphs: [
          {
            en: "Count your party and your suitcases honestly in the enquiry. A group of nine is not two people with extra bags, and the vehicle category that fits nine may be one Al Hada will not accept — which changes the road, the time and therefore the quotation. Telling us at the booking stage costs nothing; discovering it on the morning costs the morning.",
            ar: "أحصِ مجموعتك وحقائبك بصدق في الاستفسار. فمجموعة من تسعة ليست شخصين ومعهما حقائب زائدة، وفئة المركبة التي تسع تسعة قد تكون مما لا يقبله طريق الهدا — فيتغير الطريق والزمن ومن ثم عرض السعر. وإخبارنا عند الحجز لا يكلف شيئًا، واكتشاف ذلك في الصباح يكلف الصباح.",
          },
        ],
      },
      {
        heading: { en: "A day trip is a different booking", ar: "رحلة اليوم الواحد حجز آخر" },
        paragraphs: [
          {
            en: "Up in the morning and back the same evening is not two one-way transfers at the published price — the vehicle and driver are held for the day, and that is quoted differently. Say \u201cday trip\u201d in the enquiry and give the rough hours you want, and the answer comes back as one figure for the day.",
            ar: "الصعود صباحًا والعودة في المساء نفسه ليسا رحلتين باتجاه واحد بالسعر المنشور — فالمركبة والسائق محجوزان لليوم، وذلك يُسعّر على نحو مختلف. فاكتب «رحلة يوم» في الاستفسار واذكر الساعات التقريبية التي تريدها، ويأتيك الجواب رقمًا واحدًا لليوم.",
          },
        ],
      },
      {
        heading: { en: "Non-Muslim travellers", ar: "المسافرون غير المسلمين" },
        paragraphs: [
          {
            en: "Taif is open to everyone. Makkah is not, so a journey that starts in Makkah starts somewhere a non-Muslim traveller cannot have been. If your party is coming from Jeddah instead and only passing this way, say so in the enquiry and the route is planned to avoid Makkah altogether.",
            ar: "الطائف متاحة للجميع، وأما مكة فليست كذلك، فرحلة تبدأ من مكة تبدأ من مكان لم يكن لغير المسلم أن يكون فيه. فإن كانت مجموعتك قادمة من جدة وإنما تمر من هنا، فاذكر ذلك في الاستفسار ليُخطَّط الطريق متجنبًا مكة بالكلية.",
          },
        ],
      },
    ],
  },

  booking: {
    heading: { en: "What to send us", ar: "ما ترسله إلينا" },
    paragraphs: [
      {
        en: "The Makkah pickup with its entrance, the address in Taif, Al Hada or Al Shafa, the date and time, and how many passengers and suitcases. If it is a day trip rather than a one-way, say so. If anyone in the party is not Muslim, say so — it changes the route.",
        ar: "نقطة الاستقبال في مكة مع مدخلها، والعنوان في الطائف أو الهدا أو الشفا، والتاريخ والوقت، وعدد الركاب والحقائب. وإن كانت رحلة يوم لا ذهابًا فقط فاذكر ذلك. وإن كان في المجموعة من ليس مسلمًا فاذكره، فهو يغيّر الطريق.",
      },
      {
        en: "We reply in writing with a price and the vehicle category it covers, and we name the road the time is based on. Nothing is reserved until you accept it.",
        ar: "ونرد كتابةً بسعر وبفئة المركبة التي يشملها، ونسمي الطريق الذي بُني عليه الزمن. ولا يُحجز شيء حتى تقبل العرض.",
      },
    ],
  },

  faqHeading: {
    en: "Makkah to Taif: what travellers ask",
    ar: "من مكة إلى الطائف: ما يسأل عنه المسافرون",
  },

  faqs: [
    {
      question: { en: "How long does Makkah to Taif take by car?", ar: "كم تستغرق الرحلة من مكة إلى الطائف بالسيارة؟" },
      answer: {
        en: "About an hour and a quarter to an hour and a half via the Al Hada road, for 88 km of driving. Al Sail, the alternative road, is longer and takes longer. Add time for traffic leaving the Haram area, which is the slowest part of the journey, and for any stop you want on the way.",
        ar: "نحو ساعة وربع إلى ساعة ونصف عبر طريق الهدا، لمسافة قيادة 88 كم. وطريق السيل البديل أطول ويستغرق وقتًا أكثر. وأضف وقتًا لزحام الخروج من محيط الحرم، وهو أبطأ أجزاء الرحلة، ولأي توقف تريده في الطريق.",
      },
    },
    {
      question: { en: "How much is a private car from Makkah to Taif?", ar: "كم أجرة سيارة خاصة من مكة إلى الطائف؟" },
      answer: {
        en: "From 500 SAR per vehicle one way for a sedan, and from 600 SAR for a mid-size SUV. That is a starting price for the whole vehicle, not a fare per seat, and it is the same price in both directions. A full-size SUV is quoted per journey. A day trip, with the vehicle held and brought back down the same evening, is quoted separately.",
        ar: "من 500 ريال للمركبة ذهابًا للسيارة السيدان، ومن 600 ريال للدفع الرباعي المتوسط. وهو سعر ابتدائي للمركبة كاملة لا أجرة لكل مقعد، وهو السعر نفسه في الاتجاهين. أما الدفع الرباعي الكبير فيُسعّر لكل رحلة. ورحلة اليوم الواحد، بحجز المركبة وإعادتها في المساء نفسه، تُسعّر على حدة.",
      },
    },
    {
      question: { en: "Which road will my transfer take, Al Hada or Al Sail?", ar: "أي طريق ستسلك رحلتي، الهدا أم السيل؟" },
      answer: {
        en: "A private car, mid-size SUV or van normally goes via Al Hada when it is open, because it is the shorter road. Two things send a journey via Al Sail instead: a large bus, which is prohibited on Al Hada at every time of year, and a temporary closure of Al Hada in fog or heavy rain. Your quotation names the road it is timed on.",
        ar: "تسلك السيارة الخاصة أو الدفع الرباعي المتوسط أو الڤان طريق الهدا عادةً إن كان مفتوحًا لأنه الأقصر. ويحوّل الرحلة إلى طريق السيل أمران: حافلة كبيرة، وهي ممنوعة من طريق الهدا في كل أوقات السنة، وإغلاق مؤقت لطريق الهدا في الضباب أو الأمطار الغزيرة. وعرض سعرك يسمي الطريق الذي حُسب عليه زمنه.",
      },
    },
    {
      question: { en: "Is the Al Hada road dangerous?", ar: "هل طريق الهدا خطر؟" },
      answer: {
        en: "It is a modern divided highway, carried on engineered viaducts, with traffic on it all day. What it is not is a road to be on in poor visibility, which is why the authorities close it in fog and heavy rain rather than leaving the choice to drivers. We follow the closure: if it is shut, the journey goes via Al Sail.",
        ar: "هو طريق مزدوج حديث محمول على جسور مهندسة، وعليه حركة سير طوال النهار. وإنما ليس طريقًا يُسلك في ضعف الرؤية، ولهذا تغلقه الجهات في الضباب والأمطار الغزيرة بدل ترك الأمر لاختيار السائقين. ونحن نلتزم بالإغلاق: فإن أُغلق مضت الرحلة عبر السيل.",
      },
    },
    {
      question: { en: "How much cooler is Taif than Makkah?", ar: "كم تقل حرارة الطائف عن مكة؟" },
      answer: {
        en: "About ten degrees Celsius cooler by day, and that gap holds through the year rather than appearing only in summer. Makkah averages around 31°C by day in January and reaches the low 40s in high summer; Taif, about 1,500 metres higher, is around 22°C in January and in the low to mid 30s at the height of summer. Nights in Taif are colder still.",
        ar: "أبرد بنحو عشر درجات مئوية نهارًا، وهذا الفارق قائم على مدار السنة لا في الصيف وحده. فمتوسط مكة نهارًا نحو 31 درجة في يناير ويبلغ أوائل الأربعينات في ذروة الصيف؛ والطائف، وهي أعلى بنحو 1,500 متر، نحو 22 درجة في يناير وفي أوائل الثلاثينات إلى أواسطها في ذروة الصيف. وليالي الطائف أبرد من ذلك.",
      },
    },
    {
      question: { en: "Can we stop at the miqat on the way?", ar: "هل يمكننا التوقف عند الميقات في الطريق؟" },
      answer: {
        en: "Yes — put it in the enquiry and the stop is built into the quotation and the timing rather than negotiated on the road. Where the miqat is and what it obliges are not things this page states; we arrange the stop, not the ruling.",
        ar: "نعم — اذكره في الاستفسار ليُبنى التوقف في عرض السعر وفي التوقيت بدل أن يُناقَش في الطريق. وأما موضع الميقات وما يترتب عليه فليس مما تبينه هذه الصفحة؛ فنحن نرتب التوقف لا الحكم.",
      },
    },
    {
      question: { en: "Can we go up for the day and come back the same evening?", ar: "هل نصعد في اليوم ونعود في المساء نفسه؟" },
      answer: {
        en: "Yes, and it is one of the most common requests we get in Makkah. It is quoted as a day booking rather than two one-way transfers, because the vehicle and driver are held for the whole day. Going up early and returning after sunset keeps the hottest hours at the cool end of the road.",
        ar: "نعم، وهو من أكثر ما يُطلب منا في مكة. ويُسعّر حجزًا ليوم كامل لا رحلتين باتجاه واحد، لأن المركبة والسائق محجوزان لليوم كله. والصعود مبكرًا والعودة بعد المغرب يُبقي أشد الساعات حرًّا في الطرف البارد من الطريق.",
      },
    },
    {
      question: { en: "We are nine people with luggage. Does that change anything?", ar: "نحن تسعة أشخاص ومعنا حقائب. هل يغيّر ذلك شيئًا؟" },
      answer: {
        en: "It changes the vehicle, and the vehicle can change the road. Give us the real number of passengers and suitcases in the enquiry: a party that needs a large bus cannot use Al Hada at all and will be quoted on Al Sail, which is longer. A van-sized party is normally fine on Al Hada.",
        ar: "يغيّر المركبة، والمركبة قد تغيّر الطريق. فأعطنا العدد الحقيقي للركاب والحقائب في الاستفسار: فالمجموعة التي تحتاج حافلة كبيرة لا تستطيع سلوك الهدا أصلًا وتُسعَّر على السيل وهو أطول. وأما المجموعة بحجم الڤان فلا بأس بها على الهدا عادةً.",
      },
    },
  ],

  related: [
    {
      routeKey: "jeddahToTaif",
      label: { en: "Jeddah to Taif", ar: "من جدة إلى الطائف" },
      note: {
        en: "The same escarpment approached from the coast instead: 165–175 km from sea level, and four different places in Jeddah to start from.",
        ar: "الحافة نفسها مقصودة من الساحل بدلًا من ذلك: 165–175 كم من مستوى البحر، وأربع نقاط انطلاق مختلفة في جدة.",
      },
    },

    {
      routeKey: "taifToMakkah",
      label: { en: "Taif to Makkah", ar: "الطائف إلى مكة المكرمة" },
      note: {
        en: "The journey back down, where the question is who may continue into the city and what time to arrive.",
        ar: "رحلة العودة هبوطًا، والسؤال فيها من يجوز له دخول المدينة ومتى تصل.",
      },
    },
    {
      routeKey: "taif",
      label: { en: "Taif transfers and the highlands", ar: "التوصيل في الطائف والمرتفعات" },
      note: {
        en: "What is up there: Al Hada, Al Shafa, the rose farms and the airport on the far side.",
        ar: "ما في الأعلى: الهدا والشفا ومزارع الورد والمطار في الجهة المقابلة.",
      },
    },
    {
      routeKey: "makkah",
      label: { en: "Private transfers in Makkah", ar: "توصيل خاص في مكة المكرمة" },
      note: {
        en: "The other end: hotels around the Haram, the Haramain station and arrivals from Jeddah.",
        ar: "الطرف الآخر: فنادق محيط الحرم ومحطة قطار الحرمين والقادمون من جدة.",
      },
    },
    {
      routeKey: "taifAirport",
      label: { en: "Taif airport transfers", ar: "النقل من مطار الطائف" },
      note: {
        en: "About 27 km out on the north-east side, which means crossing the city from the Makkah road.",
        ar: "على نحو 27 كم في الجهة الشمالية الشرقية، ما يعني عبور المدينة قادمًا من طريق مكة.",
      },
    },
    {
      routeKey: "riyadhToTaif",
      label: { en: "Riyadh to Taif", ar: "الرياض إلى الطائف" },
      note: {
        en: "The long approach to the same escarpment: about 740 km, with the climb saved for the end.",
        ar: "الطريق الطويل إلى الحافة نفسها: نحو 740 كم، والصعود مؤجل إلى آخره.",
      },
    },
    {
      routeKey: "makkahToMadinah",
      label: { en: "Makkah to Madinah", ar: "مكة المكرمة إلى المدينة المنورة" },
      note: {
        en: "The other journey out of Makkah people book, and a very different kind of day.",
        ar: "الرحلة الأخرى التي تُحجز خروجًا من مكة، ويومها من نوع آخر تمامًا.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "Up the escarpment", ar: "صعودًا إلى الحافة" },
    heading: {
      en: "Get a price for Makkah to Taif",
      ar: "احصل على سعر من مكة إلى الطائف",
    },
    body: {
      en: "Tell us the hotel, the address at the top, the date and how many of you there are. We reply with a written price, the vehicle category and the road the time is based on.",
      ar: "أخبرنا بالفندق، والعنوان في الأعلى، والتاريخ، وعددكم. ونرد بسعر مكتوب وفئة المركبة والطريق الذي بُني عليه الزمن.",
    },
    button: { en: "Get a Makkah–Taif quote", ar: "اطلب سعر مكة – الطائف" },
  },
};
