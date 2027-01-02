import type { LongHaulPage } from "@/lib/content/long-haul/types";

/**
 * Riyadh to Dubai — the cross-border run east.
 *
 * Two rules govern this page and the one facing it.
 *
 * 1. **Al Batha / Ghuwaifat is the only Saudi–UAE land crossing.** Every
 *    private car making this journey by road uses it, so the page states that
 *    as fact rather than offering a choice of routes.
 * 2. **Nothing about the post itself is published here** — no opening hours,
 *    no waiting time, no procedure, no document checklist. Those change by
 *    day, vehicle and nationality, and they belong to the authorities on both
 *    sides. The page says what we control (the driving either side) and names
 *    who to ask about the rest. The `border` block has no duration field, by
 *    design.
 *
 * The rate card gives the same prices in both directions (⇄), so the fares on
 * this page and the Dubai→Riyadh page come from one record.
 */
export const riyadhToDubai: LongHaulPage = {
  routeKey: "riyadhToDubai",
  reverseRouteKey: "dubaiToRiyadh",
  imageKey: "guide-desert",
  midImageKey: "dest-riyadh",

  from: { en: "Riyadh", ar: "الرياض" },
  to: { en: "Dubai", ar: "دبي" },
  distanceLabel: { en: "1,000–1,060 km", ar: "1,000–1,060 كم" },
  durationLabel: { en: "10–10.5 hrs + border", ar: "10–10.5 ساعة + المعبر" },

  seo: {
    title: {
      en: "Riyadh to Dubai by Road | Private Car from 3,500 SAR",
      ar: "من الرياض إلى دبي برًّا | سيارة خاصة من 3,500 ريال",
    },
    description: {
      en: "From 3,500 SAR per vehicle: private car from Riyadh to Dubai through the Al Batha crossing, 1,000–1,060 km and about 10 hours plus the border.",
      ar: "من 3,500 ريال للمركبة: سيارة خاصة من الرياض إلى دبي عبر منفذ البطحاء، 1,000–1,060 كم ونحو 10 ساعات إضافة إلى المعبر.",
    },
  },

  crumbLabel: { en: "Riyadh to Dubai", ar: "الرياض إلى دبي" },

  hero: {
    eyebrow: { en: "Cross-border · Eastbound", ar: "عبر الحدود · شرقًا" },
    h1: {
      en: "Riyadh to Dubai by private car",
      ar: "من الرياض إلى دبي بسيارة خاصة",
    },
    lead: {
      en: "One car from your door in Riyadh to your address in Dubai, across the only land crossing the two countries share. It is a long day with a border in the middle of it — and the border is the part nobody can put a clock on, including us.",
      ar: "سيارة واحدة من بابك في الرياض إلى عنوانك في دبي، عبر المنفذ البري الوحيد المشترك بين البلدين. يوم طويل يتوسطه معبر — والمعبر هو الجزء الذي لا يستطيع أحد تحديد زمنه، ونحن منهم.",
    },
  },

  stats: [
    {
      label: { en: "Approximate distance", ar: "المسافة التقريبية" },
      value: { en: "1,000–1,060 km", ar: "1,000–1,060 كم" },
      note: {
        en: "Riyadh to Al Batha, then on through Ghuwaifat and along the coast past Abu Dhabi. The range reflects where in each city the journey starts and ends.",
        ar: "من الرياض إلى البطحاء، ثم عبر الغويفات وبمحاذاة الساحل مرورًا بأبوظبي. ويعكس النطاق نقطتي البداية والنهاية داخل كل مدينة.",
      },
    },
    {
      label: { en: "Driving time", ar: "زمن القيادة" },
      value: { en: "10–10.5 hours", ar: "10–10.5 ساعة" },
      note: {
        en: "Driving only. The border is additional and we do not estimate it — see below for why.",
        ar: "زمن القيادة وحده. والمعبر إضافي ولا نقدّر زمنه — والسبب أدناه.",
      },
    },
    {
      label: { en: "Fares from", ar: "الأسعار تبدأ من" },
      value: { en: "3,500 SAR", ar: "3,500 ريال" },
      note: {
        en: "A starting price, one way, per vehicle rather than per seat. All categories are below.",
        ar: "سعر يبدأ منه، للاتجاه الواحد وللمركبة لا للمقعد. والفئات كلها أدناه.",
      },
    },
    {
      label: { en: "The crossing", ar: "المعبر" },
      value: { en: "Al Batha", ar: "البطحاء" },
      note: {
        en: "Ghuwaifat on the Emirati side. It is the only land crossing between the two countries, so there is no alternative routing to offer.",
        ar: "والغويفات على الجانب الإماراتي. وهو المنفذ البري الوحيد بين البلدين، فلا مسار بديل يُعرض.",
      },
    },
  ],

  fareLead: {
    en: "Three categories carry published starting prices on this route and the van is quoted per journey. These are longer-day prices than an inside-Saudi run of similar length, because the driver's day does not end when the driving does.",
    ar: "ثلاث فئات لها أسعار ابتدائية منشورة على هذا المسار، والڤان يُسعَّر لكل رحلة. وهذه أسعار ليوم أطول من رحلة داخل السعودية بالمسافة نفسها، لأن يوم السائق لا ينتهي بانتهاء القيادة.",
  },
  rateKey: "riyadhDubai",
  vehicleNotes: {
    sedan: {
      en: "Up to three passengers. Workable for a business trip, though ten hours plus a border is a long time in a saloon car and most people travelling as a pair still move up a category.",
      ar: "حتى ثلاثة ركاب. مناسبة لرحلة عمل، وإن كانت عشر ساعات ومعبر وقتًا طويلًا في سيارة صالون، ولذا يرتقي معظم المسافرين اثنين إلى فئة أعلى.",
    },
    midSuv: {
      en: "Five seats and a higher ride for 300 SAR more. The usual choice on this route, and the one we would suggest for a family crossing with cases.",
      ar: "خمسة مقاعد وجلسة أعلى مقابل 300 ريال إضافية. وهي الخيار المعتاد على هذا المسار، والذي نقترحه لعائلة تعبر بحقائب.",
    },
    fullSuv: {
      en: "Seven seats and the most luggage room of the published categories. On a day this long, the space is bought for the hours rather than the kilometres.",
      ar: "سبعة مقاعد وأكبر مساحة أمتعة بين الفئات المنشورة. وفي يوم بهذا الطول تُشترى المساحة من أجل الساعات لا الكيلومترات.",
    },
    van: {
      en: "Quoted per journey on this route rather than from the list. Ask and we will price it against your group and your luggage.",
      ar: "يُسعَّر لكل رحلة على هذا المسار لا من القائمة. اسألنا ونُسعّره وفق مجموعتك وأمتعتك.",
    },
  },
  noFareNote: {
    en: "We publish no fixed fare for this route. Send the two addresses and the date and a price comes back in writing.",
    ar: "لا ننشر سعرًا ثابتًا لهذا المسار. أرسل العنوانين والتاريخ ويصلك السعر مكتوبًا.",
  },

  overview: {
    heading: {
      en: "A long drive with a border in the middle",
      ar: "رحلة طويلة يتوسطها معبر",
    },
    paragraphs: [
      {
        en: "Riyadh to Dubai is the longest routine journey we are asked for, and the one where the honest answer differs most from the convenient one. The driving is about ten hours. The border is not included in that, it cannot be included in that, and any operator who gives you a door-to-door total for this route is quoting you a guess as though it were a schedule.",
        ar: "الرياض إلى دبي أطول رحلة اعتيادية تُطلب منا، وأكثرها اختلافًا بين الجواب الصادق والجواب المريح. فالقيادة نحو عشر ساعات. والمعبر ليس داخلًا فيها ولا يمكن أن يكون، وأي مشغّل يعطيك زمنًا إجماليًا من الباب إلى الباب على هذا المسار إنما يبيعك تخمينًا في صورة جدول.",
      },
      {
        en: "People still choose it over a two-hour flight, and for reasons that hold up. A family of five with a month's luggage pays one fare rather than five, with nothing weighed and nothing checked in. Equipment, samples and awkward cargo travel in the same vehicle as the people. And at the far end you arrive at an address rather than a terminal, which on a trip with children or elderly travellers is worth more than the hours saved in the air.",
        ar: "ومع ذلك يختارها الناس على رحلة جوية من ساعتين، لأسباب وجيهة. فعائلة من خمسة بأمتعة شهر تدفع أجرة واحدة لا خمسًا، دون وزن ولا تسجيل. والمعدات والعينات والحمولات غير المعتادة تسافر في المركبة نفسها مع الركاب. وفي الطرف الآخر تصل إلى عنوان لا إلى صالة، وهو ما يفوق قيمة الساعات الموفَّرة جوًّا في رحلة مع أطفال أو كبار سن.",
      },
      {
        en: "What we commit to is the part we control: a vehicle and a driver for the whole journey, a start time agreed in advance, and a written price before anything is booked. What happens inside the border post belongs to the authorities on both sides, and we say so rather than quietly absorbing it into an estimate.",
        ar: "وما نلتزم به هو الجزء الذي نتحكم فيه: مركبة وسائق للرحلة كاملة، ووقت انطلاق متفق عليه مسبقًا، وسعر مكتوب قبل أي حجز. أما ما يجري داخل المنفذ الحدودي فيعود إلى الجهات الرسمية على الجانبين، ونقول ذلك صراحةً بدل إدراجه بصمت في تقدير.",
      },
    ],
  },

  flyOrDrive: {
    fly: {
      heading: { en: "The flight is about two hours", ar: "الرحلة الجوية نحو ساعتين" },
      body: {
        en: "Riyadh and Dubai are well connected by air, and for one or two people travelling light the plane wins on every measure. We do not sell flights and have no reason to tell you otherwise.",
        ar: "الرياض ودبي مرتبطتان جوًّا ارتباطًا جيدًا، ولشخص أو اثنين بأمتعة خفيفة تتفوق الطائرة بكل المقاييس. ونحن لا نبيع تذاكر طيران ولا سبب يدعونا لقول غير ذلك.",
      },
    },
    drive: {
      heading: { en: "When the road is the better answer", ar: "متى يكون الطريق هو الأفضل" },
      body: {
        en: "The drive earns its place when the aircraft stops fitting what you are moving or who you are moving with.",
        ar: "يستحق الطريق مكانه حين تعجز الطائرة عن استيعاب ما تنقله أو من تنقلهم معك.",
      },
      points: [
        {
          en: "One fare for the vehicle, whether two travel or seven — not a ticket each.",
          ar: "أجرة واحدة للمركبة، سواء سافر اثنان أو سبعة — لا تذكرة لكل فرد.",
        },
        {
          en: "No baggage allowance and no excess fees; the limit is what the vehicle safely carries.",
          ar: "لا حد مسموح للأمتعة ولا رسوم زائدة؛ والحد هو ما تحمله المركبة بأمان.",
        },
        {
          en: "Door to door at both ends, with no connection to make and no bags to reclaim.",
          ar: "من الباب إلى الباب في الطرفين، دون رحلة ربط ولا استلام حقائب.",
        },
        {
          en: "Cargo, equipment and samples travel with you rather than being shipped separately.",
          ar: "الحمولات والمعدات والعينات تسافر معك بدل شحنها على حدة.",
        },
      ],
    },
  },

  stages: {
    heading: { en: "The route, stage by stage", ar: "المسار مرحلة بمرحلة" },
    lead: {
      en: "Approximate positions measured from central Riyadh and rounded. The border sits between the fourth and fifth markers, and the clock stops being predictable there.",
      ar: "مواقع تقريبية محسوبة من وسط الرياض ومقرّبة. ويقع المعبر بين العلامتين الرابعة والخامسة، وعندها يكف الزمن عن كونه متوقعًا.",
    },
    items: [
      {
        name: { en: "Riyadh", ar: "الرياض" },
        km: 0,
        detail: {
          en: "Pickup from your address, hotel or King Khalid International Airport. On a day with a border in it, the start time is agreed rather than left open — it is the one lever that still works later on.",
          ar: "الانطلاق من عنوانك أو فندقك أو مطار الملك خالد الدولي. وفي يوم فيه معبر يُتفق على وقت البدء ولا يُترك مفتوحًا — فهو الوسيلة الوحيدة التي تبقى مؤثرة لاحقًا.",
        },
      },
      {
        name: { en: "Al Kharj", ar: "الخرج" },
        km: 85,
        detail: {
          en: "The first town south-east of the capital and the point the road settles into its direction. Rarely a stop in itself on this journey.",
          ar: "أول بلدة جنوب شرق العاصمة، والنقطة التي يستقر عندها الطريق على اتجاهه. ونادرًا ما تكون محطة توقف في هذه الرحلة.",
        },
      },
      {
        name: { en: "Haradh", ar: "حرض" },
        km: 280,
        detail: {
          en: "The road runs down the eastern edge of the Kingdom with the Empty Quarter opening out to the south. This is the usual meal and fuel stop before the long approach to the border.",
          ar: "يمتد الطريق على الحافة الشرقية للمملكة والربع الخالي ينفتح جنوبًا. وهذه محطة الطعام والوقود المعتادة قبل الاقتراب الطويل من الحدود.",
        },
      },
      {
        name: { en: "Al Batha", ar: "البطحاء" },
        km: 530,
        detail: {
          en: "The Saudi border post, and the only land gate between the two countries. Roughly half the journey by distance; what it costs in time is not ours to state.",
          ar: "المنفذ الحدودي السعودي، والبوابة البرية الوحيدة بين البلدين. وهو نحو نصف الرحلة مسافةً؛ أما ما يكلفه من وقت فليس لنا أن نحدده.",
        },
      },
      {
        name: { en: "Ghuwaifat", ar: "الغويفات" },
        km: 540,
        detail: {
          en: "The Emirati side, in the far west of Abu Dhabi emirate. From here the road turns east along the coast and the driving becomes predictable again.",
          ar: "الجانب الإماراتي، في أقصى غرب إمارة أبوظبي. ومن هنا ينعطف الطريق شرقًا بمحاذاة الساحل وتعود القيادة إلى الانتظام.",
        },
      },
      {
        name: { en: "Abu Dhabi", ar: "أبوظبي" },
        km: 790,
        detail: {
          en: "The capital of the Emirates sits on the way, so a drop-off here is a shorter day than Dubai rather than a detour. Say so in the enquiry if that is where you are going.",
          ar: "عاصمة الإمارات تقع على الطريق، فالنزول هنا يوم أقصر من دبي لا انعطاف عنها. فاذكر ذلك في الاستفسار إن كانت وجهتك.",
        },
      },
      {
        name: { en: "Dubai", ar: "دبي" },
        km: 1030,
        detail: {
          en: "Arrival at your hotel, residence or office. Dubai traffic at the end of a ten-hour day is worth planning around, which is another argument for a start time set early rather than agreed loosely.",
          ar: "الوصول إلى فندقك أو سكنك أو مكتبك. وازدحام دبي في ختام يوم من عشر ساعات جدير بالتخطيط له، وهو سبب آخر لتحديد وقت انطلاق مبكر بدل اتفاق فضفاض.",
        },
      },
    ],
  },

  border: {
    heading: { en: "What we will and will not tell you about the border", ar: "ما نقوله وما لا نقوله عن المعبر" },
    lead: {
      en: "Saudi Arabia and the United Arab Emirates share exactly one land crossing. Every private car making this journey by road goes through it, so there is no faster gate to route you to.",
      ar: "تشترك السعودية والإمارات في منفذ بري واحد لا غير. وكل سيارة خاصة تقطع هذه الرحلة برًّا تمر به، فلا بوابة أسرع نوجهك إليها.",
    },
    crossing: {
      saudiSide: { en: "Al Batha", ar: "البطحاء" },
      otherSide: { en: "Ghuwaifat", ar: "الغويفات" },
    },
    paragraphs: [
      {
        en: "We plan the driving on both sides of the post and we hold the vehicle and the driver for the whole journey, including the wait. What we do not do is publish a figure for how long the crossing takes, because it genuinely varies with the day, the season, how busy the post is, and the vehicle and nationalities in the car.",
        ar: "نحن نخطّط للقيادة على جانبي المنفذ، ونحتفظ بالمركبة والسائق للرحلة كاملةً بما في ذلك الانتظار. وما لا نفعله هو نشر رقم لمدة العبور، لأنها تتفاوت فعلًا بحسب اليوم والموسم وازدحام المنفذ ونوع المركبة وجنسيات من فيها.",
      },
      {
        en: "Travel documents, visas and entry permissions are yours to arrange and the authorities' to decide. We are a road transport operator, not an immigration adviser, and we will not tell you what you need to enter — ask the Saudi and Emirati authorities, or your embassy, before you book a car around a date.",
        ar: "ووثائق السفر والتأشيرات وأذونات الدخول من شأنك ترتيبها ومن شأن الجهات الرسمية إقرارها. ونحن مشغّل نقل بري لا مستشار هجرة، ولن نخبرك بما يلزمك للدخول — فاسأل الجهات السعودية والإماراتية أو سفارتك قبل حجز سيارة حول تاريخ معيّن.",
      },
    ],
    note: {
      en: "We publish no opening hours, waiting times or procedures for Al Batha. They change, they differ by vehicle and nationality, and the authorities on both sides are the place to confirm them.",
      ar: "لا ننشر مواعيد عمل ولا أزمنة انتظار ولا إجراءات للبطحاء. فهي تتغيّر، وتختلف باختلاف المركبة والجنسية، والجهات الرسمية على الجانبين هي مرجع تأكيدها.",
    },
  },

  pickup: {
    heading: { en: "Leaving Riyadh", ar: "المغادرة من الرياض" },
    paragraphs: [
      {
        en: "We collect from any address in Riyadh — a home, an office, a hotel or King Khalid International Airport. If you are connecting straight off a flight, give the flight number rather than a clock time so the driver works from the aircraft.",
        ar: "نستقبلك من أي عنوان في الرياض — منزل أو مكتب أو فندق أو مطار الملك خالد الدولي. وإن كنت قادمًا مباشرة من رحلة جوية فزوّدنا برقمها بدل التوقيت الثابت ليعمل السائق على أساس وصول الطائرة.",
      },
      {
        en: "On this route the departure time carries more weight than on any other we run. Leaving early puts the border in the middle of the day with the whole afternoon in reserve; leaving late puts it at an hour when a delay has nowhere to go. We will say which we think your plan needs rather than simply agreeing to the time you name.",
        ar: "وفي هذا المسار يكون وقت الانطلاق أهم منه في أي مسار آخر نشغّله. فالمغادرة مبكرًا تضع المعبر في منتصف النهار وتبقي بعد الظهر كله احتياطًا؛ والمغادرة متأخرًا تضعه في ساعة لا مجال فيها لاستيعاب تأخير. وسنقول لك ما نراه مناسبًا لخطتك بدل مجرد الموافقة على الوقت الذي تذكره.",
      },
    ],
  },

  dropoff: {
    heading: { en: "Arriving in Dubai", ar: "الوصول إلى دبي" },
    paragraphs: [
      {
        en: "Door to door to a hotel, a residence, an office or Dubai International Airport. Tell us the emirate and the district, not just the city — Abu Dhabi, Sharjah and Al Ain are all reachable on the same journey and each changes where the day ends.",
        ar: "من الباب إلى الباب: فندق أو سكن أو مكتب أو مطار دبي الدولي. وأخبرنا بالإمارة والمنطقة لا بالمدينة وحدها — فأبوظبي والشارقة والعين كلها في متناول الرحلة نفسها، وكل منها يغيّر نقطة انتهاء اليوم.",
      },
      {
        en: "If the journey ends at an airport for an onward flight, treat this route differently from an internal one: we would want a wide margin, because the border is the one part of the day neither of us can compress. We will tell you plainly if the connection you are describing is too tight to plan around.",
        ar: "وإن انتهت الرحلة في مطار لرحلة جوية تالية، فتعامل مع هذا المسار بغير ما تتعامل به مع مسار داخلي: فنحن نريد هامشًا واسعًا، لأن المعبر هو الجزء الوحيد من اليوم الذي لا يستطيع أي منا اختصاره. وسنخبرك بصراحة إن كان الربط الذي تصفه أضيق من أن يُخطَّط حوله.",
      },
    ],
  },

  practical: {
    items: [
      {
        heading: {
          en: "Breaking the journey overnight",
          ar: "تقسيم الرحلة بمبيت",
        },
        paragraphs: [
          {
            en: "Ten hours of driving before the crossing is a long day, and a good number of travellers would rather split it with a night's stop on the way — particularly with children or elderly parents in the car. We arrange that. It is a different journey from the one priced above, so it carries a different quotation: say in your first message that you would like to break it and roughly where, and the legs are planned around that. You book the hotel yourself; we arrange the car and the driving, which keeps the choice and the receipt with you. No overnight figure is published here, because it depends on where you stop — it comes back to you in writing before you agree to anything.",
            ar: "عشر ساعات قيادة قبل المعبر يومٌ طويل، ويفضّل عدد غير قليل من المسافرين تقسيمها بمبيت في الطريق — ولا سيما مع أطفال أو والدين مسنّين. ونحن نرتّب ذلك. وهي رحلة غير المسعَّرة أعلاه، فلها عرض سعر مختلف: اذكر في رسالتك الأولى أنك تودّ تقسيمها وأين تقريبًا، وتُرتَّب المرحلتان حول ذلك. وتحجز الفندق بنفسك؛ ونحن نرتّب السيارة والقيادة، فيبقى الاختيار والإيصال لك. ولا يُنشر هنا رقمٌ للمبيت لأنه يتوقف على موضع توقفك — بل يصلك مكتوبًا قبل أن توافق على شيء.",
          },
        ],
      },
      {
        heading: { en: "Documents are yours to arrange", ar: "الوثائق من شأنك ترتيبها" },
        paragraphs: [
          {
            en: "Passports, visas and any entry permission required on the day are the traveller's responsibility and the authorities' decision. We do not advise on them and cannot obtain them. Confirm what you need with the Saudi and Emirati authorities before you fix a travel date around a car.",
            ar: "جوازات السفر والتأشيرات وأي إذن دخول مطلوب في يوم السفر مسؤولية المسافر وقرار الجهات الرسمية. ونحن لا نقدّم مشورة بشأنها ولا نستطيع استخراجها. فتحقق مما يلزمك لدى الجهات السعودية والإماراتية قبل تثبيت تاريخ سفر حول سيارة.",
          },
        ],
      },
      {
        heading: { en: "One driver, one vehicle, the whole way", ar: "سائق واحد ومركبة واحدة طوال الطريق" },
        paragraphs: [
          {
            en: "On this route your luggage is not unloaded and reloaded at the border into a second car. Where a journey cannot safely be driven by one person within the hours involved, we say so when quoting and price it accordingly rather than arranging a longer shift quietly.",
            ar: "في هذا المسار لا تُفرَّغ أمتعتك وتُعاد تحميلها عند الحدود في سيارة ثانية. وحين لا يمكن قيادة رحلة بأمان بشخص واحد ضمن الساعات المطلوبة، نقول ذلك عند التسعير ونُسعّرها وفقًا له بدل ترتيب وردية أطول بصمت.",
          },
        ],
      },
      {
        heading: { en: "Abu Dhabi, Sharjah and Al Ain", ar: "أبوظبي والشارقة والعين" },
        paragraphs: [
          {
            en: "All three are reached on this same road and all three are quoted from the same enquiry. Abu Dhabi is the shorter day because it comes first; Sharjah is slightly longer than Dubai. Name the city in your message and the price reflects it.",
            ar: "الثلاث تُبلغ على الطريق نفسه وتُسعَّر من الاستفسار نفسه. فأبوظبي يوم أقصر لأنها تأتي أولًا؛ والشارقة أطول قليلًا من دبي. اذكر المدينة في رسالتك وينعكس ذلك في السعر.",
          },
        ],
      },
      {
        heading: { en: "Coming back", ar: "العودة" },
        paragraphs: [
          {
            en: "Dubai to Riyadh is priced the same and has its own page. Ask for both directions in one message if you need a return — on a cross-border route it is easier to plan one vehicle around a pair of dates than to match two requests made separately.",
            ar: "من دبي إلى الرياض بالسعر نفسه وله صفحته. واطلب الاتجاهين في رسالة واحدة إن احتجت ذهابًا وإيابًا — ففي مسار عابر للحدود يسهل التخطيط لمركبة واحدة حول تاريخين أكثر من المواءمة بين طلبين منفصلين.",
          },
        ],
      },
    ],
  },

  faqHeading: {
    en: "Riyadh to Dubai by road: common questions",
    ar: "من الرياض إلى دبي برًّا: أسئلة شائعة",
  },

  faqs: [
    {
      question: {
        en: "How much is a private car from Riyadh to Dubai?",
        ar: "كم سعر سيارة خاصة من الرياض إلى دبي؟",
      },
      answer: {
        en: "Starting prices one way are 3,500 SAR for a sedan, 3,800 SAR for a mid-size SUV and 4,500 SAR for a full-size SUV. A van is quoted per journey rather than from the list. The price is per vehicle rather than per passenger, so a family pays once. These are starting prices and can be discussed; the confirmed figure is sent to you in writing against your two addresses and your date before anything is booked.",
        ar: "أسعار الاتجاه الواحد تبدأ من 3,500 ريال لسيدان، و3,800 ريال لدفع رباعي متوسط، و4,500 ريال لدفع رباعي كبير. أما الڤان فيُسعَّر لكل رحلة لا من القائمة. والسعر للمركبة لا للراكب، فالعائلة تدفع مرة واحدة. وهذه أسعار تبدأ منها وقابلة للنقاش؛ والرقم المعتمد يُرسَل إليك مكتوبًا مقابل عنوانيك وتاريخك قبل أي حجز.",
      },
    },
    {
      question: {
        en: "How long does the drive from Riyadh to Dubai take?",
        ar: "كم تستغرق الرحلة من الرياض إلى دبي؟",
      },
      answer: {
        en: "About ten to ten and a half hours of driving for roughly 1,000 to 1,060 km, plus the border. We deliberately do not add the two together into a door-to-door total, because the time spent at the crossing is not something we control or can predict. Any total you are quoted for this route by anyone includes a guess about the border.",
        ar: "نحو عشر ساعات إلى عشر ونصف من القيادة لمسافة 1,000 إلى 1,060 كم تقريبًا، إضافة إلى المعبر. ونحن نتعمّد عدم جمع الرقمين في زمن إجمالي من الباب إلى الباب، لأن الوقت الذي يُقضى في المعبر ليس مما نتحكم فيه أو نستطيع توقعه. وأي زمن إجمالي يُعرض عليك لهذا المسار من أي جهة يتضمن تخمينًا عن الحدود.",
      },
    },
    {
      question: {
        en: "Which border crossing does the Riyadh to Dubai route use?",
        ar: "أي منفذ حدودي يسلكه مسار الرياض إلى دبي؟",
      },
      answer: {
        en: "Al Batha on the Saudi side and Ghuwaifat on the Emirati side. It is the only land crossing between Saudi Arabia and the UAE, so this is a statement of fact rather than a preference — there is no second gate to choose, and anyone offering you a faster alternative route by road is describing something that does not exist.",
        ar: "البطحاء على الجانب السعودي والغويفات على الجانب الإماراتي. وهو المنفذ البري الوحيد بين السعودية والإمارات، فهذا تقرير لواقع لا تفضيل — إذ لا بوابة ثانية يُختار بينها، ومن يعرض عليك مسارًا بريًّا بديلًا أسرع فهو يصف شيئًا غير موجود.",
      },
    },
    {
      question: {
        en: "How long does the border take on the Dubai run?",
        ar: "كم تستغرق إجراءات الحدود في رحلة دبي؟",
      },
      answer: {
        en: "We do not publish a figure, because it is not ours to promise. Processing at Al Batha depends on the day, the season, how busy the post is, and the vehicle and nationalities travelling. We plan the driving either side of it and we hold the car and driver throughout; the post itself belongs to the authorities on both sides, and they are the place to ask.",
        ar: "لا ننشر رقمًا، لأن ذلك ليس مما نملك الوعد به. فالإجراءات في البطحاء تتوقف على اليوم والموسم وازدحام المنفذ ونوع المركبة وجنسيات المسافرين. ونحن نخطّط للقيادة على جانبيه ونحتفظ بالسيارة والسائق طوال الوقت؛ أما المنفذ فيعود إلى الجهات الرسمية على الجانبين، وهي مرجع السؤال.",
      },
    },
    {
      question: {
        en: "Do you arrange the visa or tell us what documents we need?",
        ar: "هل ترتّبون التأشيرة أو تخبروننا بالوثائق المطلوبة؟",
      },
      answer: {
        en: "No. We are a road transport operator, not an immigration adviser. Travel documents, visas and entry permission are the traveller's responsibility and the authorities' decision, and the requirements differ by nationality and change over time. Confirm what applies to you with the Saudi and Emirati authorities or your embassy before you book a car around a particular date.",
        ar: "لا. نحن مشغّل نقل بري لا مستشار هجرة. ووثائق السفر والتأشيرات وإذن الدخول مسؤولية المسافر وقرار الجهات الرسمية، والمتطلبات تختلف بالجنسية وتتغير مع الوقت. فتحقق مما ينطبق عليك لدى الجهات السعودية والإماراتية أو سفارتك قبل حجز سيارة حول تاريخ بعينه.",
      },
    },
    {
      question: {
        en: "Does the same car continue into the UAE, or do we change at the border?",
        ar: "هل تكمل السيارة نفسها إلى الإمارات أم نغيّرها عند الحدود؟",
      },
      answer: {
        en: "On this route the same vehicle and driver continue through, so your luggage is not unloaded and reloaded at the post. That is not universal across every cross-border route we run — the Tabuk to Amman road is priced with a change of car for the sedan, for instance — so it is always worth confirming in the quotation rather than assuming.",
        ar: "في هذا المسار تكمل المركبة نفسها والسائق نفسه، فلا تُفرَّغ أمتعتك وتُعاد تحميلها عند المنفذ. وهذا ليس عامًّا في كل مساراتنا العابرة للحدود — فطريق تبوك إلى عمّان مثلًا يُسعَّر بتغيير السيارة في فئة السيدان — ولذا يُستحسن دائمًا تأكيد الأمر في عرض السعر لا افتراضه.",
      },
    },
    {
      question: {
        en: "Can you drop us in Abu Dhabi or Sharjah instead?",
        ar: "هل يمكنكم إنزالنا في أبوظبي أو الشارقة بدلًا من ذلك؟",
      },
      answer: {
        en: "Yes. Abu Dhabi sits on the road before Dubai, so it is the shorter day of the two rather than a detour; Sharjah is a little beyond Dubai. Al Ain is also reachable on the same journey. Name the emirate and the district in your enquiry and the quotation is worked against that address rather than against the city name.",
        ar: "نعم. فأبوظبي تقع على الطريق قبل دبي، أي إنها اليوم الأقصر بينهما لا انعطافًا عنها؛ والشارقة أبعد قليلًا من دبي. والعين أيضًا في متناول الرحلة نفسها. اذكر الإمارة والمنطقة في استفسارك ويُحسب عرض السعر على ذلك العنوان لا على اسم المدينة.",
      },
    },
  ],

  related: [
    {
      routeKey: "flightCancellation",
      label: { en: "Flight cancelled?", ar: "أُلغيت رحلتك؟" },
      note: {
        en: "Every journey we run, laid out by driving hours, and which ones are worth the road.",
        ar: "كل رحلة نسيّرها مرتّبةً بساعات القيادة، وأيّها يستحق الطريق.",
      },
    },
    {
      routeKey: "dammamToDubai",
      label: { en: "Dammam to Dubai", ar: "الدمام إلى دبي" },
      note: {
        en: "Two hours shorter from the Eastern Province, and priced differently each way.",
        ar: "أقصر بساعتين من المنطقة الشرقية، ومسعَّر باختلاف الاتجاه.",
      },
    },
    {
      routeKey: "dubaiToRiyadh",
      label: { en: "Dubai to Riyadh", ar: "من دبي إلى الرياض" },
      note: {
        en: "The same road and the same crossing westbound, priced identically, with its own page.",
        ar: "الطريق نفسه والمعبر نفسه غربًا، بالسعر ذاته، وله صفحته.",
      },
    },
    {
      routeKey: "saudiToUae",
      label: { en: "Saudi Arabia to the UAE", ar: "من السعودية إلى الإمارات" },
      note: {
        en: "The country page: every Saudi origin, the Al Batha crossing in full, and the other Emirati cities.",
        ar: "صفحة الدولة: كل نقاط الانطلاق السعودية، ومنفذ البطحاء بالتفصيل، وبقية المدن الإماراتية.",
      },
    },
    {
      routeKey: "crossBorderTransfers",
      label: { en: "All cross-border transfers", ar: "كل الرحلات عبر الحدود" },
      note: {
        en: "Bahrain, Qatar, Kuwait, Oman and Jordan, and how a crossing changes the way a journey is planned.",
        ar: "البحرين وقطر والكويت وعُمان والأردن، وكيف يغيّر المعبر طريقة التخطيط للرحلة.",
      },
    },
    {
      routeKey: "riyadhToKuwait",
      label: { en: "Riyadh to Kuwait", ar: "الرياض إلى الكويت" },
      note: {
        en: "A shorter crossing from the same city: 680–715 km north-east rather than a thousand to the Emirates.",
        ar: "عبور أقصر من المدينة نفسها: 680–715 كم شمالًا شرقًا بدل ألف كيلومتر إلى الإمارات.",
      },
    },
    {
      routeKey: "riyadhToJeddah",
      label: { en: "Riyadh to Jeddah", ar: "الرياض إلى جدة" },
      note: {
        en: "The long run the other way, inside the Kingdom and without a border in it.",
        ar: "الرحلة الطويلة في الاتجاه الآخر، داخل المملكة وبلا معبر.",
      },
    },
    {
      routeKey: "riyadh",
      label: { en: "Riyadh transfers", ar: "خدمات النقل في الرياض" },
      note: {
        en: "Where this journey starts: airport, hotel and intercity journeys in the capital.",
        ar: "حيث تبدأ هذه الرحلة: رحلات المطار والفنادق وبين المدن في العاصمة.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "One car, one crossing", ar: "سيارة واحدة، معبر واحد" },
    heading: {
      en: "Plan the road to Dubai",
      ar: "خطّط الطريق إلى دبي",
    },
    body: {
      en: "Send your Riyadh address, your Dubai address and the date. We reply with the price for your vehicle and a departure time that leaves the border room to be slow — by WhatsApp if that is quicker.",
      ar: "أرسل عنوانك في الرياض وعنوانك في دبي والتاريخ. ونرد بسعر مركبتك ووقت انطلاق يترك للمعبر متسعًا إن تأخر — عبر واتساب إن كان ذلك أسرع.",
    },
    button: { en: "Request a quotation", ar: "اطلب عرض سعر" },
  },
};
