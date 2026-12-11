import type { QassimPage } from "@/lib/content/qassim/types";

/**
 * Riyadh to the Qassim region.
 *
 * ## Why this page exists separately from `/riyadh-to-buraydah/`
 *
 * "Qassim" and "Buraydah" are not the same search. Buraydah is a city with a
 * road to it; Qassim is a province of half a dozen towns, farms and rest
 * houses where the first real question is *which address*. This page answers
 * the regional question and hands the city question to the city page. It
 * carries no Highway 65 stage list, no car-or-train comparison and no
 * distance-ambiguity explainer, because those belong to Buraydah and
 * duplicating them would set our own two pages against each other.
 *
 * ## What it may and may not say
 *
 * Prices are the rate card's `riyadhQassim` row and nothing else. No per-town
 * kilometre figures appear anywhere: the card prices Qassim as one region,
 * and inventing a distance to Ar Rass to fill a tile would be exactly the
 * fabrication the rest of the site avoids. Positions are given in words.
 *
 * The date festival's dates change every year and are announced by the
 * organisers, so the page gives a season and sends the reader to the
 * announcement rather than printing a date that will be wrong by next August.
 */
export const riyadhToQassim: QassimPage = {
  routeKey: "riyadhToQassim",
  reverseRouteKey: "qassimToRiyadh",

  heroImageKey: "buraydah-date-market",
  boardImageKey: "unaizah-al-gadhi-mosque",
  seasonImageKey: "buraydah-grand-mosque",
  roadImageKey: "route-highway65-north",

  from: { en: "Riyadh", ar: "الرياض" },
  to: { en: "Qassim", ar: "القصيم" },

  seo: {
    // 52 characters.
    title: {
      en: "Riyadh to Qassim Private Transfer | From 600 SAR",
      ar: "نقل خاص من الرياض إلى القصيم | يبدأ من 600 ريال",
    },
    description: {
      en: "Private car from Riyadh to any town in Qassim — Buraydah, Unaizah, Ar Rass, Al Bukayriyah and the farms between them. 345 km, about 3 hours 30 minutes, from 600 SAR per vehicle one way.",
      ar: "سيارة خاصة من الرياض إلى أي مدينة في القصيم — بريدة وعنيزة والرس والبكيرية والمزارع بينها. 345 كم، نحو 3 ساعات و30 دقيقة، من 600 ريال للمركبة ذهابًا.",
    },
  },

  crumbLabel: { en: "Riyadh to Qassim", ar: "الرياض إلى القصيم" },

  hero: {
    eyebrow: { en: "Intercity · The Qassim region", ar: "بين المدن · منطقة القصيم" },
    h1: {
      en: "Riyadh to Qassim by private car",
      ar: "من الرياض إلى القصيم بسيارة خاصة",
    },
    lead: {
      en: "Three and a half hours north-west of the capital, the road opens into Saudi Arabia's date country — a province of market towns, wadi farms and rest houses rather than a single destination. The first thing we need from you is not the region. It is the address.",
      ar: "على بعد ثلاث ساعات ونصف شمال غرب العاصمة، ينفتح الطريق على بلاد التمور في السعودية — منطقة من مدن الأسواق ومزارع الوادي والاستراحات، لا وجهة واحدة. وأول ما نحتاجه منك ليس اسم المنطقة، بل العنوان.",
    },
    photoCaption: {
      en: "Date City market, Buraydah",
      ar: "سوق مدينة التمور، بريدة",
    },
  },

  rail: [
    { label: { en: "Distance", ar: "المسافة" }, value: { en: "345 km", ar: "345 كم" } },
    { label: { en: "Driving time", ar: "زمن القيادة" }, value: { en: "3 hrs 30 min", ar: "3 ساعات و30 د" } },
    { label: { en: "From", ar: "يبدأ من" }, value: { en: "600 SAR", ar: "600 ريال" } },
    { label: { en: "Towns served", ar: "المدن المخدومة" }, value: { en: "Any address", ar: "أي عنوان" } },
  ],

  rateKey: "riyadhQassim",

  fareHeading: { en: "What the drive costs", ar: "كم تكلّف الرحلة" },
  fareLead: {
    en: "One price for the vehicle, not per seat, and the same price whether you are going to Buraydah or on to Ar Rass. Four people and four cases cost what one person costs.",
    ar: "سعر واحد للمركبة لا لكل مقعد، والسعر نفسه سواء كنت متجهًا إلى بريدة أو إلى الرس. أربعة أشخاص بأربع حقائب يكلّفون ما يكلّفه شخص واحد.",
  },
  vehicleNotes: [
    {
      en: "Two or three people with normal luggage. The usual booking on this road and the one most people want.",
      ar: "شخصان أو ثلاثة بأمتعة عادية. وهو الحجز المعتاد على هذا الطريق وما يريده معظم الناس.",
    },
    {
      en: "A family, or anyone heading past the tarmac to a farm or rest-house address.",
      ar: "عائلة، أو من يقصد عنوان مزرعة أو استراحة خلف الطريق المعبّد.",
    },
    {
      en: "Seven seats with the boot still usable — the choice when the cases are real and nobody wants to hold one.",
      ar: "سبعة مقاعد مع بقاء الصندوق صالحًا — الخيار حين تكون الحقائب كثيرة ولا أحد يريد حملها على حِجره.",
    },
    {
      en: "Available on this route, but priced per journey rather than from a published figure. Ask and we send a number.",
      ar: "متاح على هذا المسار، لكنه يُسعَّر لكل رحلة لا من رقم منشور. اسألنا ونرسل السعر.",
    },
  ],

  board: {
    heading: { en: "Qassim is six towns, not one", ar: "القصيم ست مدن لا مدينة واحدة" },
    lead: {
      en: "Most enquiries arrive saying \"Qassim\" and mean somewhere specific inside it. These are the places people actually ask for. All of them are quoted the same way — give us the town and the address, and the price is to that door.",
      ar: "تصل معظم الاستفسارات بكلمة «القصيم» وتعني مكانًا بعينه داخلها. وهذه هي الأماكن التي يطلبها الناس فعلًا. وكلها تُسعَّر بالطريقة نفسها — أعطنا المدينة والعنوان، ويكون السعر إلى ذلك الباب.",
    },
    towns: [
      {
        name: { en: "Buraydah", ar: "بريدة" },
        arabicName: "بريدة",
        position: { en: "The regional capital", ar: "عاصمة المنطقة" },
        why: {
          en: "Where most journeys end: the hospitals, Qassim University, the date market and almost all of the hotel stock. It has a page of its own with the drive itself set out stage by stage.",
          ar: "حيث تنتهي معظم الرحلات: المستشفيات وجامعة القصيم وسوق التمور وجُلّ الفنادق. ولها صفحة خاصة تعرض الرحلة نفسها مرحلة بمرحلة.",
        },
        routeKey: "riyadhToBuraydah",
      },
      {
        name: { en: "Unaizah", ar: "عنيزة" },
        arabicName: "عنيزة",
        position: { en: "A short drive south-west of Buraydah", ar: "على مسافة قصيرة جنوب غرب بريدة" },
        why: {
          en: "The region's second city and a destination in its own right, asked for by name far more often than as a side trip. Old quarters, its own hotels, and a steady flow of visitors between it and Buraydah.",
          ar: "ثاني مدن المنطقة ووجهة بحد ذاتها، تُطلب باسمها أكثر بكثير من كونها زيارة جانبية. أحياء قديمة وفنادق خاصة بها، وحركة زوار مستمرة بينها وبين بريدة.",
        },
        routeKey: "unaizah",
      },
      {
        name: { en: "Ar Rass", ar: "الرس" },
        arabicName: "الرس",
        position: { en: "West again, beyond Unaizah", ar: "غربًا مجددًا، خلف عنيزة" },
        why: {
          en: "The furthest of the commonly asked-for towns, which makes it the one where saying \"Qassim\" instead of \"Ar Rass\" will cost you time on the day. Name it when you enquire and the quote accounts for it.",
          ar: "أبعد المدن المطلوبة عادةً، ولهذا هي المدينة التي يكلّفك فيها قول «القصيم» بدل «الرس» وقتًا في يوم السفر. اذكرها عند الاستفسار ويراعيها العرض.",
        },
      },
      {
        name: { en: "Al Bukayriyah", ar: "البكيرية" },
        arabicName: "البكيرية",
        position: { en: "West of Buraydah", ar: "غرب بريدة" },
        why: {
          en: "Often paired with Unaizah in a single day of family visits. If you want more than one stop, say so at the enquiry — the waiting goes into the price rather than onto the bill afterwards.",
          ar: "تُجمع غالبًا مع عنيزة في يوم واحد من الزيارات العائلية. وإن أردت أكثر من توقف فاذكره عند الاستفسار — يُدرَج الانتظار في السعر لا في الفاتورة بعد ذلك.",
        },
      },
      {
        name: { en: "Al Mithnab", ar: "المذنب" },
        arabicName: "المذنب",
        position: { en: "South-east, nearest the Riyadh road", ar: "جنوب شرق، الأقرب إلى طريق الرياض" },
        why: {
          en: "The first of the towns you come to from the capital, which makes it the easiest to add as a stop on the way in rather than a detour once you have arrived.",
          ar: "أول المدن التي تصلها قادمًا من العاصمة، ما يجعلها الأسهل لإضافتها كتوقف في الطريق بدل أن تكون التفافًا بعد الوصول.",
        },
      },
      {
        name: { en: "Al Badayea", ar: "البدائع" },
        arabicName: "البدائع",
        position: { en: "Farm country north-west of Buraydah", ar: "أرض المزارع شمال غرب بريدة" },
        why: {
          en: "More farms and rest houses than streets. Addresses here are the ones least likely to resolve on a map, so a pin matters more than a name.",
          ar: "مزارع واستراحات أكثر من شوارع. والعناوين هنا هي الأقل احتمالًا للظهور على الخريطة، فالموقع المحدد أهم من الاسم.",
        },
      },
    ],
    footnote: {
      en: "Not on the list? It does not change how this works. Qassim is priced as one region on our rate card, and the published figures above are what we start from wherever in it you are going. The 345 km is the regional figure from that card; Buraydah itself sits a little further on, nearer 360 km by road, which is why the city has a page with its own numbers.",
      ar: "وجهتك ليست في القائمة؟ لا يغيّر ذلك شيئًا. فالقصيم مُسعَّرة كمنطقة واحدة في جدول أسعارنا، والأرقام المنشورة أعلاه هي ما نبدأ منه أينما كانت وجهتك داخلها. والـ345 كم هي رقم المنطقة من ذلك الجدول؛ أما بريدة نفسها فتقع أبعد قليلًا، قرابة 360 كم برًّا، ولهذا للمدينة صفحة بأرقامها الخاصة.",
    },
  },

  shape: {
    heading: { en: "One road in, then it branches", ar: "طريق واحد للدخول، ثم يتفرّع" },
    lead: {
      en: "Everyone travelling from Riyadh to Qassim shares the same road for most of the way. What differs is where you leave it — and that is the part worth settling before the car moves.",
      ar: "كل من يسافر من الرياض إلى القصيم يشترك في الطريق نفسه معظم المسافة. والفرق هو أين تتركه — وهذا هو الجزء الذي يستحق الحسم قبل أن تتحرك السيارة.",
    },
    rows: [
      {
        marker: { en: "The trunk", ar: "الجذع" },
        title: { en: "North-west out of the capital", ar: "شمال غربًا خارج العاصمة" },
        body: {
          en: "The long, uneventful part, and the reason this journey is easy to under-plan. It is open highway across level country with service stops at sensible intervals, and it behaves the same whichever Qassim town you are aiming at. The only variable that matters here is when you left Riyadh.",
          ar: "الجزء الطويل الرتيب، وهو سبب سهولة التقليل من شأن التخطيط لهذه الرحلة. طريق سريع مفتوح عبر أرض مستوية مع محطات خدمة على فترات معقولة، ويتصرف بالطريقة نفسها أيًّا كانت مدينة القصيم التي تقصدها. والمتغيّر الوحيد المهم هنا هو متى غادرت الرياض.",
        },
      },
      {
        marker: { en: "The branch", ar: "التفرّع" },
        title: { en: "Where the towns separate", ar: "حيث تفترق المدن" },
        body: {
          en: "Towards the end the single road becomes a set of them, and Buraydah, Unaizah, Ar Rass and the farm districts stop sharing a direction. A destination given as \"Qassim\" has to be resolved here, at the point where guessing wrong costs the most. Given in advance, it costs nothing at all.",
          ar: "قرب النهاية يتحول الطريق الواحد إلى عدة طرق، وتكفّ بريدة وعنيزة والرس وأحياء المزارع عن مشاركة اتجاه واحد. والوجهة المذكورة بوصفها «القصيم» يجب أن تُحسم هنا، عند النقطة التي يكلّف فيها الخطأ أكثر ما يكلّف. أما إن ذُكرت مسبقًا فلا تكلّف شيئًا.",
        },
      },
      {
        marker: { en: "The last mile", ar: "الميل الأخير" },
        title: { en: "Streets, or a track to a farm", ar: "شوارع، أو طريق ترابي إلى مزرعة" },
        body: {
          en: "In the towns this is ordinary city driving. Outside them it often is not: rest houses and farms sit off unnamed turnings, and a name alone can leave a driver circling in the dark. A dropped pin solves it outright, and it is the single most useful thing you can send us.",
          ar: "داخل المدن تكون هذه قيادة حضرية عادية. أما خارجها فغالبًا لا: تقع الاستراحات والمزارع خلف منعطفات بلا أسماء، والاسم وحده قد يترك السائق يدور في الظلام. والموقع المحدد يحل ذلك تمامًا، وهو أنفع شيء يمكن أن ترسله إلينا.",
        },
      },
    ],
  },

  seasons: {
    heading: { en: "The Qassim year", ar: "سنة القصيم" },
    lead: {
      en: "This is farming country, so the calendar changes the journey in ways it does not on other routes. None of this is a reason to stay away. It is a reason to say which month you are travelling in when you ask for a price.",
      ar: "هذه أرض زراعة، ولذلك يغيّر التقويم الرحلة بطرق لا يفعلها في مسارات أخرى. ولا شيء من هذا سبب للامتناع عن السفر، بل سبب لذكر الشهر الذي تسافر فيه حين تطلب السعر.",
    },
    entries: [
      {
        when: { en: "Around August to October", ar: "نحو أغسطس إلى أكتوبر" },
        title: { en: "Harvest, and the date season", ar: "الجذاذ وموسم التمور" },
        body: {
          en: "The region's busiest weeks. Buraydah's date market works at full volume and the roads into the city carry far more heavy trucks than usual. Buraydah also hosts a date festival in this window; the organisers announce the dates each year, so check those rather than trusting a figure printed on a website. Travelling then is normal — it simply needs more time allowed for the last stretch.",
          ar: "أكثر أسابيع المنطقة ازدحامًا. يعمل سوق تمور بريدة بكامل طاقته، وتحمل الطرق المؤدية إلى المدينة شاحنات أكثر بكثير من المعتاد. كما تستضيف بريدة مهرجانًا للتمور في هذه الفترة؛ ويعلن المنظّمون مواعيده كل سنة، فتحقق منها بدل الوثوق برقم مطبوع على موقع. والسفر حينها أمر عادي — لكنه يحتاج وقتًا إضافيًا للمرحلة الأخيرة فقط.",
        },
      },
      {
        when: { en: "Roughly November to February", ar: "من نوفمبر إلى فبراير تقريبًا" },
        title: { en: "Cold nights and rest houses", ar: "ليالٍ باردة واستراحات" },
        body: {
          en: "Qassim gets genuinely cold after dark, more so than Riyadh, and this is when rest-house and camping addresses outside the towns become a large share of what people book. Those are the journeys where the drop-off is a pin rather than a street, and where an SUV earns its difference over a sedan.",
          ar: "تبرد القصيم فعلًا بعد المغيب، أكثر من الرياض، وفي هذا الوقت تصبح عناوين الاستراحات والتخييم خارج المدن حصة كبيرة مما يحجزه الناس. وهذه هي الرحلات التي يكون فيها موضع النزول موقعًا محددًا لا شارعًا، والتي يثبت فيها الدفع الرباعي فرقه عن السيدان.",
        },
      },
      {
        when: { en: "After the winter rain", ar: "بعد مطر الشتاء" },
        title: { en: "The short green weeks", ar: "أسابيع الخُضرة القصيرة" },
        body: {
          en: "When the rains have been good the open country between the towns greens over for a few weeks in late winter and early spring, and day traffic out of Riyadh rises sharply at weekends. It is the prettiest time to make this drive and the hardest to book at short notice.",
          ar: "حين تكون الأمطار جيدة تخضرّ الأرض المفتوحة بين المدن لأسابيع قليلة في أواخر الشتاء وأوائل الربيع، وترتفع حركة رحلات اليوم الواحد من الرياض بحدة في نهايات الأسبوع. وهو أجمل وقت لقطع هذا الطريق وأصعبه حجزًا في وقت قصير.",
        },
      },
    ],
    footnote: {
      en: "Months are the pattern, not a promise. Rainfall varies year to year and festival dates are the organisers' to announce — we plan around what you tell us, and we do not publish anyone else's calendar as if it were ours.",
      ar: "الأشهر نمط لا وعد. فالأمطار تتفاوت من سنة إلى أخرى ومواعيد المهرجانات من شأن المنظّمين إعلانها — ونحن نخطط وفق ما تخبرنا به، ولا ننشر تقويم غيرنا وكأنه تقويمنا.",
    },
  },

  guide: {
    heading: { en: "A traveller's guide to getting this right", ar: "دليل المسافر لإتقان هذه الرحلة" },
    lead: {
      en: "Nothing here is a rule we are imposing. It is what separates the Qassim bookings that go smoothly from the ones that lose an hour at the end, collected from the journeys we are actually asked to make.",
      ar: "لا شيء هنا قاعدة نفرضها. بل هو ما يفصل حجوزات القصيم التي تمضي بسلاسة عن تلك التي تخسر ساعة في نهايتها، مجموعًا من الرحلات التي يُطلب منا تنفيذها فعلًا.",
    },
    columns: [
      {
        title: { en: "Settle before you book", ar: "احسمه قبل الحجز" },
        rows: [
          {
            item: { en: "The town, by name", ar: "المدينة، بالاسم" },
            detail: {
              en: "\"Qassim\" is a province. Buraydah, Unaizah, Ar Rass and Al Bukayriyah point in different directions once the road splits, and the difference is real driving time.",
              ar: "«القصيم» منطقة. وبريدة وعنيزة والرس والبكيرية تشير إلى اتجاهات مختلفة بعد تفرّع الطريق، والفرق زمن قيادة حقيقي.",
            },
          },
          {
            item: { en: "A pin for anything rural", ar: "موقع محدد لأي عنوان ريفي" },
            detail: {
              en: "Farms, rest houses and wedding halls outside the towns frequently have no address a map will find. Send the location, not the name.",
              ar: "المزارع والاستراحات وقاعات الأفراح خارج المدن كثيرًا ما لا يكون لها عنوان تجده الخريطة. أرسل الموقع لا الاسم.",
            },
          },
          {
            item: { en: "Whether the car waits", ar: "هل تنتظر السيارة" },
            detail: {
              en: "A great many Qassim trips are out and back in a day. That is a day booking with the waiting inside the price, which is a different quote from two one-way journeys — decide which you want before you ask.",
              ar: "كثير جدًا من رحلات القصيم ذهاب وعودة في اليوم نفسه. وذلك حجز يوم واحد مع إدراج الانتظار في السعر، وهو عرض مختلف عن رحلتين منفصلتين — قرّر ما تريده قبل أن تسأل.",
            },
          },
          {
            item: { en: "How many stops", ar: "كم عدد التوقفات" },
            detail: {
              en: "Two towns in one day is a common ask and an easy yes, but only if it is priced as that. Added at the kerb it becomes an argument nobody wanted.",
              ar: "مدينتان في يوم واحد طلب شائع وإجابته سهلة بالموافقة، لكن بشرط أن يُسعَّر كذلك. أما إضافته عند الرصيف فيصير خلافًا لم يُرده أحد.",
            },
          },
        ],
      },
      {
        title: { en: "Worth knowing on the day", ar: "ما يستحق معرفته يوم السفر" },
        rows: [
          {
            item: { en: "Leave earlier than the arithmetic says", ar: "اخرج أبكر مما يقوله الحساب" },
            detail: {
              en: "Three and a half hours is driving time on an open road. Getting out of Riyadh, one proper break and finding the address at the far end are all real, and none of them are in that figure.",
              ar: "الثلاث ساعات والنصف زمن قيادة على طريق مفتوح. أما الخروج من الرياض واستراحة حقيقية وإيجاد العنوان في الطرف الآخر فكلها حقيقية، ولا شيء منها داخل ذلك الرقم.",
            },
          },
          {
            item: { en: "There is one natural break", ar: "هناك استراحة طبيعية واحدة" },
            detail: {
              en: "Service areas sit at reasonable intervals along the route with fuel, food and prayer facilities. Say if you want a longer stop and it goes into the plan.",
              ar: "تقع مناطق الخدمة على فترات معقولة على طول المسار، فيها وقود وطعام ومصليات. واذكر إن أردت توقفًا أطول فيُدرَج في الخطة.",
            },
          },
          {
            item: { en: "Luggage is the usual surprise", ar: "الأمتعة هي المفاجأة المعتادة" },
            detail: {
              en: "People come back from Qassim with more than they left with — boxes of dates are heavy and they are not hand luggage. If that is likely, book the vehicle for the return, not the outbound.",
              ar: "يعود الناس من القصيم بأكثر مما ذهبوا به — فصناديق التمر ثقيلة وليست أمتعة يد. وإن كان ذلك مرجّحًا فاحجز المركبة على أساس العودة لا الذهاب.",
            },
          },
          {
            item: { en: "Agree the price in writing", ar: "اتفق على السعر كتابةً" },
            detail: {
              en: "Published figures are starting prices for the vehicle, one way. Get the number for your actual journey in a message before the day, so there is nothing to discuss at the door.",
              ar: "الأرقام المنشورة أسعار بداية للمركبة ذهابًا. احصل على رقم رحلتك الفعلية في رسالة قبل اليوم، فلا يبقى ما يُناقَش عند الباب.",
            },
          },
        ],
      },
    ],
  },

  faqHeading: {
    en: "Travelling to Qassim: what people ask",
    ar: "السفر إلى القصيم: ما يسأل عنه الناس",
  },

  faqs: [
    {
      question: {
        en: "Is Qassim the same thing as Buraydah?",
        ar: "هل القصيم هي نفسها بريدة؟",
      },
      answer: {
        en: "No. Qassim is a region of Saudi Arabia and Buraydah is the city at the centre of it, in the way that Riyadh is a city inside a province of the same name. Most people who book \"Riyadh to Qassim\" are going to Buraydah, but a large minority are going to Unaizah, Ar Rass, Al Bukayriyah or a farm outside all of them. If Buraydah is your destination, the Riyadh to Buraydah page covers that drive in more detail than this one does.",
        ar: "لا. القصيم منطقة في السعودية وبريدة هي المدينة في مركزها، كما أن الرياض مدينة داخل منطقة تحمل الاسم نفسه. ومعظم من يحجزون «من الرياض إلى القصيم» وجهتهم بريدة، لكن نسبة كبيرة منهم يقصدون عنيزة أو الرس أو البكيرية أو مزرعة خارجها جميعًا. وإن كانت بريدة وجهتك فصفحة «الرياض إلى بريدة» تغطي تلك الرحلة بتفصيل أكبر من هذه الصفحة.",
      },
    },
    {
      question: {
        en: "Does it cost more to go to Ar Rass or Unaizah than to Buraydah?",
        ar: "هل الذهاب إلى الرس أو عنيزة أغلى من الذهاب إلى بريدة؟",
      },
      answer: {
        en: "Our rate card prices Qassim as one region, so the published figures on this page are the starting point for any town in it. What changes a quote is the specific address, whether the car waits for you, and whether you want more than one stop — not which name you give the region. Tell us where you are actually going and we send the number for that journey.",
        ar: "يُسعّر جدول أسعارنا القصيم كمنطقة واحدة، فالأرقام المنشورة في هذه الصفحة هي نقطة البداية لأي مدينة فيها. وما يغيّر العرض هو العنوان تحديدًا، وهل تنتظرك السيارة، وهل تريد أكثر من توقف — لا أي اسم تطلقه على المنطقة. أخبرنا بوجهتك الفعلية ونرسل رقم تلك الرحلة.",
      },
    },
    {
      question: {
        en: "Can one booking cover several Qassim towns in a day?",
        ar: "هل يمكن لحجز واحد أن يغطي عدة مدن في القصيم في يوم؟",
      },
      answer: {
        en: "Yes, and it is a common request — family visits across Buraydah, Unaizah and Al Bukayriyah in one day are a normal shape for this booking. It is arranged as a day hire rather than as separate transfers, with the waiting and the extra driving in the quoted price. Give us the towns and roughly how long you expect at each, and the price reflects the whole day rather than growing as it goes.",
        ar: "نعم، وهو طلب شائع — فالزيارات العائلية بين بريدة وعنيزة والبكيرية في يوم واحد شكل معتاد لهذا الحجز. ويُرتَّب كتأجير يوم لا كرحلات منفصلة، مع إدراج الانتظار والقيادة الإضافية في السعر المعروض. أعطنا المدن ومدة بقائك التقريبية في كل منها، فيعكس السعر اليوم كاملًا بدل أن يتضخم أثناءه.",
      },
    },
    {
      question: {
        en: "Can you collect from a farm or rest house outside the towns?",
        ar: "هل يمكنكم الاستقبال من مزرعة أو استراحة خارج المدن؟",
      },
      answer: {
        en: "Yes, and a good share of Qassim journeys end at exactly that kind of address. The thing that makes it work is a dropped location rather than a name — many rest houses and farms sit off turnings that do not appear on a map, and a driver who has only a name can lose half an hour within sight of the gate. Send the pin in the enquiry and it stops being a problem. Tell us too if the last stretch is unpaved, so the right vehicle is sent.",
        ar: "نعم، وحصة جيدة من رحلات القصيم تنتهي عند هذا النوع من العناوين تحديدًا. وما يجعل الأمر ينجح هو إرسال موقع محدد لا اسم — فكثير من الاستراحات والمزارع تقع خلف منعطفات لا تظهر على الخريطة، والسائق الذي لا يملك سوى اسم قد يضيّع نصف ساعة على مرمى البصر من البوابة. أرسل الموقع في الاستفسار وتنتهي المشكلة. وأخبرنا أيضًا إن كانت المرحلة الأخيرة غير معبّدة، ليُرسَل المركبة المناسبة.",
      },
    },
    {
      question: {
        en: "When is the date harvest, and will it affect my journey?",
        ar: "متى موسم جذاذ التمور، وهل يؤثر في رحلتي؟",
      },
      answer: {
        en: "The harvest runs roughly from August into October, and Buraydah holds a date festival within that window whose dates the organisers announce each year — check their announcement rather than any figure printed on a travel site, ours included. The effect on the drive is heavier truck traffic on the approaches and a slower last stretch into the city, not a closed road. Mention that you are travelling then and the extra time is built into the plan instead of being discovered on the day.",
        ar: "يمتد الجذاذ من أغسطس تقريبًا إلى أكتوبر، وتقيم بريدة مهرجانًا للتمور في تلك الفترة يعلن المنظّمون مواعيده كل سنة — فتحقق من إعلانهم لا من أي رقم مطبوع على موقع سفر، بما في ذلك موقعنا. وأثر ذلك على الرحلة حركة شاحنات أكثف على المداخل ومرحلة أخيرة أبطأ إلى المدينة، لا طريق مغلق. اذكر أنك مسافر حينها فيُدرَج الوقت الإضافي في الخطة بدل اكتشافه في يوم السفر.",
      },
    },
    {
      question: {
        en: "Should I fly to Qassim airport instead of driving from Riyadh?",
        ar: "هل أطير إلى مطار القصيم بدل القيادة من الرياض؟",
      },
      answer: {
        en: "It depends on where in the region you are heading and how much you are carrying. Prince Nayef bin Abdulaziz Regional Airport serves the region and we handle it like any other address in either direction, so flying one way and driving the other is a perfectly normal arrangement and both legs can be quoted together. For a family with luggage going to a farm address, the car door to door is usually the simpler answer. Schedules and fares are the airlines' to publish and we do not reproduce them.",
        ar: "يعتمد على وجهتك داخل المنطقة وحجم ما تحمله. فمطار الأمير نايف بن عبدالعزيز الإقليمي يخدم المنطقة، ونتعامل معه كأي عنوان آخر في كلا الاتجاهين، فالطيران في اتجاه والقيادة في الآخر ترتيب طبيعي تمامًا ويمكن تسعير المرحلتين معًا. أما لعائلة بأمتعة متجهة إلى عنوان مزرعة فالسيارة من الباب إلى الباب هي الأبسط عادةً. والمواعيد والأسعار من شأن شركات الطيران نشرها ولا نعيد نحن نشرها.",
      },
    },
    {
      question: {
        en: "What does \"from 600 SAR\" actually include?",
        ar: "ماذا يشمل «من 600 ريال» فعلًا؟",
      },
      answer: {
        en: "It is a starting price for the whole vehicle, one way, for the sedan category — not a per-person fare and not a return. It assumes a straightforward town address and no waiting. A larger vehicle, a rural address, a return the same day, extra stops or travel during the harvest can all move it, which is why the number you should rely on is the written one we send for your journey rather than the one printed here.",
        ar: "هو سعر بداية للمركبة كاملة، ذهابًا فقط، لفئة السيدان — لا أجرة للشخص ولا رحلة ذهاب وعودة. ويفترض عنوانًا حضريًا مباشرًا ودون انتظار. أما المركبة الأكبر أو العنوان الريفي أو العودة في اليوم نفسه أو التوقفات الإضافية أو السفر في موسم الجذاذ فكلها قد تحرّكه، ولهذا فالرقم الذي ينبغي أن تعتمد عليه هو المكتوب الذي نرسله لرحلتك لا المطبوع هنا.",
      },
    },
  ],

  related: [
    {
      routeKey: "qassimToRiyadh",
      label: { en: "Qassim to Riyadh", ar: "القصيم إلى الرياض" },
      note: {
        en: "The journey home, where the deadline is in Riyadh and the load is bigger than it was.",
        ar: "رحلة العودة، حيث الموعد النهائي في الرياض والحمولة أكبر مما كانت.",
      },
    },
    {
      routeKey: "riyadhToBuraydah",
      label: { en: "Riyadh to Buraydah", ar: "الرياض إلى بريدة" },
      note: {
        en: "The city itself, with the drive north set out stage by stage and an honest car-or-train comparison.",
        ar: "المدينة نفسها، مع عرض الرحلة شمالًا مرحلة بمرحلة ومقارنة صادقة بين السيارة والقطار.",
      },
    },
    {
      routeKey: "qassimAirport",
      label: { en: "Qassim airport transfers", ar: "توصيل مطار القصيم" },
      note: {
        en: "Prince Nayef bin Abdulaziz Regional Airport, if you are flying one leg instead of driving it.",
        ar: "مطار الأمير نايف بن عبدالعزيز الإقليمي، إن كنت ستطير إحدى المرحلتين بدل قيادتها.",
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
  ],

  cta: {
    eyebrow: { en: "Give us the address", ar: "أعطنا العنوان" },
    heading: {
      en: "Get a written price for your Qassim journey",
      ar: "احصل على سعر مكتوب لرحلتك إلى القصيم",
    },
    body: {
      en: "Tell us the town or send a pin, the date, how many are travelling, and whether the car should wait. We reply with a price for that journey and a departure time that accounts for the day you have chosen.",
      ar: "أخبرنا بالمدينة أو أرسل موقعًا، والتاريخ، وعدد المسافرين، وهل ينبغي أن تنتظر السيارة. ونرد بسعر لتلك الرحلة ووقت انطلاق يراعي اليوم الذي اخترته.",
    },
    button: { en: "Get a Qassim quote", ar: "اطلب سعر رحلة القصيم" },
  },
};
