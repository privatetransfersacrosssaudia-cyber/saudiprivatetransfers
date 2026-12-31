import type { RoutePageContent } from "@/lib/content/riyadh/types";

/**
 * Dammam to Hofuf.
 *
 * ## Coverage
 *
 * Priced on sheet row 38, route 30, of the December 2026 partner rate card:
 * 160 km, 1 hour 45 min, one price both ways. The Al Ahsa hub's header
 * records why an intercity route to Al Ahsa exists at all — a November 2026
 * coverage message said we did not run them, and the December rate card
 * supersedes it. The Dammam hub's own "not offered" list never mentioned
 * intercity routes, so there is nothing to reconcile at this end.
 *
 * ## The organising idea
 *
 * /riyadh-to-hofuf/ already owns the argument that Al Ahsa is a region and
 * not an address, and that page is linked rather than paraphrased. What is
 * true here and nowhere else on the site is the shape of the day: an hour
 * and three quarters each way makes the out-and-back the normal booking
 * rather than an unusual request. So the signature element is that shape,
 * drawn symmetrically, with the only honest gap in it left open — we publish
 * no waiting-time allowance, and a tidy diagram must not imply one.
 *
 * ## The price, which is not shaped like the others
 *
 * The mid-size SUV is the only vehicle with a printed figure on this row.
 * Every other row on the card where the sedan reads "Ask us" is a
 * cross-border route — Dubai, Doha, Bahrain, Kuwait — which makes this the
 * only domestic journey priced that way. The card gives no reason. None is
 * invented here: the page says what the figure is (a five-seat SUV price),
 * says the sedan is quoted on asking, and stops. Reading 700 SAR as a sedan
 * price is the one mistake this page exists to prevent.
 *
 * ## Figures checked, and one claim withdrawn
 *
 * An early draft called this the shortest intercity journey on the site. It
 * is not: Dammam–Bahrain is 77–81 km and Makkah–Taif is 88 km. The page
 * makes no superlative claim about length and talks about the hour and
 * three quarters instead, which is the fact that actually matters.
 *
 * ## Other sourced facts
 *
 * - Dammam is the capital of the Eastern Province — Saudipedia, via the
 *   Dammam hub's research.
 * - King Fahd International Airport is about 36 km from Dammam — Saudipedia,
 *   the rounded figure the Dammam hub already publishes.
 * - Hofuf is the seat of the Al-Ahsa Governorate and the second-largest city
 *   in the Eastern Province after Dammam — English Wikipedia, "Hofuf".
 * - The oasis: UNESCO's World Heritage dataset, inscribed 2018, 2.5 million
 *   date palms, the largest in the world.
 *
 * ## Deliberately absent
 *
 * - **No highway number.** Nothing readable names this road.
 * - **No train time.** SAR returns 401 to automated requests; both cities
 *   are on the same line and the page says only that.
 * - **No station pickup**, matching both hubs.
 * - **No waiting-time allowance**, anywhere, in any wording.
 * - **No Al Khobar or Dhahran price.** The card prices "Dammam" for this
 *   route, and prices Al Khobar as its own origin elsewhere, so a start in
 *   either of the neighbouring cities is quoted on asking rather than
 *   assumed to match.
 */
