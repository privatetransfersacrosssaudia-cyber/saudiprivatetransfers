import type { Bilingual } from "@/lib/i18n/config";
import type { RouteKey } from "@/lib/i18n/routes";
import type { SiteImageKey } from "@/lib/site-images";
import type { ClusterFaq, RelatedLink } from "@/lib/content/riyadh/types";
import type { RateKey } from "@/lib/content/long-haul/fares";

/**
 * Dammam to Bahrain.
 *
 * ## Why this is not a `LongHaulPage` and not a `CountryPage`
 *
 * The long-haul shell is built around a ruled line with milestones down it,
 * because a 1,000 km drive is a day with a shape — somewhere to stop, a
 * point of no return, a question about whether to start early. This journey
 * is eighty kilometres. A milestones rail would be inventing structure that
 * the road does not have.
 *
 * The country page is the opposite problem: it covers pickups from anywhere
 * in the Kingdom, so it cannot commit to a single figure or a single set of
 * pickup points. This page can. It is the shortest, cheapest international
 * route on the rate card, and the page is built to answer one question
 * quickly — what does it cost and can you take me today.
 *
 * ## The organising element
 *
 * Not a road, a **clock**. On a one-hour crossing the only thing anyone is
 * really weighing is time: how long the drive is, how long the border might
 * take, whether a day trip comes back the same evening. So the page leads
 * with the price and the hour, and its spine is `occasions` — the four
 * reasons people actually make this crossing — rather than a route map.
 */
export type DammamBahrainPage = {
  routeKey: RouteKey;
  rateKey: RateKey;
  heroImageKey: SiteImageKey;
  cityImageKey: SiteImageKey;
  seo: { title: Bilingual<string>; description: Bilingual<string> };
  crumbLabel: Bilingual<string>;

  hero: {
    eyebrow: Bilingual<string>;
    h1: Bilingual<string>;
    lead: Bilingual<string>;
    /** Three figures for the rail under the hero. No promises among them. */
    figures: { value: Bilingual<string>; label: Bilingual<string> }[];
  };

  /** What the drive is actually like, in two or three paragraphs. */
  drive: {
    heading: Bilingual<string>;
    paragraphs: Bilingual<string>[];
  };

  /** The page's spine: why people make this crossing. */
  occasions: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    items: {
      title: Bilingual<string>;
      timing: Bilingual<string>;
      body: Bilingual<string>;
    }[];
  };

  /** Pickup in the Eastern Province, drop-off in Bahrain. */
  addresses: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    pickup: { heading: Bilingual<string>; body: Bilingual<string> };
    dropoff: { heading: Bilingual<string>; body: Bilingual<string> };
  };

  /** The border. Named, with nothing published about how it operates. */
  border: {
    heading: Bilingual<string>;
    paragraphs: Bilingual<string>[];
    guideNote: Bilingual<string>;
    guideRouteKey: RouteKey;
  };

  faqs: ClusterFaq[];

  cta: {
    eyebrow: Bilingual<string>;
    heading: Bilingual<string>;
    body: Bilingual<string>;
    button: Bilingual<string>;
  };

  related: RelatedLink[];
};

