import type { LongHaulPage } from "@/lib/content/long-haul/types";


/**
 * Riyadh to Jeddah — westbound.
 *
 * Intent: someone who has decided to do this by road and wants the price and
 * the shape of the day before they enquire. The fare table answers first; the
 * drive is described second.
 *
 * This page and its eastbound pair share a shell and nothing else. The
 * milestones here run 0 → 950 and the plateau is a descent; eastbound they
 * run the other way and it is a climb. No FAQ appears on both pages.
 *
 * Distance and duration figures are approximations from public route data and
 * are labelled as such. Fares come from the file noted in fares.ts. Nothing
 * here claims a guaranteed arrival time, a specific car or a licence.
 */
export const riyadhToJeddah: LongHaulPage = {
  routeKey: "riyadhToJeddah",
  reverseRouteKey: "jeddahToRiyadh",
  imageKey: "dest-jeddah",
  midImageKey: "dest-riyadh",
  roadImageKey: "route-highway40-west",

  from: { en: "Riyadh", ar: "الرياض" },
  to: { en: "Jeddah", ar: "جدة" },
  distanceLabel: { en: "950 km", ar: "950 كم" },
  durationLabel: { en: "9.5–10.5 hrs", ar: "9.5–10.5 ساعة" },

  seo: {
    title: {
      en: "Riyadh to Jeddah Private Transfer | From 1,500 SAR",
      ar: "نقل خاص من الرياض إلى جدة | من 1,500 ريال",
    },
    description: {
      en: "Private sedan, SUV or van from Riyadh to Jeddah — 950 km and 9.5–10.5 hours on Highway 40. Starting prices from 1,500 SAR per vehicle, one way. Door to door, your own car, stops when you want them. Book on WhatsApp.",
      ar: "سيدان أو دفع رباعي أو ڤان خاص من الرياض إلى جدة — 950 كم و9.5–10.5 ساعة عبر طريق 40. أسعار تبدأ من 1,500 ريال للمركبة للاتجاه الواحد. من الباب إلى الباب وتوقف متى شئت. احجز عبر واتساب.",
    },
  },

  crumbLabel: { en: "Riyadh to Jeddah", ar: "الرياض إلى جدة" },

  hero: {
    eyebrow: { en: "Long-distance · Westbound", ar: "مسافات طويلة · غربًا" },
    h1: {
      en: "Riyadh to Jeddah private transfer",
      ar: "نقل خاص من الرياض إلى جدة",
    },
    lead: {
      en: "The longest journey most travellers make inside Saudi Arabia: roughly 950 km west across the Najd plateau to the Red Sea. One vehicle, one driver, and your luggage stays exactly where you put it.",
      ar: "أطول رحلة يقطعها معظم المسافرين داخل المملكة: نحو 950 كم غربًا عبر هضبة نجد حتى البحر الأحمر. سيارة واحدة وسائق واحد، وحقائبك تبقى تمامًا حيث وضعتها.",
    },
  },

  stats: [
    {
      label: { en: "Approximate distance", ar: "المسافة التقريبية" },
      value: { en: "950 km", ar: "950 كم" },
      note: {
        en: "Direct on Highway 40. Public route planners give between about 946 and 1,050 km depending on the start and end points used.",
        ar: "عبر طريق 40 مباشرة. تعطي أدوات تخطيط المسارات بين 946 و1,050 كم تقريبًا حسب نقطتي البداية والنهاية.",
      },
    },
    {
      label: { en: "Typical driving time", ar: "زمن القيادة المعتاد" },
      value: { en: "9.5–10.5 hours", ar: "9.5–10.5 ساعة" },
      note: {
        en: "Driving time. Allow longer in practice once breaks, fuel and traffic at both ends are counted.",
        ar: "زمن القيادة. واحسب أكثر من ذلك عمليًا بعد احتساب الاستراحات والوقود وازدحام الطرفين.",
      },
    },
    {
      label: { en: "Fares from", ar: "الأسعار تبدأ من" },
      value: { en: "1,500 SAR", ar: "1,500 ريال" },
      note: {
        en: "A starting price, one way, per vehicle rather than per seat. All four categories are below.",
        ar: "سعر يبدأ منه، للاتجاه الواحد وللمركبة لا للمقعد. والفئات الأربع كلها أدناه.",
      },
    },
    {
      label: { en: "Usual departure", ar: "وقت الانطلاق المعتاد" },
      value: { en: "Early morning", ar: "الصباح الباكر" },
      note: {
        en: "Most passengers leave Riyadh at first light so the drive finishes before dark. Night departures are possible and quoted the same way.",
        ar: "يغادر معظم الركاب الرياض مع أول الضوء لتنتهي الرحلة قبل حلول الظلام. والانطلاق ليلًا ممكن ويُسعّر بالطريقة نفسها.",
      },
    },
  ],

  fareLead: {
    en: "Four categories cover this road, and the price is for the vehicle rather than the seat — a family of six pays the van price once, not six times. Note that the van undercuts the full-size SUV by 500 SAR for the same seven seats. Pick the card that matches your party and your cases and you can ask about that exact vehicle on WhatsApp without filling in a form.",
    ar: "أربع فئات تغطي هذا الطريق، والسعر للمركبة لا للمقعد — فالعائلة المكونة من ستة أفراد تدفع سعر الڤان مرة واحدة لا ست مرات. ولاحظ أن الڤان أقل من الدفع الرباعي الكبير بـ500 ريال لسبعة المقاعد نفسها. اختر البطاقة التي تناسب مجموعتك وحقائبك ويمكنك السؤال عن تلك المركبة تحديدًا عبر واتساب دون تعبئة نموذج.",
  },
  rateKey: "riyadhJeddah",
  vehicleNotes: {
    sedan: {
      en: "Up to three travellers who are not moving much. The usual answer for a business trip in either direction, and the only category most solo passengers need.",
      ar: "حتى ثلاثة مسافرين بأمتعة محدودة. الخيار المعتاد لرحلة عمل في أي من الاتجاهين، والفئة الوحيدة التي يحتاجها معظم المسافرين منفردين.",
    },
    midSuv: {
      en: "Five seats and a higher ride. Two hundred riyals above the sedan, which is why a family of four or five usually takes it rather than squeezing into the car below.",
      ar: "خمسة مقاعد وجلسة أعلى. مئتا ريال فوق السيدان، ولهذا تختارها عادةً عائلة من أربعة أو خمسة بدل التزاحم في الفئة الأدنى.",
    },
    fullSuv: {
      en: "Seven seats with the luggage space actually behind them rather than between the knees. The category for a long day with full cases, and the most expensive on this road.",
      ar: "سبعة مقاعد مع مساحة أمتعة خلفها فعلًا لا بين الأقدام. الفئة المناسبة ليوم طويل بحقائب ممتلئة، وهي الأعلى سعرًا على هذا الطريق.",
    },
    van: {
      en: "Also seven seats, but a van shape — more room for bags and an easier step in. Five hundred riyals less than the full-size SUV, so it is the better value for a group whose priority is space rather than ride.",
      ar: "سبعة مقاعد أيضًا، لكن بهيكل ڤان — مساحة أكبر للحقائب وصعود أسهل. وأقل بخمسمئة ريال من الدفع الرباعي الكبير، فهو الأجدى لمجموعة همها المساحة لا نوع الجلسة.",
    },
  },
  noFareNote: {
    en: "We publish no fixed fare for this route. Send the two addresses and the date and a price comes back in writing.",
    ar: "لا ننشر سعرًا ثابتًا لهذا المسار. أرسل العنوانين والتاريخ ويصلك السعر مكتوبًا.",
  },

  overview: {
    heading: {
      en: "What the drive actually involves",
      ar: "ما الذي تتضمنه الرحلة فعليًا",
    },
    paragraphs: [
      {
        en: "Riyadh and Jeddah sit on opposite sides of the country — the capital inland on the Najd plateau, Jeddah on the Red Sea. Flying takes under two hours, so people who choose the road are usually doing it for a reason: a lot of luggage, a family travelling together, freight or equipment that will not go in a hold, a vehicle needed at the other end, or simply a preference for not being processed through two airports.",
        ar: "تقع الرياض وجدة على طرفي البلاد — العاصمة في الداخل على هضبة نجد، وجدة على البحر الأحمر. الطيران يستغرق أقل من ساعتين، لذا فمن يختار الطريق البري عادةً له سبب: حقائب كثيرة، أو عائلة تسافر معًا، أو أمتعة ومعدات لا تُشحن في مقصورة الطائرة، أو حاجة إلى سيارة عند الوصول، أو ببساطة تفضيل عدم المرور بإجراءات مطارين.",
      },
      {
        en: "The route runs almost entirely on Highway 40, a wide dual carriageway that crosses open desert for most of its length. It is a straightforward road rather than a difficult one, but it is long, and the stretches between towns are genuinely empty. That is the main reason this journey is better done with a driver than behind the wheel yourself after a working day.",
        ar: "يسير المسار بأكمله تقريبًا على طريق 40، وهو طريق مزدوج واسع يعبر الصحراء المفتوحة في معظم امتداده. طريق واضح لا صعب، لكنه طويل، والمسافات بين البلدات خالية فعلًا. وهذا السبب الرئيسي لتفضيل القيادة مع سائق بدلًا من أن تقودها بنفسك بعد يوم عمل.",
      },
      {
        en: "A private transfer here means the whole vehicle is yours for the day. There are no other passengers, no pickups along the way, and the schedule is the one you set — including how often you stop and for how long.",
        ar: "النقل الخاص هنا يعني أن السيارة كاملة لك طوال اليوم. لا ركاب آخرين، ولا توقف لالتقاط أحد في الطريق، والجدول هو ما تحدده أنت — بما في ذلك عدد مرات التوقف ومدتها.",
      },
    ],
  },

  flyOrDrive: {
    fly: {
      heading: { en: "Flying is faster. We will say so.", ar: "الطيران أسرع. ونقولها بصراحة." },
      body: {
        en: "Under two hours in the air against nine or ten on the road. If you are one person with a cabin bag and no reason to be anywhere in between, fly — we do not sell flights and have nothing to gain by talking you out of one.",
        ar: "أقل من ساعتين جوًّا مقابل تسع أو عشر ساعات برًّا. إن كنت مسافرًا بمفردك بحقيبة يد ولا سبب يستدعي التوقف في الطريق، فسافر جوًّا — نحن لا نبيع تذاكر طيران ولا مصلحة لنا في ثنيك عن ذلك.",
      },
    },
    drive: {
      heading: { en: "When the road wins", ar: "متى يتفوق الطريق البري" },
      body: {
        en: "The drive stops being the slow option the moment your luggage, your group size or your schedule stops fitting an aircraft.",
        ar: "يتوقف الطريق البري عن كونه الخيار الأبطأ لحظة تتجاوز أمتعتك أو حجم مجموعتك أو جدولك ما تتسع له الطائرة.",
      },
      points: [
        {
          en: "No baggage allowance and no excess fees — the limit is what the vehicle safely carries.",
          ar: "لا حد مسموح للأمتعة ولا رسوم وزن زائد — الحد هو ما تحمله السيارة بأمان.",
        },
        {
          en: "A party of six or seven travels on one fare instead of seven tickets.",
          ar: "مجموعة من ستة أو سبعة تسافر بسعر واحد بدل سبع تذاكر.",
        },
        {
          en: "Door to door: no check-in, no bag drop, no waiting at a carousel at the other end.",
          ar: "من الباب إلى الباب: لا تسجيل وصول ولا تسليم حقائب ولا انتظار عند سير الأمتعة.",
        },
        {
          en: "Prams, wheelchairs, equipment and awkward boxes travel in the same car as you.",
          ar: "عربات الأطفال والكراسي المتحركة والمعدات والصناديق غير المعتادة تسافر في السيارة نفسها معك.",
        },
      ],
    },
  },

  stages: {
    heading: { en: "The route, stage by stage", ar: "المسار مرحلة بمرحلة" },
    lead: {
      en: "Approximate positions along Highway 40, measured west from central Riyadh and rounded.",
      ar: "مواقع تقريبية على امتداد طريق 40، محسوبة غربًا من وسط الرياض ومقرّبة.",
    },
    items: [
      {
        name: { en: "Riyadh", ar: "الرياض" },
        km: 0,
        detail: {
          en: "Pickup from your address, hotel or King Khalid International Airport. The city's western exit onto Highway 40 is the slowest part of the whole journey in morning traffic, which is one reason early departures are common.",
          ar: "الاستقبال من عنوانك أو فندقك أو مطار الملك خالد الدولي. مخرج المدينة الغربي إلى طريق 40 هو أبطأ أجزاء الرحلة كلها في ازدحام الصباح، وهذا أحد أسباب شيوع الانطلاق المبكر.",
        },
      },
      {
        name: { en: "Al Muzahimiyah", ar: "المزاحمية" },
        km: 60,
        detail: {
          en: "The first town outside Riyadh and the point where the city traffic is finally behind you. Rarely a stop on its own, but a useful marker that the open road has started.",
          ar: "أول بلدة خارج الرياض، والنقطة التي يتلاشى عندها ازدحام المدينة. نادرًا ما تكون محطة توقف بحد ذاتها، لكنها علامة على بدء الطريق المفتوح.",
        },
      },
      {
        name: { en: "Al Quwayiyah", ar: "القويعية" },
        km: 170,
        detail: {
          en: "Roughly two hours in and the usual first break: fuel, coffee and prayer facilities. If you are travelling with children, this is normally where the first real stop happens.",
          ar: "بعد نحو ساعتين، وهي محطة الاستراحة الأولى المعتادة: وقود وقهوة ومصلى. وإن كنت مسافرًا مع أطفال فهنا يكون التوقف الحقيقي الأول عادةً.",
        },
      },
      {
        name: { en: "Afif", ar: "عفيف" },
        km: 480,
        detail: {
          en: "Around the halfway mark on the Najd plateau, and the longest single stretch of empty road sits either side of it. Most drivers plan a proper break and a meal here.",
          ar: "قرابة منتصف الطريق على هضبة نجد، وأطول امتداد خالٍ من العمران يقع على جانبيها. ويخطط معظم السائقين لاستراحة حقيقية ووجبة هنا.",
        },
      },
      {
        name: { en: "Taif junction", ar: "مفترق الطائف" },
        km: 780,
        detail: {
          en: "The highway begins its descent from the plateau towards the coastal plain near Taif. The scenic alternative through Taif itself adds roughly 100 km and a couple of hours; we only take it if you ask for it.",
          ar: "يبدأ الطريق انحداره من الهضبة نحو السهل الساحلي قرب الطائف. المسار البديل عبر الطائف يضيف نحو 100 كم وساعتين تقريبًا، ولا نسلكه إلا بطلبك.",
        },
      },
      {
        name: { en: "Jeddah", ar: "جدة" },
        km: 950,
        detail: {
          en: "Arrival at your hotel, address, King Abdulaziz International Airport or the Corniche. If you are continuing to Makkah, say so when you ask for the quote — the turn-off comes before Jeddah and the routing changes.",
          ar: "الوصول إلى فندقك أو عنوانك أو مطار الملك عبدالعزيز الدولي أو الكورنيش. وإن كنت ستكمل إلى مكة المكرمة فاذكر ذلك عند طلب السعر — فالمخرج يسبق جدة ويتغير المسار.",
        },
      },
    ],
  },

  pickup: {
    heading: { en: "Pickup in Riyadh", ar: "الانطلاق من الرياض" },
    paragraphs: [
      {
        en: "We collect from any address in Riyadh: a home, an office, a hotel entrance or the arrivals hall at King Khalid International Airport. For an airport start, give us your flight number so the driver tracks the aircraft rather than a clock time.",
        ar: "نستقبلك من أي عنوان في الرياض: منزل أو مكتب أو مدخل فندق أو صالة الوصول في مطار الملك خالد الدولي. وإن كان الانطلاق من المطار فزوّدنا برقم رحلتك ليتابع السائق وصول الطائرة بدل التوقيت الثابت.",
      },
      {
        en: "Because of the length of this drive, departure time matters more than on a short transfer. We will tell you honestly what time you need to leave to arrive when you want to arrive, rather than agreeing to a schedule that only works in theory.",
        ar: "لطول هذه الرحلة، يكون وقت الانطلاق أهم منه في رحلة قصيرة. وسنخبرك بصراحة بالوقت الذي يلزم الانطلاق فيه لتصل في الموعد الذي تريده، بدل الموافقة على جدول لا يصلح إلا نظريًا.",
      },
    ],
  },

  dropoff: {
    heading: { en: "Drop-off in Jeddah", ar: "الوصول في جدة" },
    paragraphs: [
      {
        en: "Door to door to a hotel, a residential address, a business address, the Corniche or King Abdulaziz International Airport. If the journey ends at the airport, tell us the departure time and we will work the schedule back from it.",
        ar: "من الباب إلى الباب: فندق أو عنوان سكني أو موقع عمل أو الكورنيش أو مطار الملك عبدالعزيز الدولي. وإن انتهت الرحلة في المطار فأخبرنا بوقت الإقلاع ونرتّب الجدول بناءً عليه.",
      },
      {
        en: "Travellers continuing to Makkah for Umrah often ask for this leg as part of the same booking. It is a different journey with different timing, so it is quoted separately — mention it in your enquiry and we will price both.",
        ar: "كثيرًا ما يطلب المسافرون المكملون إلى مكة للعمرة هذه المرحلة ضمن الحجز نفسه. وهي رحلة مختلفة بتوقيت مختلف، لذا تُسعَّر على حدة — اذكرها في استفسارك ونُسعّر الرحلتين.",
      },
    ],
  },

  practical: {
    items: [
      {
        heading: { en: "Luggage is the usual reason", ar: "الأمتعة هي السبب المعتاد" },
        paragraphs: [
          {
            en: "There is no baggage allowance and no weight limit beyond what the vehicle safely carries, and nothing is handled by anyone but you and the driver. If you are moving an unusual load — boxes, equipment, a pram and a wheelchair together — describe it in the enquiry so the right category is sent rather than the cheapest one.",
            ar: "لا حد مسموح للأمتعة ولا قيد وزن سوى ما تحمله السيارة بأمان، ولا يلمس أمتعتك أحد سواك والسائق. وإن كنت تنقل حمولة غير معتادة — صناديق أو معدات أو عربة أطفال وكرسيًا متحركًا معًا — فصفها في الاستفسار لتُرسل الفئة المناسبة لا الأرخص.",
          },
        ],
      },
      {
        heading: { en: "Stops and breaks", ar: "التوقف والاستراحات" },
        paragraphs: [
          {
            en: "Expect two to three stops on a nine-hour drive, typically near Al Quwayiyah and Afif, for fuel, food and prayer. You set the pace — if you want to stop more often, or push through with one break, say so and the quotation reflects it.",
            ar: "توقع توقفين إلى ثلاثة في رحلة من تسع ساعات، غالبًا قرب القويعية وعفيف، للوقود والطعام والصلاة. وأنت تحدد الإيقاع — فإن أردت التوقف أكثر أو المضيّ باستراحة واحدة فاذكر ذلك وينعكس في عرض السعر.",
          },
        ],
      },
      {
        heading: { en: "Children and car seats", ar: "الأطفال ومقاعد الأمان" },
        paragraphs: [
          {
            en: "Say how many children are travelling and their ages in the enquiry. On a nine-hour drive the seat arrangement matters more than on a short airport run, and it is better settled before the day than at the kerb.",
            ar: "اذكر عدد الأطفال وأعمارهم في الاستفسار. ففي رحلة من تسع ساعات يكون ترتيب المقاعد أهم منه في نقلة مطار قصيرة، ومن الأفضل حسمه قبل الموعد لا عند الرصيف.",
          },
        ],
      },
      {
        heading: { en: "The return leg", ar: "رحلة العودة" },
        paragraphs: [
          {
            en: "Jeddah to Riyadh is quoted as its own journey and has its own page. If you need both directions, ask for them together — a return is usually easier to arrange than two separate one-way requests made weeks apart, because the same vehicle and driver can be planned around it.",
            ar: "تُسعَّر رحلة جدة إلى الرياض كرحلة مستقلة ولها صفحتها. وإن احتجت الاتجاهين فاطلبهما معًا — فترتيب الذهاب والعودة عادةً أسهل من طلبين منفصلين بينهما أسابيع، لأن السيارة والسائق نفسيهما يمكن التخطيط لهما حول الرحلتين.",
          },
        ],
      },
    ],
  },

  faqHeading: {
    en: "Riyadh to Jeddah: common questions",
    ar: "الرياض إلى جدة: أسئلة شائعة",
  },

  faqs: [
    {
      question: {
        en: "How much is a private car from Riyadh to Jeddah?",
        ar: "كم سعر سيارة خاصة من الرياض إلى جدة؟",
      },
      answer: {
        en: "Starting prices one way are 1,500 SAR for a sedan such as a Camry, 1,700 SAR for a mid-size SUV like a Fortuner, 2,500 SAR for a van, and 3,000 SAR for a full-size SUV such as a GMC Yukon. The price is per vehicle, not per passenger, so a group pays once — and a pickup at King Khalid Airport costs the same as a pickup in the city. These are starting prices and can be discussed; the figure confirmed for your booking is the one we send you in writing against the two addresses and the date you give us.",
        ar: "أسعار الاتجاه الواحد تبدأ من 1,500 ريال لسيارة سيدان مثل كامري، و1,700 ريال لدفع رباعي متوسط مثل فورتشنر، و2,500 ريال للڤان، و3,000 ريال لدفع رباعي كبير مثل جي إم سي يوكن. والسعر للمركبة لا للراكب، فالمجموعة تدفع مرة واحدة — والاستقبال في مطار الملك خالد بسعر الاستقبال داخل المدينة نفسه. وهذه أسعار تبدأ منها وقابلة للنقاش؛ والرقم المعتمد لحجزك هو ما نرسله لك مكتوبًا مقابل العنوانين والتاريخ الذي تعطينا إياه.",
      },
    },
    {
      question: {
        en: "How long does the drive from Riyadh to Jeddah take?",
        ar: "كم تستغرق الرحلة من الرياض إلى جدة؟",
      },
      answer: {
        en: "Around nine to ten hours of driving on the direct Highway 40 route, which is roughly 950 km. In practice most people allow ten to eleven hours door to door once fuel, meals, prayer stops and city traffic at both ends are counted. These are estimates from public route data, not a guaranteed arrival time.",
        ar: "نحو تسع إلى عشر ساعات قيادة على مسار طريق 40 المباشر الذي يبلغ نحو 950 كم. وعمليًا يحسب معظم الناس عشر إلى إحدى عشرة ساعة من الباب إلى الباب بعد احتساب الوقود والوجبات والصلاة وازدحام المدينتين. وهذه تقديرات من بيانات مسارات عامة، لا وقت وصول مضمون.",
      },
    },
    {
      question: {
        en: "Why do different websites give different Riyadh to Jeddah distances?",
        ar: "لماذا تختلف المسافة بين الرياض وجدة من موقع إلى آخر؟",
      },
      answer: {
        en: "Because they are measuring different journeys. Route planners measure centre to centre, which is why published figures for this route run from about 946 km to over 1,000 km. Your journey is address to address: a pickup in north Riyadh and a drop-off in south Jeddah is a longer drive than any headline number, and the Taif routing is longer again. We quote on the two addresses you give us, so the distance in your quotation may not match any route planner exactly.",
        ar: "لأنها تقيس رحلات مختلفة. تقيس أدوات تخطيط المسارات من وسط المدينة إلى وسطها، ولهذا تتراوح الأرقام المنشورة لهذا المسار بين نحو 946 كم وأكثر من 1,000 كم. أما رحلتك فمن عنوان إلى عنوان: الانطلاق من شمال الرياض والوصول إلى جنوب جدة أطول من أي رقم معلن، والمرور عبر الطائف أطول منه أيضًا. ونحن نُسعّر بناءً على العنوانين اللذين تعطينا إياهما، فقد لا تطابق المسافة في عرض السعر أي أداة تخطيط مسارات تمامًا.",
      },
    },
    {
      question: {
        en: "Can the driver stop along the way?",
        ar: "هل يمكن للسائق التوقف في الطريق؟",
      },
      answer: {
        en: "Yes. The vehicle is reserved for your party, so stops are yours to decide. Two to three breaks are normal on this route, usually around Al Quwayiyah and Afif. If you want extra stops or a longer meal break, mention it in the enquiry so the time is built into the quotation.",
        ar: "نعم. السيارة محجوزة لمجموعتك، فالتوقف قرارك. ومن المعتاد توقفان إلى ثلاثة على هذا المسار، غالبًا حول القويعية وعفيف. وإن أردت توقفات إضافية أو استراحة طعام أطول فاذكر ذلك في الاستفسار ليُحتسب الوقت في عرض السعر.",
      },
    },
    {
      question: {
        en: "Can one driver cover the whole journey?",
        ar: "هل يغطي سائق واحد الرحلة كاملة؟",
      },
      answer: {
        en: "That depends on the departure time and the hours involved, and it is something we confirm when quoting rather than promise in advance. Where a journey cannot safely be driven by one person, we say so and price it accordingly instead of quietly arranging a longer shift.",
        ar: "يعتمد ذلك على وقت الانطلاق وعدد الساعات، وهو أمر نؤكده عند التسعير لا نعد به مسبقًا. وحين لا يمكن قيادة رحلة بأمان بشخص واحد، نقول ذلك ونُسعّرها وفقًا له بدل ترتيب وردية أطول بصمت.",
      },
    },
    {
      question: {
        en: "Can you take the Taif route instead?",
        ar: "هل يمكن سلوك طريق الطائف بدلًا من ذلك؟",
      },
      answer: {
        en: "Yes, if you ask for it. Going via Taif adds roughly 100 km and a couple of hours, and takes in the Al Hada escarpment. It is a longer and more scenic day rather than a transfer, so it is quoted as such and is not covered by the fares above. The direct Highway 40 route is the default.",
        ar: "نعم إن طلبت ذلك. المرور عبر الطائف يضيف نحو 100 كم وساعتين تقريبًا، ويمر بعقبة الهدا. وهو يوم أطول وأجمل منظرًا أكثر من كونه نقلًا، ويُسعَّر على هذا الأساس ولا تشمله الأسعار أعلاه. والمسار الافتراضي هو طريق 40 المباشر.",
      },
    },
    {
      question: {
        en: "Do you continue from Jeddah to Makkah?",
        ar: "هل تكملون من جدة إلى مكة المكرمة؟",
      },
      answer: {
        en: "Yes, as a separate leg of about 80 to 100 km, depending on where in Jeddah it starts. Mention it in the same enquiry and we will quote both journeys together. Entry to Makkah is restricted to Muslims, and we will not carry a passenger who is not legally permitted to enter on the travel date. We arrange road transport only — we are not an official Hajj or Umrah operator and do not issue permits or visas.",
        ar: "نعم، كمرحلة منفصلة بطول نحو 80 إلى 100 كم بحسب نقطة الانطلاق في جدة. اذكرها في الاستفسار نفسه ونُسعّر الرحلتين معًا. ودخول مكة مقصور على المسلمين، ولا ننقل راكبًا لا يحق له نظامًا الدخول في تاريخ الرحلة. ونحن نرتّب النقل البري فقط — لسنا مشغّلاً رسميًا للحج أو العمرة ولا نُصدر تصاريح أو تأشيرات.",
      },
    },
  ],

  related: [
    {
      routeKey: "jeddahToRiyadh",
      label: { en: "Jeddah to Riyadh", ar: "من جدة إلى الرياض" },
      note: {
        en: "The same road eastbound, with its own page: the climb back onto the plateau and the overnight option.",
        ar: "الطريق نفسه شرقًا، وله صفحته: الصعود إلى الهضبة وخيار السفر الليلي.",
      },
    },
    {
      routeKey: "jeddahToMakkah",
      label: { en: "Jeddah to Makkah", ar: "من جدة إلى مكة" },
      note: {
        en: "The onward leg for Umrah travellers: the entry rules, the road and hotel drop-off near the Haram.",
        ar: "المرحلة التالية للمعتمرين: شروط الدخول والطريق ومكان النزول عند الفنادق قرب الحرم.",
      },
    },
    {
      routeKey: "riyadhToDammam",
      label: { en: "Riyadh to Dammam", ar: "الرياض إلى الدمام" },
      note: {
        en: "The opposite direction — about 400 km east to the Gulf coast.",
        ar: "الاتجاه المعاكس — نحو 400 كم شرقًا إلى ساحل الخليج.",
      },
    },
    {
      routeKey: "riyadh",
      label: { en: "All Riyadh transfers", ar: "جميع خدمات النقل في الرياض" },
      note: {
        en: "Airport, railway, hotel and intercity journeys from the capital.",
        ar: "رحلات المطار والقطار والفنادق وبين المدن انطلاقًا من العاصمة.",
      },
    },
    {
      routeKey: "jeddah",
      label: { en: "Arriving in Jeddah", ar: "الوصول إلى جدة" },
      note: {
        en: "What happens at the other end: the airport, the road to Makkah and journeys on from the coast.",
        ar: "ما يحدث في الطرف الآخر: المطار والطريق إلى مكة والرحلات من الساحل.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "Nine hours, one vehicle", ar: "تسع ساعات، سيارة واحدة" },
    heading: {
      en: "Plan your private journey to Jeddah",
      ar: "خطّط رحلتك الخاصة إلى جدة",
    },
    body: {
      en: "Give us the two addresses and the date. We reply with the price for your vehicle, the category it covers and a realistic departure time — by WhatsApp if that is quicker for you.",
      ar: "أعطنا العنوانين والتاريخ. ونرد بسعر مركبتك والفئة التي يشملها ووقت انطلاق واقعي — عبر واتساب إن كان ذلك أسرع لك.",
    },
    button: { en: "Request a quotation", ar: "اطلب عرض سعر" },
  },
};
