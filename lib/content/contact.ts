import type { RouteKey } from "@/lib/i18n/routes";
import type { ClusterFaq } from "@/lib/content/riyadh/types";

/**
 * The Contact page.
 *
 * Written under the same rule as the About page: nothing invented. This
 * business has no published street address, no office, no landline and no
 * registration number, so none appears here. It also has no measured response
 * time, so the page never promises one — "we reply" is as far as the evidence
 * goes, and a page that invents "within 2 hours" is a page that breaks its
 * first promise to every customer who waits three.
 *
 * The page's job is to route an enquiry to the channel that will actually
 * answer it, and to make the quote form the obvious default — a filled form
 * carries the journey details, which an email saying "how much to Jeddah?"
 * does not.
 */

export const contact = {
  metaTitle: {
    en: "Contact Private Transfers Across Saudi",
    ar: "تواصل مع نقل خاص عبر السعودية",
  },
  metaDescription: {
    // 150 characters, against the site's 155 ceiling.
    en: "Send your journey details for a written quotation, or reach us by phone, email or WhatsApp. What to include, what happens next, and who to call if urgent.",
    ar: "أرسل تفاصيل رحلتك للحصول على عرض سعر مكتوب، أو تواصل معنا هاتفيًا أو بالبريد أو عبر واتساب. وما تذكره، وما يحدث بعده، وبمن تتصل عند الطوارئ.",
  },

  // --- Hero ------------------------------------------------------------------

  heroImageKey: "svc-intercity" as const,
  eyebrow: { en: "Contact", ar: "تواصل معنا" },
  heroTitle: {
    en: "Tell us about your journey",
    ar: "أخبرنا عن رحلتك",
  },
  heroStandfirst: {
    en: "The fastest way to get a price is the quote form below — it asks for the details we need to answer properly. Email and WhatsApp are here too, if you would rather just ask a question first.",
    ar: "أسرع طريقة للحصول على سعر هي نموذج طلب عرض السعر أدناه — فهو يطلب التفاصيل التي نحتاجها للرد بشكل صحيح. والبريد الإلكتروني وواتساب متاحان أيضًا إن كنت تفضّل طرح سؤال أولًا.",
  },
  heroPrimaryCta: { en: "Go to the form", ar: "انتقل إلى النموذج" },

  // --- Channels --------------------------------------------------------------

  channelsHeading: { en: "How to reach us", ar: "كيف تصل إلينا" },
  channelsIntro: {
    en: "Four routes to the same team. Which one you pick mostly decides how quickly we can give you a number rather than a conversation. Write in English or Arabic — either is read, and you will be answered in the language you used.",
    ar: "أربع طرق توصل إلى الفريق نفسه. واختيارك بينها يحدد غالبًا سرعة حصولك على سعر بدل محادثة. واكتب بالعربية أو الإنجليزية — كلاهما يُقرأ، وسنجيبك باللغة التي كتبت بها.",
  },

  channelForm: {
    title: { en: "The quote form", ar: "نموذج طلب عرض السعر" },
    body: {
      en: "Best for a price. It asks for pickup, destination, date, time, passengers and luggage, which is everything we need to quote without a round of questions first.",
      ar: "الأنسب للحصول على سعر. يطلب نقطة الانطلاق والوجهة والتاريخ والوقت وعدد الركاب والحقائب، وهي كل ما نحتاجه للتسعير دون جولة أسئلة مسبقة.",
    },
    action: { en: "Use the form below", ar: "استخدم النموذج أدناه" },
  },

  channelPhone: {
    title: { en: "Phone", ar: "الهاتف" },
    body: {
      en: "The number in the bar at the top of every page, and the same number as the WhatsApp one. Useful if you would rather talk a journey through than type it out. We do not publish calling hours, so if nobody picks up, send the same question in writing and it will not be lost.",
      ar: "الرقم الظاهر في الشريط أعلى كل صفحة، وهو ذاته رقم واتساب. ويفيد إن كنت تفضّل مناقشة الرحلة بالحديث لا بالكتابة. ولا نعلن ساعات اتصال محددة، فإن لم يُجب أحد فأرسل السؤال نفسه مكتوبًا ولن يضيع.",
    },
  },

  channelEmail: {
    title: { en: "Email", ar: "البريد الإلكتروني" },
    body: {
      en: "Good for questions, changes to an enquiry you already sent, or anything with an attachment. If you have a reference from an earlier enquiry, quote it and we can pick up the same thread.",
      ar: "مناسب للأسئلة، أو تعديل طلب سبق أن أرسلته، أو أي شيء يحتاج مرفقًا. وإذا كان لديك رقم مرجعي من طلب سابق، فاذكره لنتابع الموضوع نفسه.",
    },
  },

  channelWhatsapp: {
    title: { en: "WhatsApp", ar: "واتساب" },
    body: {
      en: "Good for a quick question while you are planning. A WhatsApp message is an enquiry like any other — it does not confirm a booking on its own, and we will still need the journey details before quoting.",
      ar: "مناسب لسؤال سريع أثناء التخطيط. ورسالة واتساب طلب كغيره — فهي لا تؤكد الحجز بذاتها، وسنظل بحاجة إلى تفاصيل الرحلة قبل التسعير.",
    },
    action: { en: "Open WhatsApp", ar: "افتح واتساب" },
  },

  // --- The form --------------------------------------------------------------

  formHeading: { en: "Request a quotation", ar: "اطلب عرض سعر" },
  formIntro: {
    en: "Nothing is booked and no payment is taken on this page. We reply with a written quotation for the journey you describe.",
    ar: "لا يُحجز شيء ولا يُدفع أي مبلغ في هذه الصفحة. ونرد عليك بعرض سعر مكتوب للرحلة التي تصفها.",
  },

  // --- What to include -------------------------------------------------------

  includeHeading: {
    en: "What to tell us",
    ar: "ما الذي تخبرنا به",
  },
  includeIntro: {
    en: "The form asks for all of this, but it is worth knowing why — each one changes the answer.",
    ar: "يطلب النموذج كل هذا، لكن من المفيد معرفة السبب — فكل بند يغيّر الإجابة.",
  },
  includePoints: [
    {
      title: { en: "Where it starts and ends", ar: "من أين تبدأ وأين تنتهي" },
      body: {
        en: "An address, a hotel name or an airport is enough. Terminal-level detail helps at airports.",
        ar: "يكفي عنوان أو اسم فندق أو مطار. وتفاصيل الصالة مفيدة في المطارات.",
      },
    },
    {
      title: { en: "Date and time", ar: "التاريخ والوقت" },
      body: {
        en: "The same route costs differently at 2am than at midday, and availability varies by date.",
        ar: "المسار نفسه تختلف تكلفته في الثانية فجرًا عنها ظهرًا، ويختلف التوافر بحسب التاريخ.",
      },
    },
    {
      title: { en: "Flight number, for airports", ar: "رقم الرحلة للمطارات" },
      body: {
        en: "It lets the pickup follow the aircraft rather than a fixed clock time when a flight lands early or late.",
        ar: "يتيح أن يتبع الاستقبال وصول الطائرة لا توقيتًا ثابتًا عندما تهبط الرحلة مبكرًا أو متأخرة.",
      },
    },
    {
      title: { en: "Passengers and luggage", ar: "عدد الركاب والحقائب" },
      body: {
        en: "These decide the vehicle category, which is the single biggest factor in the price.",
        ar: "يحددان فئة المركبة، وهي العامل الأكبر في السعر.",
      },
    },
    {
      title: { en: "Anything unusual", ar: "أي أمر غير معتاد" },
      body: {
        en: "A child seat, a wheelchair, an extra stop, a very early start — tell us up front rather than on the day.",
        ar: "مقعد أطفال أو كرسي متحرك أو توقف إضافي أو انطلاقة مبكرة جدًا — أخبرنا مسبقًا لا في يوم الرحلة.",
      },
    },
  ],

  // --- What happens next -----------------------------------------------------

  nextHeading: { en: "What happens next", ar: "ماذا يحدث بعد ذلك" },
  nextIntro: {
    en: "The same process whichever channel you use.",
    ar: "العملية نفسها مهما كانت القناة التي تستخدمها.",
  },
  nextSteps: [
    {
      title: { en: "You send the details", ar: "ترسل التفاصيل" },
      body: {
        en: "By form, email or WhatsApp.",
        ar: "عبر النموذج أو البريد أو واتساب.",
      },
    },
    {
      title: { en: "You get an acknowledgement", ar: "يصلك إشعار استلام" },
      body: {
        en: "With a reference, if you sent an email address.",
        ar: "مع رقم مرجعي، إذا أرسلت بريدًا إلكترونيًا.",
      },
    },
    {
      title: { en: "We review it", ar: "نراجع الطلب" },
      body: {
        en: "Route and availability for your date.",
        ar: "المسار والتوافر في تاريخك.",
      },
    },
    {
      title: { en: "We quote", ar: "نرسل عرض السعر" },
      body: {
        en: "In writing, for that journey.",
        ar: "مكتوبًا، لتلك الرحلة.",
      },
    },
    {
      title: { en: "You decide", ar: "القرار لك" },
      body: {
        en: "Nothing is committed until you confirm.",
        ar: "لا يُلزمك شيء حتى تؤكد.",
      },
    },
  ],
  nextNote: {
    en: "We do not publish a response time, because we would rather not promise one we cannot hold to on every enquiry. If a journey is time-critical, say so in the message and send it by WhatsApp as well as the form.",
    ar: "لا نعلن زمن استجابة محددًا، لأننا نفضّل ألا نعد بما قد لا نلتزم به في كل طلب. وإذا كانت الرحلة حساسة للوقت، فاذكر ذلك في رسالتك وأرسلها عبر واتساب إلى جانب النموذج.",
  },

  // --- Urgency triage --------------------------------------------------------

  /**
   * The question a contact page is usually opened with is not "how do I send
   * an enquiry" — it is "who do I need right now". Three situations get
   * confused with each other and only one of them is us.
   *
   * The emergency numbers are the national ones the UK Foreign Office states
   * for Saudi Arabia, repeated here as a convenience and nothing more. The
   * same three appear on the Riyadh page, deliberately the same three:
   * several widely repeated numbers (993, 940, 930, 937) were left out
   * because the sources listing them disagree. No emergency service of our
   * own is offered or implied, and the note says so in as many words.
   */
  urgentHeading: {
    en: "If it is urgent right now",
    ar: "إذا كان الأمر عاجلًا الآن",
  },
  urgentIntro: {
    en: "Three different situations get sent to the same inbox, and only one of them belongs there. Start with the row that matches yours.",
    ar: "ثلاثة مواقف مختلفة تُرسل إلى البريد نفسه، وواحد منها فقط مكانه هناك. فابدأ بالحالة التي تطابق حالك.",
  },
  urgentRows: [
    {
      situation: {
        en: "Someone is hurt, or in danger",
        ar: "أحدهم مصاب أو في خطر",
      },
      action: { en: "Call 911", ar: "اتصل بـ 911" },
      body: {
        en: "One national number for ambulance, fire and police. From a phone with no Saudi SIM in it, dial 112 instead. Civil Defence — fires, flooding, rescue — is 998. We are a transfer company and not an emergency service: call these first, then tell us.",
        ar: "رقم وطني واحد للإسعاف والإطفاء والشرطة. ومن هاتف ليست فيه شريحة سعودية اطلب 112 بدلًا منه. والدفاع المدني — الحرائق والسيول والإنقاذ — على 998. ونحن شركة نقل لا جهة طوارئ: فاتصل بهذه الأرقام أولًا ثم أخبرنا.",
      },
    },
    {
      situation: {
        en: "A journey booked with us is happening today",
        ar: "رحلة محجوزة معنا تجري اليوم",
      },
      action: { en: "WhatsApp us", ar: "راسلنا على واتساب" },
      body: {
        en: "A delayed flight, a changed pickup point, a party that grew by two, a driver you cannot see in the arrivals hall. Send it on WhatsApp with your reference rather than the form — the form starts a new enquiry, which is the slower path for something already in motion.",
        ar: "رحلة طيران تأخرت، أو نقطة استقبال تغيّرت، أو مجموعة زادت اثنين، أو سائق لا تراه في صالة الوصول. أرسلها على واتساب مع رقمك المرجعي لا عبر النموذج — فالنموذج يبدأ طلبًا جديدًا، وهو أبطأ طريق لأمر جارٍ بالفعل.",
      },
    },
    {
      situation: {
        en: "You want a price, or have a question",
        ar: "تريد سعرًا أو لديك سؤال",
      },
      action: { en: "Use the form", ar: "استخدم النموذج" },
      body: {
        en: "Not urgent in the same sense, and the form is the fastest route to an actual number. It collects the six things a quotation is written against, so the first reply can be a price rather than a question.",
        ar: "ليس عاجلًا بالمعنى نفسه، والنموذج أسرع طريق إلى سعر حقيقي. فهو يجمع الأمور الستة التي يُكتب عرض السعر عليها، ليكون أول رد سعرًا لا سؤالًا.",
      },
    },
  ],
  urgentNote: {
    en: "The emergency numbers above are national services published by the Saudi authorities, listed here only so you do not have to go looking. They are not ours and we do not answer them.",
    ar: "أرقام الطوارئ أعلاه خدمات وطنية تنشرها الجهات السعودية، وأُدرجت هنا كي لا تضطر إلى البحث عنها. وهي ليست أرقامنا ولا نردّ عليها.",
  },

  // --- Scope -----------------------------------------------------------------

  /**
   * Published so that an enquiry we cannot answer is not sent in the first
   * place. Every line is the negative of something the site already states
   * positively — road transport with a driver, no visa or permit work, no
   * pilgrimage packages, quotations written per journey. Nothing here
   * narrows the service; it only draws the edge where it already was.
   */
  scopeHeading: {
    en: "What we cannot help with",
    ar: "ما لا نستطيع المساعدة فيه",
  },
  scopeIntro: {
    en: "Worth two minutes before you write. These come in often enough to be worth answering here instead of in a reply.",
    ar: "يستحق دقيقتين قبل أن تكتب. فهذه تردنا كثيرًا بما يستحق الإجابة هنا بدل الرد عليها واحدة واحدة.",
  },
  scopePoints: [
    {
      title: { en: "Visas, permits and entry", ar: "التأشيرات والتصاريح والدخول" },
      body: {
        en: "We arrange road transport. We do not issue visas, process border formalities or advise on whether you will be admitted — those are decisions for the authorities, not for us.",
        ar: "نحن نرتّب النقل البري. ولا نُصدر تأشيرات ولا ننجز إجراءات الحدود ولا نفتي في قبول دخولك — فتلك قرارات الجهات المختصة لا قرارنا.",
      },
    },
    {
      title: { en: "Hajj and Umrah packages", ar: "باقات الحج والعمرة" },
      body: {
        en: "We are a private transport provider, not a licensed pilgrimage operator. Road transfers around and between Makkah and Madinah, yes; permits, packages and pilgrimage registration, no.",
        ar: "نحن مزوّد نقل خاص لا مشغّل حج معتمد. فالنقل البري داخل مكة والمدينة وبينهما نعم؛ وأما التصاريح والباقات وتسجيل الحج فلا.",
      },
    },
    {
      title: { en: "Self-drive car hire", ar: "تأجير السيارات بدون سائق" },
      body: {
        en: "Every journey on this site is a vehicle with a driver. We have nothing to rent you to drive yourself, and no view on which rental firm you should use.",
        ar: "كل رحلة في هذا الموقع مركبة مع سائق. وليس لدينا ما نؤجّره لتقوده بنفسك، ولا رأي لنا في شركة التأجير التي تختارها.",
      },
    },
    {
      title: { en: "Flights, hotels and tickets", ar: "الطيران والفنادق والتذاكر" },
      body: {
        en: "We will collect you from an airport, a station or a hotel door, but we do not book the flight, the room or the train seat, and we cannot change one for you.",
        ar: "نستقبلك من المطار أو المحطة أو باب الفندق، لكننا لا نحجز الرحلة ولا الغرفة ولا مقعد القطار، ولا نستطيع تغيير أي منها نيابة عنك.",
      },
    },
    {
      title: { en: "A price without a journey", ar: "سعر بلا رحلة" },
      body: {
        en: "“How much is a car for a day?” cannot be answered honestly. Where from, where to, what date, what time, how many people — change any one of those and the answer changes with it.",
        ar: "سؤال «كم أجرة سيارة ليوم؟» لا يُجاب عنه بصدق. فمن أين وإلى أين وفي أي تاريخ وأي ساعة وكم عدد الركاب — غيّر واحدًا منها يتغيّر الجواب معه.",
      },
    },
  ],

  // --- FAQ -------------------------------------------------------------------

  /**
   * Questions about contacting us, deliberately not questions about the
   * service. The About page already answers what we arrange, how a quotation
   * works, which vehicle to pick and whether the form books anything; a
   * second page repeating those would split one answer across two URLs and
   * earn neither. These are the ones that arrive in the inbox instead.
   */
  faqHeading: {
    en: "Questions about getting in touch",
    ar: "أسئلة عن التواصل معنا",
  },
  faqs: [
    {
      question: {
        en: "Does a quotation cost anything?",
        ar: "هل لعرض السعر تكلفة؟",
      },
      answer: {
        en: "No. Sending the form, asking by email and asking on WhatsApp are all free, and so is the quotation that comes back. No card details are asked for anywhere on this site, and nothing on this page takes a payment.",
        ar: "لا. إرسال النموذج والسؤال بالبريد والسؤال عبر واتساب كلها مجانية، وكذلك عرض السعر الذي يصلك. ولا تُطلب بيانات بطاقة في أي موضع من هذا الموقع، ولا يُحصّل في هذه الصفحة أي مبلغ.",
      },
    },
    {
      question: {
        en: "Do I need an account to send an enquiry?",
        ar: "هل أحتاج إلى حساب لإرسال طلب؟",
      },
      answer: {
        en: "No. There is no sign-up, no password and no account on this site. The form asks only for the journey and a way to reach you.",
        ar: "لا. لا يوجد تسجيل ولا كلمة مرور ولا حساب في هذا الموقع. ولا يطلب النموذج إلا تفاصيل الرحلة وطريقة للوصول إليك.",
      },
    },
    {
      question: {
        en: "I already sent an enquiry and need to change it. What do I do?",
        ar: "أرسلت طلبًا وأحتاج إلى تعديله. ماذا أفعل؟",
      },
      answer: {
        en: "Reply to the acknowledgement you received, or quote its reference in a new message, and say what has changed. That keeps everything on one thread. Sending a fresh form instead creates a second enquiry, which is how one party ends up quoted twice for the same car.",
        ar: "رُدّ على رسالة الاستلام التي وصلتك، أو اذكر رقمها المرجعي في رسالة جديدة، وبيّن ما الذي تغيّر. فذلك يبقي كل شيء في سياق واحد. أما إرسال نموذج جديد فيُنشئ طلبًا ثانيًا، وبه تُسعَّر المجموعة الواحدة مرتين للسيارة نفسها.",
      },
    },
    {
      question: {
        en: "Can I enquire on behalf of someone else?",
        ar: "هل يمكنني الاستفسار نيابة عن شخص آخر؟",
      },
      answer: {
        en: "Yes, and it is common — a company booking for a visiting colleague, a son arranging his parents' Umrah travel. Give the traveller's number as well as your own if you want the driver to be able to reach them directly on the day.",
        ar: "نعم، وهو كثير الحدوث — شركة تحجز لزميل زائر، أو ابن يرتّب سفر والديه للعمرة. وأعطنا رقم المسافر إلى جانب رقمك إن أردت أن يتمكن السائق من الوصول إليه مباشرة يوم الرحلة.",
      },
    },
    {
      question: {
        en: "Can I put several journeys in one message?",
        ar: "هل أضع عدة رحلات في رسالة واحدة؟",
      },
      answer: {
        en: "Yes. List them in order with a date and time against each — an arrival transfer, two days in the city, an intercity leg and a departure, for instance — and the quotation covers the whole sequence. It is also the only way we can see where one leg makes another cheaper.",
        ar: "نعم. اذكرها بالترتيب مع تاريخ ووقت لكل منها — استقبال عند الوصول، ويومان في المدينة، ومرحلة بين المدينتين، ثم التوصيل للمغادرة مثلًا — ويشمل عرض السعر التسلسل كله. وهي أيضًا الطريقة الوحيدة لنرى أين تُرخِّص مرحلةٌ أختها.",
      },
    },
    {
      question: {
        en: "Will you call me or write to me?",
        ar: "هل ستتصلون بي أم تكتبون إليّ؟",
      },
      answer: {
        en: "Quotations are sent in writing, so you have the price and what it covers in a form you can re-read and compare. If you would rather discuss it, say so and give a number and a time zone, or call the number at the top of the page yourself.",
        ar: "تُرسل عروض الأسعار مكتوبة، لتكون لديك القيمة وما تشمله في صيغة تستطيع مراجعتها ومقارنتها. وإن فضّلت المناقشة فاذكر ذلك وأعطنا رقمًا ومنطقتك الزمنية، أو اتصل بالرقم أعلى الصفحة بنفسك.",
      },
    },
    {
      question: {
        en: "What if I do not hear back?",
        ar: "ماذا لو لم يصلني رد؟",
      },
      answer: {
        en: "Check the spam folder first — an acknowledgement with a reference is sent to every enquiry that includes an email address, so if that one did not arrive, nothing from us will. Then send the same journey on WhatsApp. We do not publish a response time and would rather you chase us than wait on an unwritten standard.",
        ar: "تحقق من مجلد البريد غير المرغوب أولًا — فرسالة استلام تحمل رقمًا مرجعيًا تُرسل لكل طلب يتضمن بريدًا إلكترونيًا، فإن لم تصلك فلن يصلك منا شيء. ثم أرسل الرحلة نفسها على واتساب. ولا نعلن زمن استجابة محددًا، ونفضّل أن تُلحّ علينا بدل أن تنتظر معيارًا غير مكتوب.",
      },
    },
    {
      question: {
        en: "What if my journey is not listed anywhere on the site?",
        ar: "ماذا لو لم تكن رحلتي مذكورة في الموقع؟",
      },
      answer: {
        en: "Send it anyway. The pages cover the routes asked for most, not the only ones that can be driven. For anywhere inside Saudi Arabia, and for the confirmed land crossings, we will tell you honestly whether it can be arranged rather than leaving the enquiry unanswered.",
        ar: "أرسلها على أي حال. فالصفحات تغطي أكثر المسارات طلبًا لا كل ما يمكن قطعه. ولأي مكان داخل السعودية، وللمنافذ البرية المؤكدة، سنخبرك بصدق أيمكن ترتيبها أم لا بدل ترك الطلب بلا جواب.",
      },
    },
  ] satisfies ClusterFaq[],

  // --- Links -----------------------------------------------------------------

  linksHeading: {
    en: "Before you write",
    ar: "قبل أن تكتب",
  },
  linksIntro: {
    en: "Some questions are already answered on the site, and the destination pages often have the distances and route detail people write in to ask about.",
    ar: "بعض الأسئلة مجاب عنها في الموقع، وغالبًا ما تتضمن صفحات الوجهات المسافات وتفاصيل المسار التي يسأل عنها الناس.",
  },
  links: [
    {
      routeKey: "about" as RouteKey,
      label: { en: "About us", ar: "من نحن" },
      body: {
        en: "What we arrange, where we cover and how booking works.",
        ar: "ما الذي نرتّبه، وأين نغطي، وكيف يتم الحجز.",
      },
    },
    {
      routeKey: "riyadhAirport" as RouteKey,
      label: { en: "Airport transfers", ar: "النقل من وإلى المطار" },
      body: {
        en: "How airport pickups are timed against a flight number.",
        ar: "كيف يُضبط الاستقبال من المطار وفق رقم الرحلة.",
      },
    },
    {
      routeKey: "riyadhToJeddah" as RouteKey,
      label: { en: "Intercity routes", ar: "المسارات بين المدن" },
      body: {
        en: "Distances and what the long road journeys involve.",
        ar: "المسافات وما تتضمنه الرحلات البرية الطويلة.",
      },
    },
    {
      routeKey: "saudiToBahrain" as RouteKey,
      label: { en: "Border crossing guide", ar: "دليل عبور الحدود" },
      body: {
        en: "Travel information for the King Fahd Causeway, and the journeys across it.",
        ar: "معلومات سفر عن جسر الملك فهد، والرحلات عبره.",
      },
    },
  ],

  // --- Closing ---------------------------------------------------------------

  whatsappMessage: {
    en: "Hello — I would like to ask about a private transfer in Saudi Arabia.",
    ar: "مرحبًا — أود الاستفسار عن رحلة نقل خاصة داخل السعودية.",
  },
} as const;
