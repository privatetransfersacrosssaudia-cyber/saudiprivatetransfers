import type { LongHaulPage } from "@/lib/content/long-haul/types";


/**
 * Jeddah to Riyadh — eastbound.
 *
 * This is NOT the westbound page with the city names swapped, and it must not
 * become that. The two directions carry different passengers: westbound is
 * mostly people heading to the coast or on to Makkah, eastbound is mostly
 * people finishing an Umrah trip or returning to the capital for work. So the
 * eastbound page leads on the two things that only matter in this direction —
 * a Makkah pickup, and arriving in Riyadh in time for something.
 *
 * The milestones run 0 → 950 measured east from Jeddah, and the plateau is a
 * climb rather than a descent. No FAQ on this page appears on the westbound
 * one; check that before adding any.
 *
 * Fares come from the file noted in fares.ts, which publishes the same three
 * figures in both directions.
 */
export const jeddahToRiyadh: LongHaulPage = {
  routeKey: "jeddahToRiyadh",
  reverseRouteKey: "riyadhToJeddah",
  imageKey: "dest-riyadh",
  midImageKey: "jeddah-corniche",
  roadImageKey: "route-highway40-west",

  from: { en: "Jeddah", ar: "جدة" },
  to: { en: "Riyadh", ar: "الرياض" },
  distanceLabel: { en: "950 km", ar: "950 كم" },
  durationLabel: { en: "9.5–10.5 hrs", ar: "9.5–10.5 ساعة" },

  seo: {
    title: {
      en: "Jeddah to Riyadh Private Transfer | From 1,500 SAR",
      ar: "نقل خاص من جدة إلى الرياض | من 1,500 ريال",
    },
    description: {
      en: "Private sedan, SUV or van from Jeddah to Riyadh — 950 km east on Highway 40. Starting prices from 1,500 SAR per vehicle, one way. Makkah pickups at the same price, overnight departures and airport drop-offs. Book on WhatsApp.",
      ar: "سيدان أو دفع رباعي أو ڤان خاص من جدة إلى الرياض — 950 كم شرقًا عبر طريق 40. أسعار تبدأ من 1,500 ريال للمركبة للاتجاه الواحد. استقبال من مكة بالسعر نفسه، ومغادرة ليلية، وتوصيل للمطار. احجز عبر واتساب.",
    },
  },

  crumbLabel: { en: "Jeddah to Riyadh", ar: "جدة إلى الرياض" },

  hero: {
    eyebrow: { en: "Long-distance · Eastbound", ar: "مسافات طويلة · شرقًا" },
    h1: {
      en: "Jeddah to Riyadh private transfer",
      ar: "نقل خاص من جدة إلى الرياض",
    },
    lead: {
      en: "Back inland: 950 km east off the Red Sea coast and up onto the Najd plateau. Most people making this drive are finishing something — a pilgrimage, a holiday, a week of meetings — and want the last day of it to be simple.",
      ar: "عودة إلى الداخل: 950 كم شرقًا من ساحل البحر الأحمر صعودًا إلى هضبة نجد. ومعظم من يقطع هذا الطريق يختم شيئًا — عمرة أو إجازة أو أسبوع اجتماعات — ويريد أن يكون آخر أيامه بسيطًا.",
    },
  },

  stats: [
    {
      label: { en: "Approximate distance", ar: "المسافة التقريبية" },
      value: { en: "950 km", ar: "950 كم" },
      note: {
        en: "East on Highway 40. A Makkah start is shorter — about 870 km — and is priced the same.",
        ar: "شرقًا عبر طريق 40. والانطلاق من مكة أقصر — نحو 870 كم — وبالسعر نفسه.",
      },
    },
    {
      label: { en: "Typical driving time", ar: "زمن القيادة المعتاد" },
      value: { en: "9.5–10.5 hours", ar: "9.5–10.5 ساعة" },
      note: {
        en: "Without stops. Arriving into Riyadh during the evening rush adds to it; arriving before dawn does not.",
        ar: "دون توقف. والوصول إلى الرياض في ذروة المساء يزيدها، أما الوصول قبل الفجر فلا.",
      },
    },
    {
      label: { en: "Fares from", ar: "الأسعار تبدأ من" },
      value: { en: "1,500 SAR", ar: "1,500 ريال" },
      note: {
        en: "A starting price, one way, per vehicle. The rate is the same in both directions on this route.",
        ar: "سعر يبدأ منه، للاتجاه الواحد وللمركبة. والسعر نفسه في الاتجاهين على هذا المسار.",
      },
    },
    {
      label: { en: "Common departure", ar: "وقت الانطلاق الشائع" },
      value: { en: "Night or first light", ar: "ليلًا أو مع أول الضوء" },
      note: {
        en: "Eastbound passengers more often leave at night, because a morning arrival in Riyadh is usually the point of the journey.",
        ar: "يغادر المسافرون شرقًا ليلًا في الغالب، لأن الوصول صباحًا إلى الرياض هو الهدف عادةً.",
      },
    },
  ],

  fareLead: {
    en: "The same four categories cover the road in this direction, at the same starting prices — this route is priced identically each way. What usually changes eastbound is the luggage: people go home heavier than they arrived, and a party that fitted a sedan on the way out often does not fit one on the way back. The van seats seven for 500 SAR less than the full-size SUV.",
    ar: "الفئات الأربع نفسها تغطي الطريق في هذا الاتجاه بالأسعار نفسها التي تبدأ منها — فهذا المسار يُسعَّر بالقيمة ذاتها في الاتجاهين. وما يتغير عادةً في رحلة العودة هو الأمتعة: فالناس يعودون أثقل مما جاؤوا، والمجموعة التي اتسعت لها سيدان في الذهاب كثيرًا ما لا تتسع لها في العودة. والڤان يتسع لسبعة بأقل من الدفع الرباعي الكبير بـ500 ريال.",
  },
  rateKey: "riyadhJeddah",
  vehicleNotes: {
    sedan: {
      en: "Up to three people travelling light. It is the right car for a business return, and the wrong one for a family coming back from Umrah with the boot already spoken for.",
      ar: "حتى ثلاثة أشخاص بأمتعة خفيفة. هي السيارة المناسبة لعودة عمل، وغير المناسبة لعائلة عائدة من عمرة وصندوقها محجوز سلفًا.",
    },
    midSuv: {
      en: "Five seats and the usual step up when the sedan runs out of boot rather than seats. The most common upgrade on this direction.",
      ar: "خمسة مقاعد، وهي الترقية المعتادة حين ينفد صندوق السيدان قبل مقاعدها. وهي الأكثر شيوعًا في هذا الاتجاه.",
    },
    fullSuv: {
      en: "Seven seats and the largest luggage space of the four. The category to choose if the Zamzam containers and the cases are travelling together.",
      ar: "سبعة مقاعد وأكبر مساحة أمتعة بين الفئات الأربع. وهي الفئة المناسبة إن كانت عبوات زمزم والحقائب تسافر معًا.",
    },
    van: {
      en: "Seven seats at 500 SAR less than the full-size SUV, with a taller load area and an easier step in — which matters at the end of a pilgrimage more than it does on the way out.",
      ar: "سبعة مقاعد بأقل من الدفع الرباعي الكبير بـ500 ريال، بمساحة تحميل أعلى وصعود أسهل — وهو ما يهم في ختام رحلة النسك أكثر مما يهم في الذهاب.",
    },
  },
  noFareNote: {
    en: "We publish no fixed fare for this route. Send the two addresses and the date and a price comes back in writing.",
    ar: "لا ننشر سعرًا ثابتًا لهذا المسار. أرسل العنوانين والتاريخ ويصلك السعر مكتوبًا.",
  },

  overview: {
    heading: {
      en: "Who actually drives east",
      ar: "من الذي يسافر شرقًا برًّا فعلًا",
    },
    paragraphs: [
      {
        en: "Eastbound is the quieter direction and a different crowd. A large share of it is people wrapping up an Umrah trip: they have been in Makkah and Madinah, they are carrying more than they came with, and the flight home leaves from Riyadh rather than Jeddah. The rest is residents going back to the capital after leave, and business travellers who would rather work or sleep for nine hours than be processed through two airports.",
        ar: "الاتجاه شرقًا هو الأهدأ وجمهوره مختلف. نسبة كبيرة منه معتمرون يختمون رحلتهم: كانوا في مكة والمدينة، ويحملون أكثر مما جاؤوا به، ورحلة العودة تقلع من الرياض لا من جدة. والبقية مقيمون عائدون إلى العاصمة بعد إجازة، ومسافرو أعمال يفضّلون العمل أو النوم تسع ساعات على المرور بإجراءات مطارين.",
      },
      {
        en: "That shapes the journey in two practical ways. First, a lot of these trips do not start in Jeddah at all — they start at a hotel in Makkah. That is actually the shorter drive, about 870 km against 950, and it is charged at the same starting price, so it changes the pickup rather than the fare. Second, the arrival time tends to be fixed by something at the Riyadh end: an office, a flight, a family waiting up. So the planning runs backwards from the arrival rather than forwards from the departure.",
        ar: "وهذا يشكّل الرحلة عمليًا من وجهين. الأول أن كثيرًا من هذه الرحلات لا تبدأ من جدة أصلًا — بل من فندق في مكة. وهي في الواقع الرحلة الأقصر، نحو 870 كم مقابل 950، وتُحتسب بالسعر الابتدائي نفسه، فتتغير نقطة الانطلاق لا الأجرة. والثاني أن وقت الوصول يحدده شيء في طرف الرياض: مكتب أو رحلة طيران أو أهل ينتظرون. فيصير التخطيط من الوصول إلى الخلف لا من الانطلاق إلى الأمام.",
      },
      {
        en: "The road is the same Highway 40 in reverse, but it reads differently from behind the wheel. You leave the coastal humidity, climb the escarpment in the first couple of hours, and then spend most of the day on the open plateau. The climb is the part people remember; the plateau is the part that needs a driver who is not also the person who has just spent a week on their feet.",
        ar: "الطريق هو طريق 40 نفسه معكوسًا، لكنه يبدو مختلفًا من خلف المقود. تغادر رطوبة الساحل، وتصعد العقبة في أول ساعتين، ثم تقضي معظم اليوم على الهضبة المفتوحة. الصعود هو ما يعلق في الذاكرة؛ والهضبة هي ما يحتاج سائقًا ليس هو نفسه من أمضى أسبوعًا على قدميه.",
      },
    ],
  },

  flyOrDrive: {
    fly: {
      heading: { en: "The flight is an hour and a half", ar: "الرحلة الجوية ساعة ونصف" },
      body: {
        en: "If you are travelling light and the dates are flexible, flying east is the sensible choice and we will not argue with it. The road only starts making sense when something about your luggage, your group or your timing does not fit an aircraft.",
        ar: "إن كنت مسافرًا بأمتعة خفيفة والمواعيد مرنة، فالطيران شرقًا هو الخيار المعقول ولن نجادل فيه. ولا يصير الطريق البري منطقيًا إلا حين لا تتسع الطائرة لأمتعتك أو مجموعتك أو توقيتك.",
      },
    },
    drive: {
      heading: { en: "Why the return leg is driven more often", ar: "لماذا تُقطع رحلة العودة برًّا أكثر" },
      body: {
        en: "People consistently drive east who flew west, and it is almost always for the same reasons.",
        ar: "كثيرون يسافرون شرقًا برًّا وقد جاؤوا غربًا جوًّا، والأسباب نفسها في الغالب.",
      },
      points: [
        {
          en: "Zamzam water, dates and gifts turn one suitcase into three. None of it is an excess-baggage charge in a car.",
          ar: "ماء زمزم والتمر والهدايا تحوّل حقيبة واحدة إلى ثلاث. ولا شيء من ذلك رسوم وزن زائد في السيارة.",
        },
        {
          en: "A pickup from a Makkah hotel saves the separate transfer to Jeddah airport first.",
          ar: "الانطلاق من فندق في مكة يوفّر عليك نقلة منفصلة إلى مطار جدة أولًا.",
        },
        {
          en: "An overnight departure can put you in Riyadh at breakfast without paying for a hotel night.",
          ar: "المغادرة الليلية قد توصلك إلى الرياض وقت الإفطار دون دفع ليلة فندقية.",
        },
        {
          en: "Elderly travellers and anyone who has just completed a pilgrimage usually prefer one seat for the whole day to four queues.",
          ar: "كبار السن ومن أتمّ عمرته للتو يفضّلون عادةً مقعدًا واحدًا طوال اليوم على أربعة طوابير.",
        },
      ],
    },
  },

  stages: {
    heading: { en: "The road east, stage by stage", ar: "الطريق شرقًا مرحلة بمرحلة" },
    lead: {
      en: "Approximate positions measured east from central Jeddah and rounded. A Makkah start joins the same road further along, making the drive about 870 km rather than 950.",
      ar: "مواقع تقريبية محسوبة شرقًا من وسط جدة ومقرّبة. والانطلاق من مكة يلتحق بالطريق نفسه عند نقطة أبعد، فتصير الرحلة نحو 870 كم بدل 950.",
    },
    items: [
      {
        name: { en: "Jeddah", ar: "جدة" },
        km: 0,
        detail: {
          en: "Pickup from a hotel, a residential address, the Corniche or King Abdulaziz International Airport. If you are coming off a flight, give us the flight number rather than a clock time so the driver works from the aircraft.",
          ar: "الانطلاق من فندق أو عنوان سكني أو الكورنيش أو مطار الملك عبدالعزيز الدولي. وإن كنت قادمًا على متن رحلة فزوّدنا برقمها بدل التوقيت الثابت ليعمل السائق على أساس وصول الطائرة.",
        },
      },
      {
        name: { en: "The escarpment", ar: "العقبة" },
        km: 170,
        detail: {
          en: "The highway leaves the coastal plain and climbs onto the plateau near the Taif junction. This is the most demanding driving of the whole route and it comes early, while the driver is freshest — one of the arguments for an eastbound departure that is not late at night.",
          ar: "يغادر الطريق السهل الساحلي ويصعد إلى الهضبة قرب مفترق الطائف. وهذا أصعب أجزاء القيادة في المسار كله، ويأتي مبكرًا والسائق في أنشط حالاته — وهو أحد أسباب تفضيل انطلاق شرقي لا يكون متأخرًا جدًّا في الليل.",
        },
      },
      {
        name: { en: "Afif", ar: "عفيف" },
        km: 470,
        detail: {
          en: "The halfway town, and the natural place for the long break: a meal, fuel and prayer. On a night drive this is usually where the first proper stop falls.",
          ar: "بلدة منتصف الطريق، والمكان الطبيعي للاستراحة الطويلة: وجبة ووقود وصلاة. وفي الرحلة الليلية يقع هنا عادةً أول توقف حقيقي.",
        },
      },
      {
        name: { en: "Al Quwayiyah", ar: "القويعية" },
        km: 780,
        detail: {
          en: "The last substantial town before the capital, roughly two hours out. A useful final stop to freshen up if you are heading straight to an office or an airport rather than a bed.",
          ar: "آخر بلدة كبيرة قبل العاصمة، على بعد ساعتين تقريبًا. وهي محطة أخيرة مفيدة لترتيب نفسك إن كنت متجهًا مباشرة إلى مكتب أو مطار لا إلى سرير.",
        },
      },
      {
        name: { en: "Al Muzahimiyah", ar: "المزاحمية" },
        km: 890,
        detail: {
          en: "The edge of Riyadh's pull. From here the traffic depends entirely on the hour: nothing at five in the morning, a slow crawl at five in the afternoon.",
          ar: "حافة نطاق الرياض. ومن هنا يتوقف الازدحام كليًا على الساعة: لا شيء في الخامسة صباحًا، وزحف بطيء في الخامسة مساءً.",
        },
      },
      {
        name: { en: "Riyadh", ar: "الرياض" },
        km: 950,
        detail: {
          en: "Drop-off at your address, hotel, office or King Khalid International Airport. For an airport finish, tell us the departure time and we will set the whole day backwards from it rather than guessing at the Jeddah end.",
          ar: "النزول عند عنوانك أو فندقك أو مكتبك أو مطار الملك خالد الدولي. وإن كان الختام في المطار فأخبرنا بوقت الإقلاع ونرتّب اليوم كله رجوعًا منه بدل التخمين من طرف جدة.",
        },
      },
    ],
  },

  pickup: {
    heading: { en: "Starting in Jeddah — or in Makkah", ar: "الانطلاق من جدة — أو من مكة" },
    paragraphs: [
      {
        en: "We collect from any address in Jeddah, including hotels, the Corniche, Al Balad and King Abdulaziz International Airport. Give the flight number if you are connecting off an arrival rather than starting the day in the city.",
        ar: "نستقبلك من أي عنوان في جدة، بما في ذلك الفنادق والكورنيش والبلد ومطار الملك عبدالعزيز الدولي. وزوّدنا برقم الرحلة إن كنت قادمًا من رحلة جوية لا تبدأ يومك في المدينة.",
      },
      {
        en: "A large share of eastbound journeys start at a hotel in Makkah instead. That is a normal request, quoted as the same journey with a different pickup rather than two bookings, and it carries the same starting price even though the drive is about 80 km shorter. Entry to Makkah is restricted to Muslims and the driver sent is one permitted to make the pickup; say in your enquiry that the start is in Makkah so the arrangement is right from the beginning.",
        ar: "ونسبة كبيرة من الرحلات شرقًا تبدأ من فندق في مكة بدلًا من ذلك. وهذا طلب معتاد، يُسعَّر بوصفه الرحلة نفسها بنقطة انطلاق مختلفة لا حجزين، وبالسعر الابتدائي نفسه رغم أن المسافة أقصر بنحو 80 كم. ودخول مكة مقصور على المسلمين، والسائق المرسَل هو من يُسمح له بتنفيذ الاستقبال؛ فاذكر في استفسارك أن الانطلاق من مكة ليكون الترتيب صحيحًا من البداية.",
      },
    ],
  },

  dropoff: {
    heading: { en: "Arriving in Riyadh", ar: "الوصول إلى الرياض" },
    paragraphs: [
      {
        en: "Door to door to a home, a hotel, an office or King Khalid International Airport. Riyadh is a wide city and the final twenty minutes vary a great deal depending on whether you are heading for Olaya, Diriyah or the far north — so the address, not just the district, is what we price against.",
        ar: "من الباب إلى الباب: منزل أو فندق أو مكتب أو مطار الملك خالد الدولي. والرياض مدينة واسعة، وتختلف العشرون دقيقة الأخيرة كثيرًا بحسب وجهتك: العليا أم الدرعية أم أقصى الشمال — ولهذا نُسعّر على العنوان لا على الحي وحده.",
      },
      {
        en: "If the drive ends at the airport for an onward flight, tell us the departure time in the enquiry. We would rather set a departure from Jeddah that gets you there with room to spare than agree to a schedule that only works if nothing goes wrong across 950 km.",
        ar: "وإن انتهت الرحلة في المطار لرحلة جوية تالية فأخبرنا بوقت الإقلاع في الاستفسار. فنحن نفضّل تحديد انطلاق من جدة يوصلك بهامش مريح على الموافقة على جدول لا ينجح إلا إذا لم يحدث أي خلل على امتداد 950 كم.",
      },
    ],
  },

  practical: {
    items: [
      {
        heading: { en: "Zamzam water and the way home", ar: "ماء زمزم ورحلة العودة" },
        paragraphs: [
          {
            en: "Almost every eastbound Umrah party is carrying more than it arrived with, and Zamzam containers are the usual culprit. In a car there is no excess charge and nothing has to be re-packed to meet an allowance — but the volume still has to fit, so say roughly how much you are carrying and we will put you in a category that takes it rather than one that technically seats you.",
            ar: "تقريبًا كل مجموعة معتمرين عائدة شرقًا تحمل أكثر مما جاءت به، وعبوات زمزم هي السبب المعتاد. وفي السيارة لا رسوم زائدة ولا حاجة لإعادة ترتيب الأمتعة لتناسب حدًّا مسموحًا — لكن الحجم يجب أن يتسع، فاذكر تقريبًا ما تحمله ونضعك في فئة تستوعبه لا فئة تتسع لعدد مقاعدكم فحسب.",
          },
        ],
      },
      {
        heading: { en: "Driving through the night", ar: "القيادة ليلًا" },
        paragraphs: [
          {
            en: "A night departure is a common request in this direction and we arrange it, but we will be straight about the trade: the escarpment climb happens in the dark, and whether a single driver can safely cover the hours depends on the departure time. We confirm that when quoting rather than agreeing first and solving it later.",
            ar: "المغادرة الليلية طلب شائع في هذا الاتجاه ونحن نرتّبها، لكننا سنكون صريحين في المقابل: صعود العقبة يقع في الظلام، وإمكان تغطية سائق واحد للساعات بأمان تتوقف على وقت الانطلاق. ونؤكد ذلك عند التسعير لا بالموافقة أولًا وحل الأمر لاحقًا.",
          },
        ],
      },
      {
        heading: { en: "After a pilgrimage", ar: "بعد أداء النسك" },
        paragraphs: [
          {
            en: "If the party includes elderly travellers or anyone who has spent a week walking, the useful details are the ones people leave out: who needs a front seat, whether a wheelchair is folding or rigid, and how many stops are realistic. Put them in the enquiry and the day is built around them.",
            ar: "إن كانت المجموعة تضم كبار سن أو من أمضى أسبوعًا في المشي، فالتفاصيل المفيدة هي التي يغفلها الناس: من يحتاج المقعد الأمامي، وهل الكرسي المتحرك قابل للطي أم ثابت، وكم عدد التوقفات الواقعي. اذكرها في الاستفسار ويُبنى اليوم حولها.",
          },
        ],
      },
      {
        heading: { en: "The outbound leg", ar: "رحلة الذهاب" },
        paragraphs: [
          {
            en: "Riyadh to Jeddah is the same road westbound and has its own page, with the milestones in the other order. Ask for both directions in one message if you need a return — it is easier to plan around one vehicle than to match two requests made weeks apart.",
            ar: "الرياض إلى جدة هو الطريق نفسه غربًا وله صفحته، والعلامات فيه بترتيب معاكس. واطلب الاتجاهين في رسالة واحدة إن احتجت ذهابًا وإيابًا — فالتخطيط حول سيارة واحدة أسهل من المواءمة بين طلبين بينهما أسابيع.",
          },
        ],
      },
    ],
  },

  faqHeading: {
    en: "Jeddah to Riyadh: common questions",
    ar: "جدة إلى الرياض: أسئلة شائعة",
  },

  faqs: [
    {
      question: {
        en: "How much is a private transfer from Jeddah to Riyadh?",
        ar: "كم سعر النقل الخاص من جدة إلى الرياض؟",
      },
      answer: {
        en: "Starting prices one way are 1,500 SAR for a sedan, 1,700 SAR for a mid-size SUV, 2,500 SAR for a van and 3,000 SAR for a full-size SUV — the same figures as the westbound leg, since this route is priced identically in both directions. The price is per vehicle rather than per passenger, and a drop at King Khalid Airport costs the same as a drop in the city. These are starting prices and can be discussed; the confirmed figure is sent to you in writing against your two addresses and date.",
        ar: "أسعار الاتجاه الواحد تبدأ من 1,500 ريال لسيدان، و1,700 ريال لدفع رباعي متوسط، و2,500 ريال للڤان، و3,000 ريال لدفع رباعي كبير — وهي الأرقام نفسها كالاتجاه الغربي، إذ يُسعَّر هذا المسار بالقيمة ذاتها في الاتجاهين. والسعر للمركبة لا للراكب، والتوصيل إلى مطار الملك خالد بسعر التوصيل داخل المدينة نفسه. وهذه أسعار تبدأ منها وقابلة للنقاش؛ والرقم المعتمد يُرسَل إليك مكتوبًا مقابل عنوانيك وتاريخك.",
      },
    },
    {
      question: {
        en: "Can you collect us from our hotel in Makkah instead of Jeddah?",
        ar: "هل يمكنكم استقبالنا من فندقنا في مكة بدل جدة؟",
      },
      answer: {
        en: "Yes, and it is one of the most common versions of this journey. Makkah to Riyadh is about 870 km against 950 from Jeddah, so it is the shorter drive, and our rate card prices it the same — the starting figures do not change because you began at the Haram rather than the coast. It is treated as one booking with a different pickup, not two transfers. Entry to Makkah is restricted to Muslims and the driver assigned is one permitted to make the pickup. Say in your first message that you are starting in Makkah so it is arranged correctly from the outset.",
        ar: "نعم، وهي من أكثر صور هذه الرحلة شيوعًا. فمن مكة إلى الرياض نحو 870 كم مقابل 950 من جدة، أي إنها الرحلة الأقصر، وبطاقة أسعارنا تُسعّرها بالقيمة نفسها — فالأرقام الابتدائية لا تتغير لأنك انطلقت من الحرم بدل الساحل. وتُعامل حجزًا واحدًا بنقطة انطلاق مختلفة لا نقلتين. ودخول مكة مقصور على المسلمين، والسائق المكلَّف ممن يُسمح لهم بتنفيذ الاستقبال. فاذكر في رسالتك الأولى أنك تنطلق من مكة ليُرتَّب الأمر صحيحًا من البداية.",
      },
    },
    {
      question: {
        en: "Can we leave at night and arrive in Riyadh in the morning?",
        ar: "هل يمكننا المغادرة ليلًا والوصول إلى الرياض صباحًا؟",
      },
      answer: {
        en: "Yes, and it is a frequent request in this direction because it avoids both a hotel night and Riyadh's evening traffic. Two honest caveats: the escarpment climb out of the coastal plain happens in the dark, and whether one driver can safely cover the full hours depends on the departure time. We confirm both when we quote instead of agreeing first and working it out afterwards.",
        ar: "نعم، وهو طلب متكرر في هذا الاتجاه لأنه يوفّر ليلة فندقية وازدحام الرياض المسائي معًا. ولكن بتحفظين صريحين: صعود العقبة من السهل الساحلي يقع في الظلام، وإمكان تغطية سائق واحد للساعات كاملةً بأمان يتوقف على وقت الانطلاق. ونؤكد الأمرين عند التسعير لا بالموافقة أولًا ثم معالجته لاحقًا.",
      },
    },
    {
      question: {
        en: "Is there a limit on how much Zamzam water we can bring?",
        ar: "هل هناك حد لكمية ماء زمزم التي يمكننا حملها؟",
      },
      answer: {
        en: "Not an allowance in the airline sense — there is no excess charge and nothing is weighed. The only real limit is the space in the vehicle you have booked, which is why it is worth saying roughly how many containers you are carrying when you enquire. A party that fits a sedan on seats alone may still need the van once the water, the dates and the gifts are in the boot.",
        ar: "ليس حدًّا بالمعنى المتبع في الطيران — فلا رسوم زائدة ولا وزن. والحد الحقيقي الوحيد هو مساحة المركبة التي حجزتها، ولهذا يُستحسن ذكر عدد العبوات تقريبًا عند الاستفسار. فالمجموعة التي تتسع لها سيدان من حيث المقاعد وحدها قد تحتاج الڤان بعد وضع الماء والتمر والهدايا في الصندوق.",
      },
    },
    {
      question: {
        en: "Will you drop us at King Khalid Airport for a connecting flight?",
        ar: "هل توصّلوننا إلى مطار الملك خالد لرحلة جوية تالية؟",
      },
      answer: {
        en: "Yes, and it is worth telling us the departure time rather than only the date. We would rather set the Jeddah departure early enough to arrive with room to spare than accept a schedule that only works if nothing at all goes wrong across 950 km. We do not check you in or hold a flight; we get you to the terminal with time in hand.",
        ar: "نعم، ويُستحسن أن تخبرنا بوقت الإقلاع لا بالتاريخ وحده. فنحن نفضّل تحديد انطلاق مبكر بما يكفي من جدة للوصول بهامش مريح على قبول جدول لا ينجح إلا إذا لم يحدث أي خلل على امتداد 950 كم. ونحن لا ننهي إجراءات سفرك ولا نؤخّر رحلة؛ بل نوصلك إلى الصالة ولديك متسع من الوقت.",
      },
    },
    {
      question: {
        en: "Is the eastbound drive harder than the westbound one?",
        ar: "هل القيادة شرقًا أصعب منها غربًا؟",
      },
      answer: {
        en: "It is the same road and the same distance, but the shape of the day differs. Going east, the escarpment is a climb and it arrives in the first couple of hours; going west it is a descent near the end. Most drivers prefer the climb early, which is one reason an eastbound departure that is not in the middle of the night tends to be the more comfortable arrangement.",
        ar: "هو الطريق نفسه والمسافة نفسها، لكن شكل اليوم يختلف. فشرقًا تكون العقبة صعودًا وتأتي في أول ساعتين؛ وغربًا تكون نزولًا قرب النهاية. ويفضّل معظم السائقين الصعود مبكرًا، وهذا أحد أسباب كون الانطلاق شرقًا في غير منتصف الليل ترتيبًا أكثر راحة.",
      },
    },
    {
      question: {
        en: "Can we book only the return leg, or do you need both directions?",
        ar: "هل يمكننا حجز رحلة العودة وحدها أم تحتاجون الاتجاهين؟",
      },
      answer: {
        en: "One direction on its own is completely normal and is priced as a one-way journey — plenty of people fly out and drive back precisely because of the luggage. Booking both at once is sometimes easier to schedule because the same vehicle can be planned around the pair, but it is not a condition and there is no penalty for a single leg.",
        ar: "حجز اتجاه واحد وحده أمر طبيعي تمامًا ويُسعَّر رحلةً باتجاه واحد — فكثيرون يسافرون جوًّا ويعودون برًّا بسبب الأمتعة تحديدًا. وحجز الاتجاهين معًا قد يكون أيسر في الجدولة لأن السيارة نفسها يمكن التخطيط لها حول الرحلتين، لكنه ليس شرطًا ولا غرامة على رحلة مفردة.",
      },
    },
  ],

  related: [
    {
      routeKey: "riyadhToJeddah",
      label: { en: "Riyadh to Jeddah", ar: "من الرياض إلى جدة" },
      note: {
        en: "The same road westbound, with its own page: the descent to the coast and the onward leg to Makkah.",
        ar: "الطريق نفسه غربًا، وله صفحته: النزول إلى الساحل والمرحلة التالية إلى مكة.",
      },
    },
    {
      routeKey: "umrahTransfers",
      label: { en: "Umrah transfers", ar: "نقل العمرة" },
      note: {
        en: "If this drive is the last leg of a pilgrimage trip, the whole chain can be quoted as one arrangement.",
        ar: "إن كانت هذه الرحلة آخر مراحل رحلة عمرة، فيمكن تسعير السلسلة كاملةً ترتيبًا واحدًا.",
      },
    },
    {
      routeKey: "riyadhAirport",
      label: { en: "Riyadh airport transfers", ar: "النقل من مطار الرياض" },
      note: {
        en: "King Khalid International at the far end: departures worked back from your flight.",
        ar: "مطار الملك خالد الدولي في الطرف الآخر: مغادرة محسوبة انطلاقًا من رحلتك.",
      },
    },
    {
      routeKey: "jeddah",
      label: { en: "Jeddah transfers", ar: "خدمات النقل في جدة" },
      note: {
        en: "Where this journey starts: the airport, the hotels and the roads out of the city.",
        ar: "حيث تبدأ هذه الرحلة: المطار والفنادق والطرق الخارجة من المدينة.",
      },
    },
    {
      routeKey: "riyadh",
      label: { en: "Riyadh transfers", ar: "خدمات النقل في الرياض" },
      note: {
        en: "Where it ends: airport, railway, hotel and intercity journeys in the capital.",
        ar: "وحيث تنتهي: رحلات المطار والقطار والفنادق وبين المدن في العاصمة.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "Jeddah or Makkah, one vehicle", ar: "من جدة أو مكة، سيارة واحدة" },
    heading: {
      en: "Plan the drive back to Riyadh",
      ar: "خطّط رحلة العودة إلى الرياض",
    },
    body: {
      en: "Tell us where you are starting, where you need to be in Riyadh and by when. We reply with the price for your vehicle and a departure time that makes the arrival work — by WhatsApp if that is quicker.",
      ar: "أخبرنا من أين تنطلق، وأين تريد أن تكون في الرياض، ومتى. ونرد بسعر مركبتك ووقت انطلاق يجعل الوصول ممكنًا — عبر واتساب إن كان ذلك أسرع.",
    },
    button: { en: "Request a quotation", ar: "اطلب عرض سعر" },
  },
};