export const dammamToBahrain: DammamBahrainPage = {
  routeKey: "dammamToBahrain",
  rateKey: "dammamBahrain",
  // No causeway or Bahrain photography exists in the library yet; the border
  // service image is the closest honest match, and the Khobar corniche looks
  // out over the water the causeway crosses.
  heroImageKey: "svc-border",
  cityImageKey: "khobar-corniche",

  seo: {
    title: {
      en: "Dammam to Bahrain Private Car | From 500 SAR",
      ar: "سيارة خاصة من الدمام إلى البحرين | من 500 ريال",
    },
    description: {
      en: "Private car and driver from Dammam across the King Fahd Causeway to Manama and other Bahrain addresses. About 80 km, an hour of driving. From 500 SAR per vehicle, one way.",
      ar: "سيارة خاصة وسائق من الدمام عبر جسر الملك فهد إلى المنامة وعناوين البحرين. نحو 80 كم وساعة قيادة. من 500 ريال للمركبة ذهابًا.",
    },
  },
  crumbLabel: { en: "Dammam to Bahrain", ar: "من الدمام إلى البحرين" },

  hero: {
    eyebrow: {
      en: "Cross-border · King Fahd Causeway",
      ar: "عبر الحدود · جسر الملك فهد",
    },
    h1: {
      en: "Private car from Dammam to Bahrain",
      ar: "سيارة خاصة من الدمام إلى البحرين",
    },
    lead: {
      en: "Eighty kilometres, about an hour at the wheel, and a border in the middle of it. Of every international journey we run this is the one that behaves least like an international journey — closer to crossing a city than crossing a country, until you reach the gate.",
      ar: "ثمانون كيلومترًا، ونحو ساعة على المقود، وحدود في منتصفها. وهي من بين كل رحلاتنا الدولية أقلّها شبهًا برحلة دولية — أقرب إلى عبور مدينة من عبور بلد، حتى تبلغ البوابة.",
    },
    figures: [
      {
        value: { en: "77–81 km", ar: "77–81 كم" },
        label: { en: "Dammam to Manama", ar: "من الدمام إلى المنامة" },
      },
      {
        value: { en: "1–1¼ hours", ar: "ساعة إلى ساعة وربع" },
        label: {
          en: "Driving, before the border",
          ar: "قيادة، قبل المعبر",
        },
      },
      {
        value: { en: "From 500 SAR", ar: "من 500 ريال" },
        label: {
          en: "Per vehicle, one way",
          ar: "للمركبة، ذهابًا",
        },
      },
    ],
  },

  drive: {
    heading: {
      en: "An hour of driving, and twenty-five minutes of it over water",
      ar: "ساعة من القيادة، منها خمس وعشرون دقيقة فوق الماء",
    },
    paragraphs: [
      {
        en: "From central Dammam the road runs south-east through Dhahran and Al Khobar before the land simply stops and the King Fahd Causeway begins. It is about twenty-five kilometres of road built across the Gulf, with a man-made island at the midpoint where the two countries meet. There is no alternative route: this is the only land link between Saudi Arabia and Bahrain, and every vehicle crossing between the two uses it.",
        ar: "من وسط الدمام يمضي الطريق جنوبًا شرقًا عبر الظهران والخبر، ثم تنتهي الأرض بغتةً ويبدأ جسر الملك فهد. وهو نحو خمسة وعشرين كيلومترًا من الطريق المبنيّ فوق الخليج، وفي منتصفه جزيرة مصنوعة يلتقي عندها البلدان. ولا بديل عن هذا المسار: فهو الرابط البري الوحيد بين السعودية والبحرين، وكل مركبة تعبر بينهما تسلكه.",
      },
      {
        en: "The driving part of this journey is short and dull in the best sense — dual carriageway the whole way, no mountain pass, no empty desert stretch, nowhere you would need to stop. What makes the day long or short is not the road. It is the gate.",
        ar: "وجزء القيادة من هذه الرحلة قصير ورتيب بأفضل معاني الرتابة — طريق مزدوج طوال الوقت، لا عقبة جبلية ولا امتداد صحراوي خالٍ ولا موضع تحتاج للتوقف فيه. وما يُطيل اليوم أو يُقصّره ليس الطريق، بل البوابة.",
      },
      {
        en: "So the hour above is the driving, quoted on its own and with nothing added for the crossing. How long the formalities take on a given day is set by the authorities on both sides and by how busy they are, and it is not something we are able to publish a figure for. A Thursday evening and a Tuesday morning are not the same crossing.",
        ar: "فالساعة المذكورة أعلاه هي القيادة وحدها، تُعرَض منفردة دون إضافة شيء للمعبر. أما مدة الإجراءات في يوم بعينه فتحددها الجهات الرسمية في الجانبين ومقدار الازدحام، وليست ممّا نقدر على نشر رقم له. فمساء الخميس وصباح الثلاثاء ليسا معبرًا واحدًا.",
      },
    ],
  },

  occasions: {
    heading: {
      en: "Four reasons people book this car",
      ar: "أربعة أسباب لحجز هذه السيارة",
    },
    lead: {
      en: "The crossing is the same every time; what changes is what you need from the car. These are the four shapes this booking usually takes, and each one asks something slightly different when the quotation is written.",
      ar: "المعبر واحد في كل مرة؛ وإنما يتغير ما تحتاجه من السيارة. وهذه الصور الأربع التي يتخذها هذا الحجز عادةً، وكل واحدة منها تسأل شيئًا مختلفًا قليلًا حين يُكتب عرض السعر.",
    },
    items: [
      {
        title: { en: "The weekend run", ar: "تنقّل نهاية الأسبوع" },
        timing: {
          en: "Out Thursday or Friday, back Saturday or Sunday",
          ar: "ذهابًا الخميس أو الجمعة، وعودة السبت أو الأحد",
        },
        body: {
          en: "The most common version of this journey, and the one where the return leg matters most. Say when you want to come back and it is quoted as two separate one-way journeys, each with its own price, rather than left vague. Weekend traffic at the causeway is heavier in both directions than midweek — worth knowing when you choose the hour, not a reason to change the plan.",
          ar: "أشيع صور هذه الرحلة، وأكثرها اعتمادًا على رحلة العودة. فاذكر موعد رجوعك ويُسعَّر الأمر رحلتين منفصلتين ذهابًا، لكل منهما سعرها، لا يُترك مُبهمًا. والحركة على الجسر في نهاية الأسبوع أثقل في الاتجاهين منها في وسطه — وهذا يُحسن علمه حين تختار الساعة، لا سببًا لتغيير الخطة.",
        },
      },
      {
        title: { en: "A flight from Bahrain", ar: "رحلة جوية من البحرين" },
        timing: {
          en: "Allow for the border on top of the drive",
          ar: "احسب المعبر فوق زمن القيادة",
        },
        body: {
          en: "Bahrain International sits on Muharraq, across a second causeway from Manama, and a good number of passengers from the Eastern Province fly from there rather than Dammam. This is the one version of the journey where the unpredictable part sits between you and something with a fixed time. Tell us the flight and the car is set to leave earlier than the arithmetic alone suggests.",
          ar: "مطار البحرين الدولي في المحرّق، عبر جسر ثانٍ من المنامة، وعدد غير قليل من مسافري المنطقة الشرقية يطيرون منه لا من الدمام. وهذه هي الصورة الوحيدة من الرحلة التي يقع فيها الجزء غير المتوقع بينك وبين موعد ثابت. فأخبرنا بالرحلة ويُضبط انطلاق السيارة أبكر مما يقتضيه الحساب وحده.",
        },
      },
      {
        title: { en: "A day of business", ar: "يوم عمل" },
        timing: {
          en: "Over in the morning, back the same evening",
          ar: "عبورًا في الصباح، وعودة المساء نفسه",
        },
        body: {
          en: "Short enough to do inside a working day, and the usual reason to want the same car waiting rather than arranging a second one. Whether the driver stays with you between appointments or returns and collects you later is a choice, and it changes the quotation — so it is settled in writing beforehand rather than negotiated at the kerb.",
          ar: "قصيرة بما يكفي لتُنجز داخل يوم عمل، وهي السبب المعتاد لإرادة بقاء السيارة نفسها منتظرة بدل ترتيب أخرى. وأما بقاء السائق معك بين المواعيد أو رجوعه ثم عودته إليك لاحقًا فهو خيار يغيّر عرض السعر — فيُحسم كتابةً مقدمًا لا على الرصيف.",
        },
      },
      {
        title: { en: "A family, with the shopping", ar: "عائلة، مع المشتريات" },
        timing: {
          en: "The boot that fitted on the way out",
          ar: "الصندوق الذي كفى في الذهاب",
        },
        body: {
          en: "A boot that was comfortable on the outbound leg is not always comfortable coming back, and this is the crossing where that happens most. If the plan includes shopping, say so when you ask and the vehicle is sized for the return rather than the departure. A category that fits four people and their luggage is not the same as one that fits four people, their luggage and a day's purchases.",
          ar: "والصندوق الذي كان مريحًا في الذهاب ليس مريحًا دائمًا في العودة، وهذا هو المعبر الذي يكثر فيه ذلك. فإن كانت الخطة تشمل الشراء فاذكره حين تسأل، وتُقاس المركبة للعودة لا للانطلاق. فالفئة التي تكفي أربعة وأمتعتهم ليست الفئة التي تكفي أربعة وأمتعتهم ومشتريات يوم.",
        },
      },
    ],
  },

  addresses: {
    heading: {
      en: "Where we collect you, where we take you",
      ar: "من حيث نستقبلك، وإلى حيث نأخذك",
    },
    lead: {
      en: "Both ends are addresses, not terminals. Nothing about this journey requires you to meet the car at a particular place.",
      ar: "الطرفان عنوانان لا محطتان. ولا شيء في هذه الرحلة يُلزمك بلقاء السيارة في موضع بعينه.",
    },
    pickup: {
      heading: { en: "Pickup in the Eastern Province", ar: "الاستقبال في المنطقة الشرقية" },
      body: {
        en: "A house or hotel anywhere in Dammam, Dhahran or Al Khobar, or King Fahd International Airport, which costs the same as the city itself. Al Khobar and Dhahran are nearer the causeway than Dammam is; it is a short enough difference that the price does not change, and we would rather say so than let you assume otherwise. Jubail, Al Ahsa and Qatif are a straightforward run across the province and are quoted on the distance.",
        ar: "بيت أو فندق في أي موضع من الدمام أو الظهران أو الخبر، أو مطار الملك فهد الدولي، وهو بسعر المدينة نفسها. والخبر والظهران أقرب إلى الجسر من الدمام؛ وهو فرق من القصر بحيث لا يتغير به السعر، ونُفضّل قول ذلك على أن تظن غيره. أما الجبيل والأحساء والقطيف فتنقّل ميسور عبر المنطقة ويُسعَّر بحسب المسافة.",
      },
    },
    dropoff: {
      heading: { en: "Drop-off in Bahrain", ar: "النزول في البحرين" },
      body: {
        en: "A hotel in Manama, a house in Riffa or Isa Town, a mall, a hospital, or the airport on Muharraq. The price above is quoted to Manama; a Bahraini address well beyond it is reviewed on the extra distance and told to you before you accept, not afterwards. Say the actual address when you ask — \"Bahrain\" is a country, and the figure for one end of it is not the figure for the other.",
        ar: "فندق في المنامة، أو بيت في الرفاع أو مدينة عيسى، أو مجمع تجاري، أو مستشفى، أو المطار في المحرّق. والسعر أعلاه مُسعَّر إلى المنامة؛ وأما عنوان بحريني أبعد منها كثيرًا فيُراجَع بحسب الزيادة ويُقال لك قبل قبولك لا بعده. فاذكر العنوان الفعلي حين تسأل — فـ«البحرين» بلد، ورقم أحد أطرافه ليس رقم الآخر.",
      },
    },
  },

  border: {
    heading: {
      en: "The crossing itself",
      ar: "المعبر نفسه",
    },
    paragraphs: [
      {
        en: "Entry is processed on the Bahraini side of the causeway. What you need in order to be let through depends on your nationality, on your documents and on the regulations in force that day, and it differs between passengers sitting in the same car — which is why we do not advise on it. Check it with the official immigration and border authorities for both countries before you travel. Booking a vehicle is not permission to cross.",
        ar: "تُنجز إجراءات الدخول في الجانب البحريني من الجسر. وما تحتاجه للسماح لك بالمرور يعتمد على جنسيتك ووثائقك والأنظمة السارية في ذلك اليوم، ويختلف بين ركاب يجلسون في السيارة نفسها — ولهذا لا نُفتي فيه. فتحقّق منه لدى جهات الجوازات والحدود الرسمية في البلدين قبل سفرك. وحجز المركبة ليس إذنًا بالعبور.",
      },
      {
        en: "Whether the car you set off in is the car that arrives depends on what is arranged for your particular journey. Some crossings run the whole way on one vehicle; others change hands at the border. Which applies to yours is written into the quotation before you accept it, so it is not something to discover on the day.",
        ar: "وأما كون السيارة التي تنطلق بها هي التي تصل، فيعتمد على ما رُتّب لرحلتك بعينها. فبعض العبور يمضي كاملًا بمركبة واحدة؛ وبعضه ينتقل إلى يد أخرى عند الحدود. وما ينطبق على رحلتك يُكتب في عرض السعر قبل قبولك له، فلا يكون ممّا تكتشفه يوم السفر.",
      },
    ],
    guideNote: {
      en: "We keep a separate guide to this crossing which sets out what the Causeway Authority and Bahrain's visa portal actually publish — documents, insurance, fees — and marks clearly what could not be confirmed from an official source. Read that before you travel. This page is for arranging the car.",
      ar: "ولدينا دليل مستقل لهذا المعبر يبيّن ما تنشره فعلًا المؤسسة العامة للجسر وبوابة التأشيرات البحرينية — من وثائق وتأمين ورسوم — ويوسم بوضوح ما تعذّر تأكيده من مصدر رسمي. فاقرأه قبل سفرك. أما هذه الصفحة فلترتيب السيارة.",
    },
    guideRouteKey: "saudiToBahrain",
  },

  faqs: [
    {
      question: {
        en: "What does a private car from Dammam to Bahrain cost?",
        ar: "كم تكلّف سيارة خاصة من الدمام إلى البحرين؟",
      },
      answer: {
        en: "From 500 SAR for a sedan and from 600 SAR for a full-size SUV, per vehicle and one way, not per person. The mid-size SUV and the van run this route but are priced per journey rather than from a published figure, so ask and you will be told before you book. Every figure is a starting price: the exact one depends on your two addresses, the date and the vehicle, and it is confirmed in writing first.",
        ar: "من 500 ريال للسيدان ومن 600 ريال للدفعة الكبيرة، للمركبة وللاتجاه الواحد، لا للشخص. أما الدفعة المتوسطة والفان فتعملان على هذا المسار لكن تُسعَّران بحسب الرحلة لا برقم منشور، فاسأل ويُقال لك قبل الحجز. وكل رقم سعر بداية: والدقيق منه يعتمد على عنوانيك والتاريخ والمركبة، ويُعتمد كتابةً أولًا.",
      },
    },
    {
      question: {
        en: "How long does the journey to Bahrain take?",
        ar: "كم تستغرق الرحلة إلى البحرين؟",
      },
      answer: {
        en: "About an hour to an hour and a quarter of driving for the seventy-seven to eighty-one kilometres, plus however long the border takes on the day. We publish the driving time because it is ours to publish; we do not publish a border time because it is set by the authorities on both sides and by how busy the crossing is, and any number we printed would be a guess. If you are connecting to a flight, tell us and the car leaves earlier.",
        ar: "نحو ساعة إلى ساعة وربع من القيادة للسبعة والسبعين إلى الواحد والثمانين كيلومترًا، إضافة إلى ما يستغرقه المعبر في ذلك اليوم. وننشر زمن القيادة لأنه ممّا نملك نشره؛ ولا ننشر زمنًا للمعبر لأنه تحدده الجهات الرسمية في الجانبين ومقدار الازدحام، وأي رقم نطبعه سيكون تخمينًا. فإن كنت متصلًا برحلة جوية فأخبرنا وتنطلق السيارة أبكر.",
      },
    },
    {
      question: {
        en: "Can you collect me from King Fahd International Airport and drive to Bahrain?",
        ar: "هل يمكن استقبالي من مطار الملك فهد الدولي والتوجه إلى البحرين؟",
      },
      answer: {
        en: "Yes, and it costs the same as a pickup in Dammam itself — the airport is not priced separately on this route. Give the flight number when you ask so the car is matched to the arrival rather than to a clock time.",
        ar: "نعم، وبسعر الاستقبال من الدمام نفسها — فالمطار لا يُسعَّر منفردًا على هذا المسار. واذكر رقم الرحلة حين تسأل لتُطابَق السيارة مع الوصول لا مع ساعة محددة.",
      },
    },
    {
      question: {
        en: "Is Al Khobar to Bahrain cheaper, since the causeway is right there?",
        ar: "هل الخبر إلى البحرين أرخص، والجسر هناك مباشرة؟",
      },
      answer: {
        en: "Al Khobar and Dhahran sit closer to the causeway than Dammam does, but the difference is small enough that our rate card prices the three together rather than splitting them — so a pickup in Al Khobar starts at the same 500 SAR. Ask anyway if you are leaving from somewhere else in the province, because Jubail, Al Ahsa and Qatif are genuinely further and are quoted on the distance.",
        ar: "الخبر والظهران أقرب إلى الجسر من الدمام، لكن الفرق من الصغر بحيث تُسعّر قائمتنا الثلاث جملةً لا منفصلةً — فالاستقبال من الخبر يبدأ من 500 ريال نفسها. واسأل على أي حال إن كنت تنطلق من موضع آخر في المنطقة، فالجبيل والأحساء والقطيف أبعد حقًا وتُسعَّر بحسب المسافة.",
      },
    },
    {
      question: {
        en: "Will the same car and driver take me the whole way?",
        ar: "هل تأخذني السيارة والسائق نفسهما الطريق كله؟",
      },
      answer: {
        en: "It depends on what is arranged for your journey. Some crossings run the whole way on one vehicle and others change hands at the border, and which applies to yours is written into the quotation before you accept it rather than left to be discovered on the day. If running the whole way in one car matters to you, say so when you ask.",
        ar: "يعتمد على ما رُتّب لرحلتك. فبعض العبور يمضي كاملًا بمركبة واحدة وبعضه ينتقل إلى يد أخرى عند الحدود، وما ينطبق على رحلتك يُكتب في عرض السعر قبل قبولك له لا يُترك لتكتشفه يوم السفر. فإن كان المضيّ كله بسيارة واحدة يهمّك فاذكره حين تسأل.",
      },
    },
    {
      question: {
        en: "Can you bring me back from Bahrain the same day?",
        ar: "هل يمكن إرجاعي من البحرين في اليوم نفسه؟",
      },
      answer: {
        en: "Yes — the route is short enough that a day trip is ordinary rather than ambitious. Tell us roughly when you want to return and it is quoted as two one-way journeys, each priced on its own, so you can see what each leg costs. Whether the driver waits with you or returns and collects you later is your choice and it changes the price, so it is settled before you book.",
        ar: "نعم — فالمسار من القصر بحيث تكون رحلة اليوم الواحد أمرًا عاديًا لا طامحًا. فأخبرنا تقريبًا بموعد رجوعك ويُسعَّر الأمر رحلتين ذهابًا، كل منهما مُسعَّرة وحدها، لترى كم تكلّف كل رحلة. وأما انتظار السائق معك أو رجوعه ثم عودته إليك لاحقًا فخيارك وهو يغيّر السعر، فيُحسم قبل الحجز.",
      },
    },
    {
      question: {
        en: "What documents do I need to cross?",
        ar: "ما الوثائق التي أحتاجها للعبور؟",
      },
      answer: {
        en: "That depends on your nationality, your documents and the regulations in force on the day, and it differs between passengers in the same car — so check it with the official immigration and border authorities for both countries rather than with us. We arrange the vehicle; we do not advise on entry, and booking a car is not permission to cross. Our separate crossing guide sets out what the Causeway Authority and Bahrain's visa portal publish, and marks what could not be confirmed officially.",
        ar: "يعتمد ذلك على جنسيتك ووثائقك والأنظمة السارية في حينه، ويختلف بين ركاب في السيارة نفسها — فتحقّق منه لدى جهات الجوازات والحدود الرسمية في البلدين لا لدينا. فنحن نرتّب المركبة؛ ولا نُفتي في الدخول، وحجز السيارة ليس إذنًا بالعبور. ويبيّن دليل العبور المستقل لدينا ما تنشره المؤسسة العامة للجسر وبوابة التأشيرات البحرينية، ويوسم ما تعذّر تأكيده رسميًا.",
      },
    },
  ],

  cta: {
    eyebrow: { en: "Dammam → Bahrain", ar: "الدمام ← البحرين" },
    heading: {
      en: "Get a price for the causeway crossing",
      ar: "احصل على سعر للعبور عبر الجسر",
    },
    body: {
      en: "Tell us the pickup address, the Bahraini address, the date and how many of you are travelling. You will get a written price for the vehicle before anything is booked, and if you are coming back, a price for that leg too.",
      ar: "أخبرنا بعنوان الاستقبال والعنوان في البحرين والتاريخ وعددكم. وستحصل على سعر مكتوب للمركبة قبل أي حجز، وإن كنت عائدًا فسعر تلك الرحلة كذلك.",
    },
    button: { en: "Request a price", ar: "اطلب سعرًا" },
  },

  related: [
    {
      routeKey: "bahrainToDammam",
      label: {
        en: "Bahrain to Dammam, the return leg",
        ar: "من البحرين إلى الدمام، رحلة العودة",
      },
      note: {
        en: "The same crossing the other way, at the same published price — written for the leg that usually carries on to DMM, Al Khobar, Jubail or Riyadh.",
        ar: "المعبر نفسه في الاتجاه المعاكس، بالسعر المنشور نفسه — مكتوب للرحلة التي تمضي عادةً إلى مطار الدمام أو الخبر أو الجبيل أو الرياض.",
      },
    },
    {
      routeKey: "saudiToBahrain",
      label: {
        en: "The King Fahd Causeway crossing guide",
        ar: "دليل العبور عبر جسر الملك فهد",
      },
      note: {
        en: "Documents, insurance and fees as the Causeway Authority and Bahrain's visa portal publish them, with the unconfirmed parts marked. Read this before you travel.",
        ar: "الوثائق والتأمين والرسوم كما تنشرها المؤسسة العامة للجسر وبوابة التأشيرات البحرينية، مع وسم ما لم يُؤكَّد. اقرأه قبل سفرك.",
      },
    },
    {
      routeKey: "saudiToBahrainTransfers",
      label: {
        en: "Saudi Arabia to Bahrain, from anywhere",
        ar: "من السعودية إلى البحرين، من أي مكان",
      },
      note: {
        en: "The same crossing from Riyadh, Jeddah or elsewhere in the Kingdom, with the published prices for each route we price.",
        ar: "المعبر نفسه من الرياض أو جدة أو غيرها من المملكة، مع الأسعار المنشورة لكل مسار نُسعّره.",
      },
    },
    {
      routeKey: "riyadhToBahrain",
      label: { en: "Riyadh to Bahrain", ar: "الرياض إلى البحرين" },
      note: {
        en: "The same causeway at the end of a much longer day, for journeys starting in the capital.",
        ar: "الجسر نفسه في آخر يوم أطول كثيرًا، لمن تبدأ رحلته من العاصمة.",
      },
    },
    {
      routeKey: "dammam",
      label: { en: "Dammam transfers", ar: "النقل في الدمام" },
      note: {
        en: "Everything we run from Dammam and the Eastern Province, inside the Kingdom and out of it.",
        ar: "كل ما نشغّله من الدمام والمنطقة الشرقية، داخل المملكة وخارجها.",
      },
    },
    {
      routeKey: "dammamAirport",
      label: {
        en: "King Fahd International Airport transfers",
        ar: "النقل من مطار الملك فهد الدولي",
      },
      note: {
        en: "Arrivals and departures at DMM, priced the same as the city and matched to the flight.",
        ar: "الوصول والمغادرة في مطار الدمام، بسعر المدينة نفسه ومطابَقة مع الرحلة.",
      },
    },
  ],
};