export const dammamToHofuf: RoutePageContent = {
  routeKey: "dammamToHofuf",
  imageKey: "dest-dammam",

  seo: {
    // Measured on the rendered page: EN title 50, AR title 50, EN description
    // 153, AR description 133. Ceilings are 60 and 155.
    title: {
      en: "Dammam to Hofuf Private Transfer | Al Ahsa in 1h45",
      ar: "نقل خاص من الدمام إلى الهفوف | الأحساء في ساعة و45",
    },
    description: {
      en: "Private car from Dammam to Hofuf: 160 km, about an hour and three quarters, door to door in Al Ahsa. Same price back. Written quotation, no payment here.",
      ar: "سيارة خاصة من الدمام إلى الهفوف: 160 كم في نحو ساعة وثلاثة أرباع، من الباب إلى الباب في الأحساء. والعودة بالسعر نفسه. وعرض سعر مكتوب.",
    },
  },

  crumbLabel: { en: "Dammam to Hofuf", ar: "الدمام إلى الهفوف" },

  hero: {
    eyebrow: { en: "Eastern Province · inside the region", ar: "المنطقة الشرقية · داخل المنطقة" },
    h1: {
      en: "Dammam to Hofuf private transfer",
      ar: "نقل خاص من الدمام إلى الهفوف",
    },
    lead: {
      en: "An hour and three quarters inland, from the provincial capital to the oasis at the other end of the same province. Short enough that most people booking it are planning to be home again by evening — so this page is written around the whole day rather than around one drive.",
      ar: "ساعة وثلاثة أرباع إلى الداخل، من عاصمة المنطقة إلى الواحة في طرفها الآخر. وهي من القصر بحيث إن أكثر من يحجزها ينوي العودة إلى بيته مساءً — فكُتبت هذه الصفحة حول اليوم كله لا حول رحلة واحدة.",
    },
  },

  stats: [
    {
      label: { en: "Distance", ar: "المسافة" },
      value: { en: "160 km", ar: "160 كم" },
      note: {
        en: "Both ends inside the Eastern Province — the only domestic pair on the rate card where that is true.",
        ar: "طرفاها داخل المنطقة الشرقية — وهي الزوج المحلي الوحيد في قائمة الأسعار الذي يصدق فيه ذلك.",
      },
    },
    {
      label: { en: "Typical driving time", ar: "زمن القيادة المعتاد" },
      value: { en: "1 hour 45 min", ar: "ساعة و45 دقيقة" },
      note: {
        en: "Each way, driving only, in normal conditions. Doubled for a day return, and that is before anything you are actually going for.",
        ar: "في كل اتجاه، قيادةً فقط وفي الأحوال المعتادة. ويتضاعف في رحلة اليوم الواحد، وذلك قبل ما ذهبت من أجله أصلًا.",
      },
    },
    {
      label: { en: "Published price", ar: "السعر المنشور" },
      value: { en: "700 SAR", ar: "700 ريال" },
      note: {
        en: "For a mid-size SUV, up to five passengers — the only vehicle with a printed figure on this row. A sedan is quoted on asking. Do not read 700 as a sedan price.",
        ar: "لسيارة دفع رباعي متوسطة تتسع لخمسة ركاب — وهي المركبة الوحيدة التي لها رقم مطبوع في هذا السطر. والسيدان تُسعَّر عند الطلب. فلا تقرأ الـ700 سعرًا للسيدان.",
      },
    },
    {
      label: { en: "Coming back", ar: "العودة" },
      value: { en: "Same price", ar: "السعر نفسه" },
      note: {
        en: "The card marks this route as one price in both directions, so the return leg costs what the outbound costs. Ask for both in one enquiry.",
        ar: "تضع القائمة لهذا المسار سعرًا واحدًا في الاتجاهين، فرحلة العودة بما تكلفه رحلة الذهاب. فاطلبهما في طلب واحد.",
      },
    },
  ],

  statsChecked: {
    en: "Distance, driving time and prices are the owner's December 2026 rate card; the city and oasis figures were last checked against published sources in December 2026.",
    ar: "المسافة وزمن القيادة والأسعار من قائمة أسعار المالك لديسمبر 2026، وروجعت أرقام المدينة والواحة على المصادر المنشورة في ديسمبر 2026.",
  },

  overview: {
    heading: {
      en: "A journey the province makes to itself",
      ar: "رحلة تقطعها المنطقة إلى نفسها",
    },
    paragraphs: [
      {
        en: "Dammam is the capital of the Eastern Province and Hofuf is the seat of its largest governorate, and the two sit an hour and three quarters apart. Of all the priced journeys on this site, this is the only one where both ends are inside the same region — everything else crosses from one part of the country to another, or out of it altogether.",
        ar: "الدمام عاصمة المنطقة الشرقية، والهفوف مقر أكبر محافظاتها، وبينهما ساعة وثلاثة أرباع. ومن بين كل الرحلات المسعَّرة في هذا الموقع، هذه وحدها التي يقع طرفاها داخل المنطقة نفسها — وسائرها يعبر من جزء من البلاد إلى آخر، أو يخرج منها.",
      },
      {
        en: "That changes what the booking is for. Nobody takes a hotel for a journey of this length. People go down for a morning of work and come back, or for an appointment at a hospital, or to see family, or because it is Friday and the oasis is a pleasant place to spend a day. The characteristic booking here is not a transfer; it is a day, with a drive at each end of it.",
        ar: "وذلك يغير ما الحجز من أجله. فلا أحد يحجز فندقًا لرحلة بهذا الطول. وإنما ينزل الناس لصباح عمل ثم يعودون، أو لموعد في مستشفى، أو لزيارة أهل، أو لأن اليوم جمعة والواحة مكان طيب يُقضى فيه يوم. فالحجز المعتاد هنا ليس توصيلة، بل يوم، في طرفيه رحلة.",
      },
      {
        en: "So the section below sets out that shape honestly: what is fixed, what is not, and the one part of it we will not put a number on in advance. We do not publish a waiting-time allowance anywhere on this site, and we are not going to start on the page where it would be most tempting.",
        ar: "ولذلك يعرض القسم التالي تلك الصورة بصدق: ما الثابت فيها، وما ليس بثابت، والجزء الذي لن نضع له رقمًا سلفًا. فنحن لا ننشر بدل انتظار في أي موضع من هذا الموقع، ولن نبدأ بالصفحة التي يكون ذلك فيها أشد إغراءً.",
      },
      {
        en: "One thing this page does not repeat: Al Ahsa is a governorate, an oasis and — in ordinary speech — the city of Hofuf itself, and sorting out which one you mean matters more here than almost anything else about the booking. Our Riyadh to Hofuf page lays that out properly, and it is the same at this end of the road.",
        ar: "وأمر لا تعيده هذه الصفحة: الأحساء محافظة وواحة، وفي الكلام العادي مدينة الهفوف نفسها، وتمييز أيها تقصد أهم هنا من كل ما عدا ذلك في الحجز تقريبًا. وصفحة «الرياض إلى الهفوف» تبسط ذلك على وجهه، والأمر نفسه في هذا الطرف من الطريق.",
      },
    ],
  },

  dayReturn: {
    heading: { en: "There and back, in one day", ar: "ذهابًا وإيابًا في يوم واحد" },
    lead: {
      en: "The two drives are known and fixed. The hours in the middle are yours, and they are the part we quote around rather than guess at.",
      ar: "الرحلتان معلومتان ثابتتان. والساعات التي بينهما لك، وهي ما نُسعِّر حوله لا ما نُخمِّنه.",
    },
    outbound: {
      label: { en: "Out to Hofuf", ar: "ذهابًا إلى الهفوف" },
      distance: { en: "160 km", ar: "160 كم" },
      duration: { en: "1 hr 45 min", ar: "ساعة و45 دقيقة" },
    },
    middle: {
      label: { en: "Your hours in Al Ahsa", ar: "ساعاتك في الأحساء" },
      detail: {
        en: "A meeting, an appointment, a lunch, an afternoon. However many hours it is, tell us the number and it is built into one quotation. This is the part of the day with no figure printed on it, and that is deliberate.",
        ar: "اجتماع أو موعد أو غداء أو أصيل. فمهما بلغت الساعات، أخبرنا بعددها تُدرَج في عرض سعر واحد. وهذا هو الجزء من اليوم الذي لا رقم مطبوع عليه، وذلك عن قصد.",
      },
    },
    inbound: {
      label: { en: "Back to Dammam", ar: "عودةً إلى الدمام" },
      distance: { en: "160 km", ar: "160 كم" },
      duration: { en: "1 hr 45 min", ar: "ساعة و45 دقيقة" },
    },
    priceNote: {
      en: "The rate card marks this route as one price in both directions, so the return leg is not a surcharge.",
      ar: "تضع قائمة الأسعار لهذا المسار سعرًا واحدًا في الاتجاهين، فرحلة العودة ليست زيادة على السعر.",
    },
    boundary: {
      en: "We do not publish a waiting-time allowance — not here and not anywhere else on this site — so nothing on this page should be read as a number of free hours. A day of this shape is quoted as the one arrangement it is. Tell us roughly how long you need and you get a figure in writing before anything is booked.",
      ar: "ولا ننشر بدل انتظار — لا هنا ولا في أي موضع آخر من هذا الموقع — فلا يُقرأ شيء في هذه الصفحة على أنه عدد ساعات مجانية. واليوم بهذه الصورة يُسعَّر ترتيبًا واحدًا كما هو. فأخبرنا بما تحتاجه تقريبًا يصلك رقم مكتوب قبل أي حجز.",
    },
    footnote: {
      en: "Both drives are driving time on the direct route in normal conditions. Neither includes a stop, the last stretch to an address inside the oasis, or getting out of Dammam at a busy hour.",
      ar: "والرحلتان زمن قيادة على الطريق المباشر في الأحوال المعتادة. ولا تشملان توقفًا، ولا المقطع الأخير إلى عنوان داخل الواحة، ولا الخروج من الدمام في ساعة مزدحمة.",
    },
  },

  stages: {
    heading: { en: "How the drive goes", ar: "كيف تمضي الرحلة" },
    lead: {
      en: "In order, from a Dammam address to a drop-off inside the governorate, on the direct route and in normal conditions.",
      ar: "بالترتيب، من عنوان في الدمام إلى نقطة إنزال داخل المحافظة، على الطريق المباشر وفي الأحوال المعتادة.",
    },
    items: [
      {
        name: { en: "Out of the coastal cities", ar: "الخروج من مدن الساحل" },
        detail: {
          en: "Dammam, Al Khobar and Dhahran run into one another, so the first part of the journey depends on which of them you are actually in and at what hour. It is the least predictable stretch of a very predictable drive.",
          ar: "الدمام والخبر والظهران متصل بعضها ببعض، فأول الرحلة متعلق بأيها أنت فيه وفي أي ساعة. وهو أقل المقاطع قابلية للتوقع في رحلة شديدة القابلية للتوقع.",
        },
      },
      {
        name: { en: "Inland, away from the Gulf", ar: "إلى الداخل بعيدًا عن الخليج" },
        detail: {
          en: "The road turns away from the coast and the sea goes out of the window for the rest of the day. Open country, level, and short enough that nobody needs to plan a stop into it unless they want one.",
          ar: "ينعطف الطريق عن الساحل فيغيب البحر عن النافذة بقية اليوم. أرض مفتوحة منبسطة، وقصيرة بحيث لا يحتاج أحد إلى تخطيط توقف فيها إلا أن يشاء.",
        },
      },
      {
        name: { en: "The palms begin", ar: "حين يبدأ النخل" },
        detail: {
          en: "The approach to the oasis is the one part of this drive anybody describes afterwards. It is also the point at which a vague address starts to cost minutes rather than seconds.",
          ar: "الاقتراب من الواحة هو الجزء الوحيد من هذه الرحلة الذي يصفه الناس بعدها. وهو أيضًا الموضع الذي يبدأ فيه العنوان المبهم أن يكلف دقائق لا ثواني.",
        },
      },
      {
        name: { en: "Hofuf, Al-Mubarraz, or off a farm road", ar: "الهفوف أو المبرز أو طريق مزرعة" },
        detail: {
          en: "Three different endings to the same journey, and the only stretch the quotation cannot shorten. A district name, or a pin, settles it.",
          ar: "ثلاث نهايات مختلفة لرحلة واحدة، وهي المقطع الوحيد الذي لا يختصره عرض السعر. ويحسمه اسم حي أو موقع على الخريطة.",
        },
      },
    ],
  },

  interlude: {
    imageKey: "alahsa-qasr-ibrahim",
    quote: {
      en: "Less than two hours from the Gulf, and the ground under you has been farmed for a very long time.",
      ar: "أقل من ساعتين عن الخليج، والأرض تحتك مزروعة منذ أمد بعيد.",
    },
    support: {
      en: "Qasr Ibrahim in Hofuf, one of the twelve component parts of the World Heritage listing UNESCO made in 2018. We bring you to the city; the visiting is yours to arrange.",
      ar: "قصر إبراهيم في الهفوف، أحد العناصر الاثني عشر في تسجيل التراث العالمي الذي أقرته اليونسكو سنة 2018. نحن نوصلك إلى المدينة، والزيارة شأنك ترتبه.",
    },
  },

  pickup: {
    heading: { en: "Pickup in Dammam", ar: "الاستقبال في الدمام" },
    paragraphs: [
      {
        en: "Any address in the city, and King Fahd International — about 36 km out — at the same price, which is the rate card's standing rule for Dammam. Send the airline and the flight number rather than a clock time if you are coming off a flight.",
        ar: "أي عنوان في المدينة، ومطار الملك فهد الدولي — على نحو 36 كم — بالسعر نفسه، وتلك قاعدة قائمة الأسعار القائمة للدمام. وأرسل شركة الطيران ورقم الرحلة بدل ساعة بعينها إن كنت نازلًا من طائرة.",
      },
      {
        en: "If you are starting in Al Khobar or Dhahran rather than Dammam, say so and ask. The card prices this route from Dammam, and it prices Al Khobar as its own starting point elsewhere — so we quote that rather than assume the two match. The three cities are minutes apart, and we would still rather give you the real figure than a convenient one.",
        ar: "وإن كنت منطلقًا من الخبر أو الظهران لا من الدمام، فقل ذلك واسأل. فالقائمة تسعّر هذا المسار من الدمام، وتسعّر الخبر نقطة انطلاق قائمة بذاتها في موضع آخر — فنحن نُسعِّر ذلك ولا نفترض تطابق الاثنين. والمدن الثلاث بينها دقائق، ومع ذلك نؤثر أن نعطيك الرقم الحقيقي لا الرقم المريح.",
      },
    ],
  },

  dropoff: {
    heading: { en: "Arriving in Al Ahsa", ar: "الوصول إلى الأحساء" },
    paragraphs: [
      {
        en: "Name the city first — Hofuf or Al-Mubarraz — and then the district and the address. They are two separate cities, and at the end of a drive the difference between them is real minutes rather than a point of geography.",
        ar: "سمِّ المدينة أولًا — الهفوف أو المبرز — ثم الحي والعنوان. فهما مدينتان منفصلتان، وفي آخر الرحلة يكون الفرق بينهما دقائق حقيقية لا مسألة جغرافيا.",
      },
      {
        en: "For a farm, a rest house or anywhere off an oasis road, send a pin and a phone number that will answer. Places in the groves are often known by a family name or a landmark rather than by a street, and some of those roads are unlit after dark.",
        ar: "وللمزرعة أو الاستراحة أو أي موضع على طريق في الواحة، أرسل موقعًا على الخريطة ورقمًا يُجاب عليه. فمواضع البساتين تُعرف غالبًا باسم أسرة أو بمعلم لا بشارع، وبعض تلك الطرق غير مضاء بعد المغرب.",
      },
      {
        en: "Two drop-offs on the way, or an hour at a first address before a second, is one journey with the stop in the quotation rather than two bookings. On a day return that is usually what people actually want, so say it at the enquiry and it is priced that way from the start.",
        ar: "وإنزالان في الطريق، أو ساعة عند عنوان أول قبل ثانٍ، رحلة واحدة بتوقفها في عرض السعر لا حجزان. وفي رحلة اليوم الواحد هذا ما يريده الناس عادةً، فقله عند الطلب تُسعَّر هكذا من البداية.",
      },
    ],
  },

  practical: {
    heading: { en: "Worth settling before the day", ar: "ما يحسُن حسمه قبل الموعد" },
    items: [
      {
        heading: { en: "The 700 is not a sedan", ar: "الـ700 ليست سعر سيدان" },
        paragraphs: [
          {
            en: "On this row the mid-size SUV is the only vehicle with a printed price, and the sedan, the full-size SUV and the van are all marked \"Ask us\". That is unusual: every other row on the card shaped this way is a cross-border route, which makes this the only domestic journey priced like one.",
            ar: "في هذا السطر تكون سيارة الدفع الرباعي المتوسطة المركبةَ الوحيدة التي لها سعر مطبوع، أما السيدان والدفع الرباعي الكبيرة والفان فعليها جميعًا علامة «اسألنا». وذلك غير معتاد: فكل سطر آخر في القائمة بهذه الصورة مسارٌ عابر للحدود، ما يجعل هذه الرحلة المحلية الوحيدة المسعَّرة مثلها.",
          },
          {
            en: "The card does not say why, and we are not going to invent a reason. What we will say is what the figure covers: a mid-size SUV takes up to five passengers. If you want a sedan for two people, ask and you get a sedan price — it is simply not one of the numbers printed in advance.",
            ar: "ولا تذكر القائمة سببًا، ولن نختلق سببًا. والذي نقوله هو ما يشمله الرقم: فالدفع الرباعي المتوسطة تتسع لخمسة ركاب. فإن أردت سيدان لشخصين فاسأل يصلك سعر سيدان — وإنما هو ليس من الأرقام المطبوعة سلفًا.",
          },
        ],
      },
      {
        heading: { en: "Say how long you need to be there", ar: "قل كم تحتاج أن تبقى" },
        paragraphs: [
          {
            en: "This is the one thing that changes a day return from a guess into a quotation. Three hours and seven hours are different arrangements, and the difference is better settled now than at the kerb in Hofuf.",
            ar: "وهذا هو الشيء الوحيد الذي يحوّل رحلة اليوم الواحد من تخمين إلى عرض سعر. فثلاث ساعات وسبع ساعات ترتيبان مختلفان، وحسم الفرق الآن خير من حسمه على رصيف في الهفوف.",
          },
          {
            en: "An approximate number is enough. We would rather quote a day that has some slack in it than one that assumes everything runs to the minute.",
            ar: "ويكفي رقم تقريبي. فنحن نؤثر أن نُسعِّر يومًا فيه فسحة على يوم يفترض أن كل شيء يجري على الدقيقة.",
          },
        ],
      },
      {
        heading: { en: "The train, and why we do not time it", ar: "القطار ولماذا لا نوقّته" },
        paragraphs: [
          {
            en: "Both cities sit on the same railway line and for one or two people travelling light the train is a real option. We publish no times and no fares for it — the operator does not make them readable to us — and station pickups are not among the services we offer, so check with the railway directly.",
            ar: "المدينتان على خط السكة نفسه، ولشخص أو شخصين بأمتعة خفيفة يكون القطار خيارًا حقيقيًا. ولا ننشر له مواعيد ولا أجورًا — فالمشغّل لا يتيحها لنا على نحو يُقرأ — والاستقبال من المحطات ليس من خدماتنا، فراجع السكة الحديد مباشرة.",
          },
          {
            en: "The car earns its place on a day return, where a fixed timetable at both ends is the problem rather than the solution, and whenever the address is not near a station.",
            ar: "وتستحق السيارة مكانها في رحلة اليوم الواحد، حيث يكون جدول ثابت في الطرفين هو المشكلة لا الحل، وكلما كان العنوان بعيدًا عن محطة.",
          },
        ],
      },
      {
        heading: { en: "What the price is, and is not", ar: "ما السعر وما ليس به" },
        paragraphs: [
          {
            en: "Every figure here is a starting price for the whole vehicle, one way, in Saudi riyals — not per person — and it covers the drive from your address to your drop-off. The exact price depends on the two addresses, the date and the vehicle, and it is confirmed in writing before anything is booked.",
            ar: "كل رقم هنا سعر بداية للمركبة كاملة، ذهابًا، بالريال السعودي — لا لكل شخص — ويشمل الرحلة من عنوانك إلى نقطة إنزالك. والسعر الدقيق يعتمد على العنوانين والتاريخ والمركبة، ويُؤكَّد كتابةً قبل أي حجز.",
          },
          {
            en: "It is the same price in both directions. A day return is two of those legs plus whatever arrangement the middle of the day needs, quoted together rather than as two bookings that happen to face opposite ways.",
            ar: "وهو السعر نفسه في الاتجاهين. ورحلة اليوم الواحد رحلتان من تلك، مع ما يحتاجه وسط اليوم من ترتيب، تُسعَّر معًا لا حجزين اتفق أنهما متقابلان.",
          },
        ],
      },
    ],
  },

  booking: {
    heading: { en: "What to send for a quotation", ar: "ما ترسله لطلب عرض السعر" },
    paragraphs: [
      {
        en: "Your Dammam address — or the flight number — the city at the other end and the district or a pin, the date, the hour you want to leave, and roughly how long you need to be there. Add how many people and how many bags.",
        ar: "عنوانك في الدمام — أو رقم الرحلة — والمدينة في الطرف الآخر والحي أو موقعًا على الخريطة، والتاريخ، والساعة التي تريد الانطلاق فيها، وكم تحتاج أن تبقى تقريبًا. وأضف عدد الأشخاص وعدد الحقائب.",
      },
      {
        en: "You get a price for the whole vehicle in writing before anything is booked. Nothing is charged here and nothing is confirmed until you say so.",
        ar: "ويصلك سعر للمركبة كاملة كتابةً قبل أي حجز. ولا يُستوفى هنا مبلغ ولا يُؤكَّد شيء حتى تقول أنت.",
      },
    ],
  },

  faqHeading: {
    en: "Questions people ask about this journey",
    ar: "أسئلة تُطرح عن هذه الرحلة",
  },

  faqs: [
    {
      question: {
        en: "How long does it take to drive from Dammam to Hofuf?",
        ar: "كم تستغرق القيادة من الدمام إلى الهفوف؟",
      },
      answer: {
        en: "About an hour and three quarters for 160 km, each way, which is driving time on the direct route in normal conditions. It does not include a stop, the last stretch to an address inside the governorate, or getting clear of the coastal cities at a busy hour.",
        ar: "نحو ساعة وثلاثة أرباع لمسافة 160 كم في كل اتجاه، وهو زمن قيادة على الطريق المباشر في الأحوال المعتادة. ولا يشمل توقفًا، ولا المقطع الأخير إلى عنوان داخل المحافظة، ولا الخروج من مدن الساحل في ساعة مزدحمة.",
      },
    },
    {
      question: {
        en: "Can you take us there and bring us back the same day?",
        ar: "أتأخذوننا وتعيدوننا في اليوم نفسه؟",
      },
      answer: {
        en: "Yes, and on this route that is the usual request rather than an unusual one — three and a half hours of driving across the whole day leaves most of it free. Tell us roughly how many hours you need to be there and the day is quoted as one arrangement. We do not publish a waiting-time allowance, so ask for a figure rather than assume one is included.",
        ar: "نعم، وفي هذا المسار هو الطلب المعتاد لا النادر — فثلاث ساعات ونصف من القيادة على مدى اليوم كله تترك أكثره فارغًا. فأخبرنا بعدد الساعات التي تحتاج أن تبقاها تقريبًا يُسعَّر اليوم ترتيبًا واحدًا. ولا ننشر بدل انتظار، فاطلب رقمًا ولا تفترض أن شيئًا مشمول.",
      },
    },
    {
      question: {
        en: "Why is the only price on this route for an SUV?",
        ar: "لماذا السعر الوحيد في هذا المسار لسيارة دفع رباعي؟",
      },
      answer: {
        en: "Because that is how the rate card prints this row: the mid-size SUV has a figure and the sedan, full-size SUV and van are marked \"Ask us\". It is the only domestic route on the card shaped that way — every other one is a cross-border journey. The card gives no reason and we will not invent one. What matters for your booking is that 700 SAR is a five-seat SUV price, and a sedan for two people is quoted on asking.",
        ar: "لأن هكذا تطبع قائمة الأسعار هذا السطر: للدفع الرباعي المتوسطة رقم، وعلى السيدان والدفع الرباعي الكبيرة والفان علامة «اسألنا». وهو المسار المحلي الوحيد في القائمة بهذه الصورة — وكل ما سواه عابر للحدود. ولا تذكر القائمة سببًا ولن نختلق سببًا. والذي يهم حجزك أن الـ700 ريال سعر دفع رباعي بخمسة مقاعد، وأن السيدان لشخصين تُسعَّر عند الطلب.",
      },
    },
    {
      question: {
        en: "We are starting from Al Khobar, not Dammam. Is it the same?",
        ar: "ننطلق من الخبر لا من الدمام، أهي نفسها؟",
      },
      answer: {
        en: "Ask rather than assume. The rate card prices this route from Dammam, and elsewhere it prices Al Khobar as a starting point of its own rather than folding it into Dammam — so we quote a start in Al Khobar or Dhahran instead of matching it to the printed figure. The three cities run into one another and the difference may be small, but it is the card's call and not ours.",
        ar: "اسأل ولا تفترض. فقائمة الأسعار تسعّر هذا المسار من الدمام، وتسعّر الخبر في موضع آخر نقطةَ انطلاق قائمة بذاتها لا مدرجة في الدمام — فنحن نُسعِّر الانطلاق من الخبر أو الظهران ولا نطابقه بالرقم المطبوع. والمدن الثلاث متصلة وقد يكون الفرق يسيرًا، لكنه حكم القائمة لا حكمنا.",
      },
    },
    {
      question: {
        en: "Is the train quicker?",
        ar: "أالقطار أسرع؟",
      },
      answer: {
        en: "Both cities are on the same line, and for one or two people with light bags the train is a genuine option worth checking. We do not publish its times or fares, because the operator does not make them readable to us, and station pickups are not among our services — so ask the railway directly. A car is the better answer for a day return, for a group, for luggage, or for an address a station leaves you well short of.",
        ar: "المدينتان على الخط نفسه، ولشخص أو شخصين بأمتعة خفيفة يستحق القطار أن يُنظر فيه. ولا ننشر مواعيده ولا أجوره، فالمشغّل لا يتيحها لنا على نحو يُقرأ، والاستقبال من المحطات ليس من خدماتنا — فاسأل السكة الحديد مباشرة. والسيارة أفضل في رحلة اليوم الواحد، وللمجموعة، وللأمتعة، وللعنوان الذي تتركك المحطة بعيدًا عنه.",
      },
    },
    {
      question: {
        en: "Which part of Al Ahsa do you actually drop at?",
        ar: "في أي جزء من الأحساء تُنزلون فعلًا؟",
      },
      answer: {
        en: "Whichever one you name. Al Ahsa is a governorate rather than an address: Hofuf is its seat, Al-Mubarraz is a separate city, and places out in the oasis are often known by a family name or a landmark instead of a street. Give us the city and the district, or a pin and a phone number, and the drive finishes at your door rather than near it. Our Riyadh to Hofuf page sets the whole naming question out in detail.",
        ar: "في أيها سمّيت. فالأحساء محافظة لا عنوان: الهفوف مقرها، والمبرز مدينة منفصلة، ومواضع الواحة تُعرف غالبًا باسم أسرة أو بمعلم لا بشارع. فأعطنا المدينة والحي، أو موقعًا ورقم هاتف، تنتهِ الرحلة عند بابك لا قربه. وصفحة «الرياض إلى الهفوف» تبسط مسألة الأسماء كلها بتفصيل.",
      },
    },
    {
      question: {
        en: "Do you pick up from King Fahd International Airport?",
        ar: "هل تستقبلون من مطار الملك فهد الدولي؟",
      },
      answer: {
        en: "Yes, at the same price as a pickup in Dammam — the rate card's standing rule names King Fahd International for exactly this. It is about 36 km out of the city. Send the airline and the flight number rather than a clock time so the pickup follows the aircraft rather than a guess at when it lands.",
        ar: "نعم، بسعر الاستقبال في الدمام — فقاعدة قائمة الأسعار القائمة تسمي مطار الملك فهد الدولي لهذا بعينه. وهو على نحو 36 كم من المدينة. فأرسل شركة الطيران ورقم الرحلة بدل ساعة بعينها ليتبع الاستقبالُ الطائرةَ لا تخمينًا لوقت هبوطها.",
      },
    },
    {
      question: {
        en: "Does the return leg cost extra?",
        ar: "أتكلف رحلة العودة زيادة؟",
      },
      answer: {
        en: "No. The card marks this route as one price in both directions, so coming back costs what going out costs. Ask for both legs in the same enquiry — along with how long you need in between — and they are quoted together.",
        ar: "لا. فالقائمة تضع لهذا المسار سعرًا واحدًا في الاتجاهين، فالعودة بما يكلفه الذهاب. فاطلب الرحلتين في طلب واحد — مع المدة التي تحتاجها بينهما — تُسعَّرا معًا.",
      },
    },
  ],

  related: [
    {
      routeKey: "riyadhToHofuf",
      label: { en: "Riyadh to Hofuf", ar: "الرياض إلى الهفوف" },
      note: {
        en: "The same destination from the capital, three and a half to four hours away — and the page that sorts out which of the three places called Al Ahsa you mean.",
        ar: "الوجهة نفسها من العاصمة، على ثلاث ساعات ونصف إلى أربع — وهي الصفحة التي تميّز أي المواضع الثلاثة المسماة بالأحساء تقصد.",
      },
    },
    {
      routeKey: "alAhsa",
      label: { en: "Al Ahsa transfers", ar: "التوصيل في الأحساء" },
      note: {
        en: "The destination itself: the airport, hotels in Hofuf and Al-Mubarraz, and what the World Heritage oasis consists of.",
        ar: "الوجهة نفسها: المطار وفنادق الهفوف والمبرز، ومما تتكون واحة التراث العالمي.",
      },
    },
    {
      routeKey: "dammam",
      label: { en: "Dammam, Al Khobar and Dhahran", ar: "الدمام والخبر والظهران" },
      note: {
        en: "The three coastal cities this journey starts from, and the local transfers between them.",
        ar: "المدن الساحلية الثلاث التي تبدأ منها هذه الرحلة، والتنقلات المحلية بينها.",
      },
    },
    {
      routeKey: "dammamAirport",
      label: { en: "Dammam airport transfers", ar: "التوصيل من مطار الدمام" },
      note: {
        en: "King Fahd International, about 36 km out, and what to send so the pickup follows the flight.",
        ar: "مطار الملك فهد الدولي على نحو 36 كم، وما ترسله ليتبع الاستقبالُ الرحلةَ.",
      },
    },
    {
      routeKey: "dammamToBahrain",
      label: { en: "Dammam to Bahrain", ar: "الدمام إلى البحرين" },
      note: {
        en: "The other short run out of Dammam, and shorter still at 77–81 km — but across a border, which makes it a different kind of day entirely.",
        ar: "الرحلة القصيرة الأخرى من الدمام، وهي أقصر منها عند 77–81 كم — لكنها عبر حدود، فيومها من نوع آخر تمامًا.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "Dammam to Hofuf", ar: "الدمام إلى الهفوف" },
    heading: {
      en: "Tell us the day, not just the drive",
      ar: "أخبرنا باليوم لا بالرحلة وحدها",
    },
    body: {
      en: "The hour out, roughly how long you need in Al Ahsa, and whether you are coming back. That is enough for a written price on the whole thing.",
      ar: "ساعة الذهاب، وكم تحتاج أن تبقى في الأحساء تقريبًا، وهل تعود. وذلك يكفي لسعر مكتوب للأمر كله.",
    },
    button: { en: "Get a Dammam–Hofuf quote", ar: "اطلب عرض سعر الدمام–الهفوف" },
  },
};
