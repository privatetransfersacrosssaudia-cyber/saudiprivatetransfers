import type { QassimPage } from "@/lib/content/qassim/types";

/**
 * Qassim back to Riyadh.
 *
 * ## Why this is not the outbound page reversed
 *
 * Going up, the open question is *where in Qassim* — so that page is a board
 * of six towns. Coming back there is only one destination, and the open
 * questions move to the other end of the day: **finding you**, and **what
 * time you have to be in Riyadh**.
 *
 * So the two signature blocks invert rather than mirror. The board of
 * destinations becomes a board of *arrivals* — the airport, a morning
 * appointment, an onward journey — because on the return leg the deadline is
 * in Riyadh and it is the thing that sets the departure. And the regional
 * calendar, which belongs to the outbound page, is replaced by the one thing
 * that genuinely differs on the way home: the load.
 *
 * Nothing here repeats the outbound page's harvest calendar, its town board
 * or its "which address" framing, and the two share no FAQ.
 *
 * ## Prices
 *
 * The rate card's Qassim row is marked both ways, so the same figures apply.
 * No return-specific premium is invented.
 */
export const qassimToRiyadh: QassimPage = {
  routeKey: "qassimToRiyadh",
  reverseRouteKey: "riyadhToQassim",

  heroImageKey: "route-highway65-north",
  boardImageKey: "buraydah-grand-mosque",
  seasonImageKey: "buraydah-date-market",
  roadImageKey: "dest-buraydah",

  from: { en: "Qassim", ar: "القصيم" },
  to: { en: "Riyadh", ar: "الرياض" },

  seo: {
    // 51 characters.
    title: {
      en: "Qassim to Riyadh Private Transfer | From 600 SAR",
      ar: "نقل خاص من القصيم إلى الرياض | يبدأ من 600 ريال",
    },
    description: {
      en: "Private car from Buraydah, Unaizah, Ar Rass or anywhere in Qassim back to Riyadh — the airport, a morning appointment or your door. 345 km, about 3 hours 30 minutes, from 600 SAR.",
      ar: "سيارة خاصة من بريدة أو عنيزة أو الرس أو أي مكان في القصيم عائدًا إلى الرياض — المطار أو موعد صباحي أو باب بيتك. 345 كم، نحو 3 ساعات و30 دقيقة، من 600 ريال.",
    },
  },

  crumbLabel: { en: "Qassim to Riyadh", ar: "القصيم إلى الرياض" },

  hero: {
    eyebrow: { en: "Intercity · The road south", ar: "بين المدن · الطريق جنوبًا" },
    h1: {
      en: "Qassim to Riyadh by private car",
      ar: "من القصيم إلى الرياض بسيارة خاصة",
    },
    lead: {
      en: "The drive home is the same road and a different problem. Nobody needs directions to Riyadh — but somebody has to find you first, in a region where half the addresses are a farm gate, and you usually have something waiting at the other end.",
      ar: "رحلة العودة هي الطريق نفسه ومشكلة مختلفة. فلا أحد يحتاج إرشادات إلى الرياض — لكن على أحدهم أن يجدك أولًا، في منطقة نصف عناوينها بوابة مزرعة، وغالبًا ما ينتظرك شيء في الطرف الآخر.",
    },
    photoCaption: {
      en: "The Qassim–Riyadh expressway",
      ar: "طريق القصيم – الرياض السريع",
    },
  },

  rail: [
    { label: { en: "Distance", ar: "المسافة" }, value: { en: "345 km", ar: "345 كم" } },
    { label: { en: "Driving time", ar: "زمن القيادة" }, value: { en: "3 hrs 30 min", ar: "3 ساعات و30 د" } },
    { label: { en: "From", ar: "يبدأ من" }, value: { en: "600 SAR", ar: "600 ريال" } },
    { label: { en: "Pickup", ar: "نقطة الانطلاق" }, value: { en: "Any address", ar: "أي عنوان" } },
  ],

  rateKey: "riyadhQassim",

  fareHeading: { en: "What the drive home costs", ar: "كم تكلّف رحلة العودة" },
  fareLead: {
    en: "The same figures as the journey up — our rate card prices this pair both ways, and we do not add a premium for the direction. One price for the vehicle, whichever Qassim town you are leaving from.",
    ar: "الأرقام نفسها كرحلة الذهاب — فجدول أسعارنا يُسعّر هذا الزوج في الاتجاهين، ولا نضيف فرقًا للاتجاه. سعر واحد للمركبة، أيًّا كانت مدينة القصيم التي تغادر منها.",
  },
  vehicleNotes: [
    {
      en: "Two or three people travelling as light as they arrived. Fine if nothing has been added to the luggage.",
      ar: "شخصان أو ثلاثة يسافرون بخفة وصولهم نفسها. مناسب إن لم يُضَف شيء إلى الأمتعة.",
    },
    {
      en: "The usual choice coming back: a family, and room for what the family is carrying.",
      ar: "الخيار المعتاد في العودة: عائلة، ومتسع لما تحمله العائلة.",
    },
    {
      en: "Seven seats and a boot that is still a boot after the boxes go in. The honest answer for a loaded return.",
      ar: "سبعة مقاعد وصندوق يبقى صندوقًا بعد إدخال الصناديق. الجواب الصادق لعودة محمّلة.",
    },
    {
      en: "Quoted per journey rather than from a published figure. Worth asking about if you are a group and a load at once.",
      ar: "يُسعَّر لكل رحلة لا من رقم منشور. ويستحق السؤال عنه إن كنتم مجموعة وحمولة في آن.",
    },
  ],

  arrivals: {
    heading: { en: "What you are travelling back towards", ar: "إلى ماذا تعود" },
    lead: {
      en: "On the way up the question is which town. On the way back it is what time you have to be somewhere in Riyadh — because that, not the distance, is what sets your departure. These are the four we are asked to work backwards from.",
      ar: "في رحلة الذهاب السؤال أي مدينة. وفي العودة السؤال متى يجب أن تكون في مكان ما بالرياض — فهذا، لا المسافة، هو ما يحدد وقت انطلاقك. وهذه الأربعة هي ما يُطلب منا الحساب عكسيًّا انطلاقًا منه.",
    },
    items: [
      {
        title: { en: "A flight from King Khalid International", ar: "رحلة من مطار الملك خالد الدولي" },
        tag: { en: "The tightest of the four", ar: "الأضيق بين الأربعة" },
        body: {
          en: "The one arrival where the margin has to be generous rather than reasonable. Give us the flight time, not the time you would like to leave, and the departure is worked back from it with the airport's own check-in advice allowed for. Domestic and international want different margins, so say which.",
          ar: "الوجهة الوحيدة التي يجب أن يكون الهامش فيها سخيًّا لا معقولًا. أعطنا وقت الإقلاع لا الوقت الذي تود المغادرة فيه، ويُحسب الانطلاق عكسيًّا منه مع مراعاة إرشادات المطار بشأن إنهاء الإجراءات. والرحلات الداخلية والدولية تحتاج هوامش مختلفة، فاذكر أيّهما.",
        },
        routeKey: "riyadhAirport",
      },
      {
        title: { en: "A morning in the city", ar: "صباح في المدينة" },
        tag: { en: "Decides whether you leave the night before", ar: "يحدد هل تغادر الليلة السابقة" },
        body: {
          en: "An appointment, a hospital, a meeting or a first day of term. Three and a half hours of driving before a nine o'clock start means leaving Qassim in the dark, and for some people the better answer is to travel the previous evening instead. Tell us the appointment and we will say plainly which of the two we would do.",
          ar: "موعد أو مستشفى أو اجتماع أو أول يوم دراسي. فثلاث ساعات ونصف من القيادة قبل بداية التاسعة تعني مغادرة القصيم في الظلام، ولبعض الناس يكون الجواب الأفضل السفر مساء اليوم السابق. أخبرنا بالموعد ونقول لك بصراحة أيّ الخيارين كنا سنختار.",
        },
      },
      {
        title: { en: "Home, and nothing after it", ar: "البيت، ولا شيء بعده" },
        tag: { en: "The easiest to plan", ar: "الأسهل تخطيطًا" },
        body: {
          en: "No deadline at the far end, which makes this the booking where you should travel when it suits you rather than when the clock says. It is also the one where a longer stop on the way costs you nothing but time you were not using.",
          ar: "لا موعد نهائي في الطرف الآخر، ما يجعل هذا الحجز الذي ينبغي أن تسافر فيه حين يناسبك لا حين تقول الساعة. وهو أيضًا الحجز الذي لا يكلّفك فيه التوقف الأطول في الطريق سوى وقت لم تكن تستخدمه.",
        },
      },
      {
        title: { en: "Straight on somewhere else", ar: "مواصلة إلى مكان آخر" },
        tag: { en: "Quote both legs together", ar: "سعّر المرحلتين معًا" },
        body: {
          en: "Riyadh is a junction as often as it is a destination, and a fair number of these journeys do not stop there — Jeddah, Makkah, Dammam. If the capital is a waypoint rather than the end, say so at the enquiry: the two legs priced together are a different conversation from two bookings made a week apart.",
          ar: "الرياض نقطة التقاء بقدر ما هي وجهة، وعدد لا بأس به من هذه الرحلات لا يتوقف عندها — جدة أو مكة أو الدمام. وإن كانت العاصمة محطة عبور لا نهاية، فاذكر ذلك عند الاستفسار: فتسعير المرحلتين معًا حديث مختلف عن حجزين بينهما أسبوع.",
        },
        routeKey: "riyadh",
      },
    ],
    footnote: {
      en: "We plan backwards from whichever of these applies to you. What we will not do is publish an arrival time — traffic entering Riyadh is nobody's to promise, and a margin you were told about in advance is worth more than a number that turns out to be wrong.",
      ar: "نخطط عكسيًّا انطلاقًا من أيّ من هذه ينطبق عليك. وما لن نفعله هو نشر وقت وصول — فحركة الدخول إلى الرياض ليست ملك أحد ليعد بها، والهامش الذي أُخبرت به مسبقًا أثمن من رقم يتبين أنه خاطئ.",
    },
  },

  shape: {
    heading: { en: "Collecting you is the harder half", ar: "استقبالك هو النصف الأصعب" },
    lead: {
      en: "Delivering someone to Riyadh is straightforward. Finding them in Qassim at six in the morning is not, and almost every return journey that goes wrong goes wrong in the first twenty minutes rather than on the road.",
      ar: "إيصال شخص إلى الرياض أمر مباشر. أما إيجاده في القصيم في السادسة صباحًا فليس كذلك، وتكاد كل رحلة عودة تسوء أن تسوء في العشرين دقيقة الأولى لا على الطريق.",
    },
    rows: [
      {
        marker: { en: "The address", ar: "العنوان" },
        title: { en: "A name is not a location", ar: "الاسم ليس موقعًا" },
        body: {
          en: "Farms, rest houses and family homes across the region frequently have no address a map resolves, and the name you know it by is often one the driver has never heard. A dropped pin removes the entire problem in one message. If the pin is for a gate rather than a building, say which gate — large properties have more than one and they are not always on the same road.",
          ar: "كثير من المزارع والاستراحات وبيوت العائلات في المنطقة لا عنوان لها تجده الخريطة، والاسم الذي تعرفها به غالبًا لم يسمعه السائق قط. والموقع المحدد يزيل المشكلة كلها برسالة واحدة. وإن كان الموقع لبوابة لا لمبنى فاذكر أي بوابة — فالعقارات الكبيرة لها أكثر من بوابة وليست دائمًا على الطريق نفسه.",
        },
      },
      {
        marker: { en: "The hour", ar: "الساعة" },
        title: { en: "Early departures are the norm here", ar: "الانطلاق المبكر هو القاعدة هنا" },
        body: {
          en: "Because the deadline is usually in Riyadh, a large share of these pickups are before dawn. That is ordinary and we plan for it — but it is also when an unclear address costs the most, because there is nobody about to ask and nothing open. Confirm the location the evening before rather than on the morning itself.",
          ar: "لأن الموعد النهائي يكون عادةً في الرياض، فإن حصة كبيرة من هذه الاستقبالات قبل الفجر. وهذا أمر معتاد ونخطط له — لكنه أيضًا الوقت الذي يكلّف فيه العنوان غير الواضح أكثر ما يكلّف، إذ لا أحد حولك لتسأله ولا شيء مفتوح. فأكّد الموقع مساء اليوم السابق لا في الصباح نفسه.",
        },
      },
      {
        marker: { en: "The party", ar: "المجموعة" },
        title: { en: "Everyone in one place, or say so", ar: "الجميع في مكان واحد، أو اذكر غير ذلك" },
        body: {
          en: "Families who spread across two or three houses while they were in Qassim often expect to be collected from all of them. That is perfectly doable and it is a different journey from one pickup — more time, possibly more vehicle. Give the addresses in the enquiry and it is priced as what it is.",
          ar: "العائلات التي تتوزع على بيتين أو ثلاثة أثناء وجودها في القصيم تتوقع غالبًا أن تُقلّ من جميعها. وهذا ممكن تمامًا وهو رحلة مختلفة عن استقبال واحد — وقت أطول، وربما مركبة أكبر. أعطِ العناوين في الاستفسار فيُسعَّر على حقيقته.",
        },
      },
    ],
  },

  load: {
    heading: { en: "What you are bringing back", ar: "ما الذي تعود به" },
    lead: {
      en: "This is the one difference between the two directions that nobody plans for, and it is the commonest reason a return booking needs a bigger vehicle than the journey up did.",
      ar: "هذا هو الفرق الوحيد بين الاتجاهين الذي لا يخطط له أحد، وهو السبب الأشيع في حاجة حجز العودة إلى مركبة أكبر مما احتاجته رحلة الذهاب.",
    },
    paragraphs: [
      {
        en: "People leave Qassim with more than they arrived with. Boxes of dates are the obvious one and they are heavier than they look; beyond those it is produce, gifts, things collected from family, and in season a quantity that genuinely does not fit in a sedan boot alongside four suitcases. A car that was comfortable on the way up can be the wrong car on the way back, and finding that out at the gate helps nobody.",
        ar: "يغادر الناس القصيم بأكثر مما وصلوا به. صناديق التمر هي الأوضح وهي أثقل مما تبدو؛ وبعدها محاصيل وهدايا وأشياء تُجمع من الأهل، وفي الموسم كمية لا تتسع فعلًا في صندوق سيدان إلى جانب أربع حقائب. والسيارة التي كانت مريحة في الذهاب قد تكون الخطأ في العودة، واكتشاف ذلك عند البوابة لا ينفع أحدًا.",
      },
      {
        en: "The fix costs nothing: when you ask for a price, say roughly what is travelling with you as well as who. Four people and four cases is a sentence; four people, four cases and six boxes is a different sentence and a different quote. We would far rather send a larger vehicle you expected than argue about a boot you cannot close.",
        ar: "والحل لا يكلّف شيئًا: حين تطلب سعرًا، اذكر تقريبًا ما سيسافر معك إضافةً إلى من سيسافر. فأربعة أشخاص وأربع حقائب جملة؛ وأربعة أشخاص وأربع حقائب وستة صناديق جملة أخرى وعرض سعر آخر. ونحن نفضّل كثيرًا أن نرسل مركبة أكبر كنت تتوقعها على أن نتجادل حول صندوق لا يُغلق.",
      },
    ],
    note: {
      en: "We publish no weight or volume limit, because we do not have one to publish. What we can tell you is which vehicle fits what you describe — so describe it, and we will answer rather than guess.",
      ar: "لا ننشر حدًّا للوزن أو الحجم، لأنه ليس لدينا حدٌّ لننشره. وما يمكننا قوله هو أي مركبة تتسع لما تصفه — فصِف ذلك، ونجيب بدل أن نخمّن.",
    },
  },

  guide: {
    heading: { en: "Before you head back", ar: "قبل أن تعود" },
    lead: {
      en: "The outbound page has a list for getting to Qassim. This is the other one — the things that decide whether the journey home starts on time, written from the returns we are actually asked to make.",
      ar: "لصفحة الذهاب قائمة للوصول إلى القصيم. وهذه هي الأخرى — الأمور التي تحدد هل تبدأ رحلة العودة في وقتها، مكتوبة من رحلات العودة التي يُطلب منا تنفيذها فعلًا.",
    },
    columns: [
      {
        title: { en: "Send with your enquiry", ar: "أرسله مع استفسارك" },
        rows: [
          {
            item: { en: "A pin for the pickup", ar: "موقع محدد لنقطة الانطلاق" },
            detail: {
              en: "Not the town, not the district, and not the name of the farm. The location itself, and the gate if there is more than one.",
              ar: "لا اسم المدينة ولا الحي ولا اسم المزرعة. بل الموقع نفسه، والبوابة إن كان هناك أكثر من واحدة.",
            },
          },
          {
            item: { en: "What is waiting in Riyadh", ar: "ما الذي ينتظرك في الرياض" },
            detail: {
              en: "A flight time, an appointment, or nothing at all. This is the single fact that sets the departure, and without it we are guessing on your behalf.",
              ar: "وقت إقلاع أو موعد أو لا شيء على الإطلاق. فهذه هي الحقيقة الوحيدة التي تحدد وقت الانطلاق، وبدونها نخمّن نيابةً عنك.",
            },
          },
          {
            item: { en: "The load, not just the party", ar: "الحمولة، لا عدد المسافرين فقط" },
            detail: {
              en: "How many cases and roughly how many boxes. It changes the vehicle more often on this leg than on any other we run.",
              ar: "كم حقيبة وكم صندوقًا تقريبًا. فهذا يغيّر المركبة في هذه المرحلة أكثر من أي مرحلة أخرى نشغّلها.",
            },
          },
          {
            item: { en: "Every pickup address", ar: "كل عناوين الاستقبال" },
            detail: {
              en: "If the party is spread across more than one house, all of them — collected in one run and priced as one journey.",
              ar: "إن كانت المجموعة موزعة على أكثر من بيت، فكلها — تُجمع في جولة واحدة وتُسعَّر كرحلة واحدة.",
            },
          },
        ],
      },
      {
        title: { en: "Settle the night before", ar: "احسمه الليلة السابقة" },
        rows: [
          {
            item: { en: "Confirm the location while people are awake", ar: "أكّد الموقع والناس مستيقظون" },
            detail: {
              en: "A pre-dawn pickup is no time to discover the pin was for the wrong gate. Check it the evening before, when somebody can still answer a phone.",
              ar: "الاستقبال قبل الفجر ليس وقتًا لاكتشاف أن الموقع كان لبوابة خاطئة. تحقق منه مساء اليوم السابق، حين لا يزال بإمكان أحد الرد على الهاتف.",
            },
          },
          {
            item: { en: "Load the night before if you can", ar: "حمّل الليلة السابقة إن أمكن" },
            detail: {
              en: "Boxes that go in at departure time are boxes that delay departure. Anything that can be by the door already should be.",
              ar: "الصناديق التي تُدخَل وقت الانطلاق هي صناديق تؤخّر الانطلاق. وكل ما يمكن أن يكون عند الباب مسبقًا فليكن كذلك.",
            },
          },
          {
            item: { en: "Decide on the stop", ar: "احسم أمر الاستراحة" },
            detail: {
              en: "There is a natural break roughly halfway with fuel, food and prayer facilities. Knowing in advance whether you want it keeps the arithmetic honest.",
              ar: "هناك استراحة طبيعية في منتصف الطريق تقريبًا فيها وقود وطعام ومصلى. ومعرفة رغبتك فيها مسبقًا تُبقي الحساب صادقًا.",
            },
          },
          {
            item: { en: "Have the price in writing", ar: "احتفظ بالسعر مكتوبًا" },
            detail: {
              en: "Agreed before the day, including the waiting and any extra pickups, so the morning is about leaving rather than about money.",
              ar: "متفقًا عليه قبل اليوم، شاملًا الانتظار وأي استقبالات إضافية، ليكون الصباح عن المغادرة لا عن المال.",
            },
          },
        ],
      },
    ],
  },

  faqHeading: {
    en: "Driving back to Riyadh: what people ask",
    ar: "العودة إلى الرياض: ما يسأل عنه الناس",
  },

  faqs: [
    {
      question: {
        en: "Can you collect me before dawn for a morning flight from Riyadh?",
        ar: "هل يمكنكم استقبالي قبل الفجر لرحلة صباحية من الرياض؟",
      },
      answer: {
        en: "Yes, and it is one of the most common bookings on this leg. Send the flight time rather than the time you would like to leave, and whether it is domestic or international, and we work the departure back from it with a margin for the road and for check-in. We will not promise an arrival time at the terminal — traffic coming into Riyadh is not ours to guarantee — but we will tell you in advance what margin we have allowed, so you can say whether it is enough for you.",
        ar: "نعم، وهو من أكثر الحجوزات شيوعًا في هذه المرحلة. أرسل وقت الإقلاع لا الوقت الذي تود المغادرة فيه، وهل الرحلة داخلية أم دولية، ونحسب وقت الانطلاق عكسيًّا منه مع هامش للطريق ولإنهاء الإجراءات. ولن نعد بوقت وصول إلى الصالة — فحركة الدخول إلى الرياض ليست مما نضمنه — لكننا سنخبرك مسبقًا بالهامش الذي تركناه، لتقول أنت هل يكفيك.",
      },
    },
    {
      question: {
        en: "How do I give a pickup address for a farm or rest house?",
        ar: "كيف أعطي عنوان استقبال لمزرعة أو استراحة؟",
      },
      answer: {
        en: "Send a dropped location rather than a name or a description. A great many properties across Qassim sit off turnings with no sign and no address a map will resolve, and the name the family uses for a place is rarely one a driver would recognise. If the property has more than one gate, say which — they are often on different roads. Confirming the pin the evening before rather than on the morning is the single thing that prevents most delays on this leg.",
        ar: "أرسل موقعًا محددًا لا اسمًا ولا وصفًا. فكثير جدًا من العقارات في القصيم تقع خلف منعطفات بلا لافتة وبلا عنوان تجده الخريطة، والاسم الذي تستخدمه العائلة للمكان نادرًا ما يعرفه سائق. وإن كان للعقار أكثر من بوابة فاذكر أيّها — فهي غالبًا على طرق مختلفة. وتأكيد الموقع مساء اليوم السابق بدل الصباح هو الأمر الأوحد الذي يمنع معظم التأخير في هذه المرحلة.",
      },
    },
    {
      question: {
        en: "I am bringing back boxes of dates. Does that change the vehicle?",
        ar: "سأعود بصناديق تمر. هل يغيّر ذلك المركبة؟",
      },
      answer: {
        en: "Often, yes, and it is the most frequent reason a return booking needs a larger car than the journey up did. Boxes of dates are heavy and take real space, and a sedan boot that held four suitcases comfortably will not also hold six boxes. Tell us roughly how many when you ask for the price and we will say which vehicle fits. We publish no weight or volume limit because we do not have one to publish — but we would much rather send a bigger vehicle you were expecting than arrive with one that cannot take the load.",
        ar: "غالبًا نعم، وهو السبب الأكثر تكرارًا في حاجة حجز العودة إلى سيارة أكبر مما احتاجته رحلة الذهاب. فصناديق التمر ثقيلة وتأخذ حيزًا حقيقيًا، وصندوق سيدان استوعب أربع حقائب بأريحية لن يستوعب معها ستة صناديق. أخبرنا بعددها تقريبًا حين تطلب السعر ونقول لك أي مركبة تتسع. ولا ننشر حدًّا للوزن أو الحجم لأنه ليس لدينا حدٌّ لننشره — لكننا نفضّل كثيرًا أن نرسل مركبة أكبر كنت تتوقعها على أن نصل بواحدة لا تحمل الحمولة.",
      },
    },
    {
      question: {
        en: "Can you pick up from more than one house in Qassim on the way out?",
        ar: "هل يمكنكم الاستقبال من أكثر من بيت في القصيم عند الخروج؟",
      },
      answer: {
        en: "Yes. Families who have spread across two or three houses during the visit usually want collecting from all of them, and it is a normal shape for this booking rather than an awkward one. It does take longer than a single pickup and it may need a larger vehicle, so give every address in the enquiry and it is priced as one journey with those stops in it. Added on the morning itself it becomes a conversation nobody wants at that hour.",
        ar: "نعم. فالعائلات التي توزعت على بيتين أو ثلاثة أثناء الزيارة تريد عادةً أن تُقلّ من جميعها، وهو شكل معتاد لهذا الحجز لا شكل محرج. لكنه يستغرق وقتًا أطول من استقبال واحد وقد يحتاج مركبة أكبر، فأعطِ كل العناوين في الاستفسار ويُسعَّر كرحلة واحدة تتضمن تلك التوقفات. أما إضافته في الصباح نفسه فيصير حديثًا لا يريده أحد في تلك الساعة.",
      },
    },
    {
      question: {
        en: "Is it better to leave Qassim the evening before an early commitment?",
        ar: "هل الأفضل مغادرة القصيم مساء اليوم السابق لالتزام مبكر؟",
      },
      answer: {
        en: "Sometimes, and we will say so rather than just take the booking. Three and a half hours of driving before a nine o'clock start in Riyadh means leaving in the dark and arriving with no room for anything going wrong. For a hospital appointment or a flight before mid-morning, travelling the previous evening and sleeping in Riyadh is frequently the calmer plan. Tell us what the commitment is and we will give you our honest view of which we would choose.",
        ar: "أحيانًا، وسنقول ذلك بدل أن نأخذ الحجز فحسب. فثلاث ساعات ونصف من القيادة قبل بداية التاسعة في الرياض تعني المغادرة في الظلام والوصول دون متسع لأي خلل. ولموعد في مستشفى أو رحلة قبل منتصف الصباح، يكون السفر مساء اليوم السابق والمبيت في الرياض هو الخطة الأهدأ غالبًا. أخبرنا بما هو الالتزام ونعطيك رأينا الصادق فيما كنا سنختاره.",
      },
    },
    {
      question: {
        en: "Can the journey continue past Riyadh to Jeddah or Dammam?",
        ar: "هل يمكن أن تستمر الرحلة بعد الرياض إلى جدة أو الدمام؟",
      },
      answer: {
        en: "Yes, and if that is the plan it is worth saying at the first enquiry rather than booking the second leg later. Riyadh is a junction as often as a destination on this route, and two legs quoted together are a different arrangement — and usually a tidier one — than two separate bookings made days apart. Tell us the whole journey and we price the whole journey.",
        ar: "نعم، وإن كانت تلك هي الخطة فيستحق ذكرها في الاستفسار الأول بدل حجز المرحلة الثانية لاحقًا. فالرياض نقطة التقاء بقدر ما هي وجهة على هذا المسار، وتسعير مرحلتين معًا ترتيب مختلف — وأكثر ترتيبًا عادةً — عن حجزين منفصلين بينهما أيام. أخبرنا بالرحلة كاملة ونُسعّر الرحلة كاملة.",
      },
    },
    {
      question: {
        en: "Does the drive back cost more than the drive up?",
        ar: "هل تكلّف رحلة العودة أكثر من رحلة الذهاب؟",
      },
      answer: {
        en: "No. Our rate card prices this pair both ways and the starting figures are identical in each direction, so there is no premium for travelling south rather than north. What can move the price is the journey itself rather than its direction — a larger vehicle for the load, more than one pickup address, a rural collection, or a pre-dawn departure combined with onward travel. All of those are quoted before you book, in writing.",
        ar: "لا. فجدول أسعارنا يُسعّر هذا الزوج في الاتجاهين وأرقام البداية متطابقة في كل اتجاه، فلا فرق سعري للسفر جنوبًا بدل شمالًا. وما قد يحرّك السعر هو الرحلة نفسها لا اتجاهها — مركبة أكبر للحمولة، أو أكثر من عنوان استقبال، أو استقبال ريفي، أو انطلاق قبل الفجر مع سفر لاحق. وكل ذلك يُسعَّر قبل الحجز، كتابةً.",
      },
    },
  ],

  related: [
    {
      routeKey: "riyadhToQassim",
      label: { en: "Riyadh to Qassim", ar: "الرياض إلى القصيم" },
      note: {
        en: "The journey up, with the region's six towns and the calendar that changes the drive.",
        ar: "رحلة الذهاب، مع مدن المنطقة الست والتقويم الذي يغيّر الرحلة.",
      },
    },
    {
      routeKey: "riyadhAirport",
      label: { en: "Riyadh airport transfers", ar: "توصيل مطار الرياض" },
      note: {
        en: "King Khalid International, if the drive back is really a drive to a departure gate.",
        ar: "مطار الملك خالد الدولي، إن كانت العودة في حقيقتها رحلة إلى بوابة مغادرة.",
      },
    },
    {
      routeKey: "riyadh",
      label: { en: "All Riyadh transfers", ar: "جميع خدمات النقل في الرياض" },
      note: {
        en: "Once you are back: the airport, hotels and onward journeys out of the capital.",
        ar: "بعد عودتك: المطار والفنادق والرحلات المنطلقة من العاصمة.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "Plan it backwards", ar: "خطّط لها عكسيًّا" },
    heading: {
      en: "Tell us what time you need to be in Riyadh",
      ar: "أخبرنا متى يجب أن تكون في الرياض",
    },
    body: {
      en: "Send the pickup location as a pin, what is waiting for you at the other end, how many are travelling and roughly what is travelling with them. We reply with a written price and a departure time worked back from your deadline.",
      ar: "أرسل موقع الاستقبال محددًا، وما ينتظرك في الطرف الآخر، وعدد المسافرين وما يسافر معهم تقريبًا. ونرد بسعر مكتوب ووقت انطلاق محسوب عكسيًّا من موعدك النهائي.",
    },
    button: { en: "Get a return quote", ar: "اطلب سعر رحلة العودة" },
  },
};
