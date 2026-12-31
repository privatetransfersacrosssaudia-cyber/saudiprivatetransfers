/**
 * Global navigation, shared by the header and the footer.
 *
 * Built per locale so English and Arabic keep entirely separate internal link
 * sets, as the cluster specification requires. Routes that do not exist yet
 * are marked `planned`; the header renders those as plain text rather than
 * links, so the site never ships a nav item that leads nowhere.
 */

import { type Bilingual, type Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";

export type NavLink = {
  label: string;
  href: string;
  description?: string;
  /** True while the destination page does not exist yet. */
  planned?: boolean;
};

export type NavGroup = {
  label: string;
  href?: string;
  items?: NavLink[];
};

const t = <T,>(value: Bilingual<T>, locale: Locale): T => value[locale];

/**
 * A link to a section of the locale's own homepage.
 *
 * The fragment sits after the trailing slash — `/en/#faq`, not `/en#faq`.
 * The slashless form would answer 308 and lose the fragment on the way.
 */
const homeAnchor = (locale: Locale, anchor: string) =>
  `${href(locale, "home")}#${anchor}`;

export function primaryNav(locale: Locale): NavGroup[] {
  return [
    {
      label: t({ en: "Home", ar: "الرئيسية" }, locale),
      href: href(locale, "home"),
    },
    {
      label: t({ en: "Destinations", ar: "الوجهات" }, locale),
      href: homeAnchor(locale, "destinations"),
      items: [
        {
          label: t({ en: "Riyadh", ar: "الرياض" }, locale),
          href: href(locale, "riyadh"),
          description: t(
            {
              en: "Airport, railway, hotel and intercity",
              ar: "المطار والقطار والفنادق وبين المدن",
            },
            locale
          ),
        },
        {
          // One entry for the region rather than three: keeps the menu
          // manageable. It opens the Riyadh hub's region section, which links
          // to each destination hub.
          label: t({ en: "Riyadh Region", ar: "منطقة الرياض" }, locale),
          href: `${href(locale, "riyadh")}#riyadh-region`,
          description: t(
            { en: "Diriyah, Al Kharj, Shaqra", ar: "الدرعية والخرج وشقراء" },
            locale
          ),
        },
        {
          label: t({ en: "Jeddah", ar: "جدة" }, locale),
          href: href(locale, "jeddah"),
          description: t({ en: "Red Sea gateway", ar: "بوابة البحر الأحمر" }, locale),
        },
        {
          label: t({ en: "Makkah", ar: "مكة المكرمة" }, locale),
          href: href(locale, "makkah"),
          description: t(
            { en: "Arrivals, hotels, onward", ar: "الوصول والفنادق والسفر" },
            locale
          ),
        },
        {
          label: t({ en: "Taif", ar: "الطائف" }, locale),
          href: href(locale, "taif"),
          description: t(
            { en: "Mountain city, two roads up", ar: "مدينة جبلية وطريقان إليها" },
            locale
          ),
        },
        {
          label: t({ en: "Rabigh", ar: "رابغ" }, locale),
          href: href(locale, "rabigh"),
          description: t(
            { en: "Red Sea coast and KAEC", ar: "الساحل والمدينة الاقتصادية" },
            locale
          ),
        },
        {
          label: t({ en: "Madinah", ar: "المدينة المنورة" }, locale),
          href: href(locale, "madinah"),
          description: t({ en: "Airport, station, hotels, Ziyarat", ar: "المطار والقطار والفنادق والمزارات" }, locale),
        },
        {
          label: t({ en: "AlUla", ar: "العلا" }, locale),
          href: href(locale, "alula"),
          description: t({ en: "Airport, Old Town, Hegra", ar: "المطار والبلدة القديمة والحِجر" }, locale),
        },
        {
          label: t({ en: "Yanbu", ar: "ينبع" }, locale),
          href: href(locale, "yanbu"),
          description: t({ en: "Town, airport, industrial city", ar: "ينبع البحر والمطار والصناعية" }, locale),
        },
        {
          label: t({ en: "Dammam, Al Khobar & Dhahran", ar: "الدمام والخبر والظهران" }, locale),
          href: href(locale, "dammam"),
          description: t({ en: "Airport, hotels, three cities", ar: "المطار والفنادق والمدن الثلاث" }, locale),
        },
        {
          label: t({ en: "Jubail", ar: "الجبيل" }, locale),
          href: href(locale, "jubail"),
          description: t({ en: "Old town, Industrial City", ar: "الجبيل البلد والصناعية" }, locale),
        },
        {
          label: t({ en: "Al Ahsa", ar: "الأحساء" }, locale),
          href: href(locale, "alAhsa"),
          description: t({ en: "Airport and hotels", ar: "المطار والفنادق" }, locale),
        },
        {
          label: t({ en: "Abha & Khamis Mushait", ar: "أبها وخميس مشيط" }, locale),
          href: href(locale, "abha"),
          description: t({ en: "Local transfers in both cities", ar: "التوصيل داخل المدينتين" }, locale),
        },
        {
          label: t({ en: "Jazan, Sabya & Abu Arish", ar: "جازان وصبيا وأبو عريش" }, locale),
          href: href(locale, "jazan"),
          description: t({ en: "Local transfers in three areas", ar: "التوصيل في ثلاث مناطق" }, locale),
        },
        {
          label: t({ en: "Najran", ar: "نجران" }, locale),
          href: href(locale, "najran"),
          description: t({ en: "Local transfers in the city", ar: "التوصيل داخل المدينة" }, locale),
        },
        {
          label: t({ en: "Tabuk", ar: "تبوك" }, locale),
          href: href(locale, "tabuk"),
          description: t({ en: "City and airport transfers", ar: "التوصيل في المدينة والمطار" }, locale),
        },
        {
          label: t({ en: "Buraydah", ar: "بريدة" }, locale),
          href: href(locale, "buraydah"),
          description: t({ en: "City, airport and hotels", ar: "المدينة والمطار والفنادق" }, locale),
        },
        {
          label: t({ en: "Unaizah", ar: "عنيزة" }, locale),
          href: href(locale, "unaizah"),
          description: t({ en: "Local, hotels and Buraydah", ar: "داخل المدينة والفنادق وبريدة" }, locale),
        },
      ],
    },
    {
      label: t({ en: "Riyadh routes", ar: "رحلات الرياض" }, locale),
      href: href(locale, "riyadh"),
      items: [
        {
          label: t({ en: "All Riyadh transfers", ar: "جميع خدمات الرياض" }, locale),
          href: href(locale, "riyadh"),
          description: t(
            { en: "Airport, railway, hotels, intercity", ar: "المطار والقطار والفنادق وبين المدن" },
            locale
          ),
        },
        {
          label: t({ en: "Riyadh airport transfers", ar: "النقل من مطار الرياض" }, locale),
          href: href(locale, "riyadhAirport"),
          description: t(
            { en: "Arrivals and departures", ar: "الوصول والمغادرة" },
            locale
          ),
        },
        {
          label: t({ en: "Riyadh railway stations", ar: "محطات قطار الرياض" }, locale),
          href: href(locale, "riyadhRailway"),
          description: t(
            { en: "Both stations, which to use", ar: "المحطتان وأيهما تستخدم" },
            locale
          ),
        },
        {
          label: t({ en: "Riyadh hotel transfers", ar: "النقل من فنادق الرياض" }, locale),
          href: href(locale, "riyadhHotel"),
          description: t({ en: "A named entrance", ar: "مدخل محدد" }, locale),
        },
        {
          label: t({ en: "Riyadh to Jeddah", ar: "الرياض إلى جدة" }, locale),
          href: href(locale, "riyadhToJeddah"),
          description: t({ en: "Across the peninsula", ar: "عبر شبه الجزيرة" }, locale),
        },
        {
          label: t({ en: "Riyadh to Dammam", ar: "الرياض إلى الدمام" }, locale),
          href: href(locale, "riyadhToDammam"),
          description: t({ en: "Out to the Gulf coast", ar: "إلى ساحل الخليج" }, locale),
        },
        {
          label: t({ en: "Riyadh to Hofuf", ar: "الرياض إلى الهفوف" }, locale),
          href: href(locale, "riyadhToHofuf"),
          description: t({ en: "Into the Al Ahsa oasis", ar: "إلى واحة الأحساء" }, locale),
        },
        {
          label: t({ en: "Riyadh to Al Khobar", ar: "الرياض إلى الخبر" }, locale),
          href: href(locale, "riyadhToAlKhobar"),
          description: t({ en: "Corniche and causeway", ar: "الكورنيش وجسر الملك فهد" }, locale),
        },
        {
          label: t({ en: "Riyadh to Buraydah", ar: "الرياض إلى بريدة" }, locale),
          href: href(locale, "riyadhToBuraydah"),
          description: t({ en: "North into Qassim", ar: "شمالًا إلى القصيم" }, locale),
        },
        {
          label: t({ en: "Riyadh to Taif", ar: "الرياض إلى الطائف" }, locale),
          href: href(locale, "riyadhToTaif"),
          description: t({ en: "Up to the highlands", ar: "صعودًا إلى المرتفعات" }, locale),
        },
        {
          label: t({ en: "Riyadh to Hail", ar: "الرياض إلى حائل" }, locale),
          href: href(locale, "riyadhToHail"),
          description: t({ en: "Six hours north", ar: "ست ساعات شمالًا" }, locale),
        },
        {
          label: t({ en: "Riyadh to AlUla", ar: "الرياض إلى العُلا" }, locale),
          href: href(locale, "riyadhToAlUla"),
          description: t({ en: "Drive or fly, compared", ar: "برًّا أم جوًّا، مقارنة" }, locale),
        },
      ],
    },
    {
      label: t({ en: "Jeddah", ar: "جدة" }, locale),
      href: href(locale, "jeddah"),
      items: [
        {
          label: t({ en: "All Jeddah transfers", ar: "جميع خدمات جدة" }, locale),
          href: href(locale, "jeddah"),
          description: t(
            { en: "Airport, Makkah, intercity", ar: "المطار ومكة وبين المدن" },
            locale
          ),
        },
        {
          label: t({ en: "Jeddah airport transfers", ar: "النقل من مطار جدة" }, locale),
          href: href(locale, "jeddahAirport"),
          description: t(
            { en: "King Abdulaziz arrivals", ar: "الوصول إلى الملك عبدالعزيز" },
            locale
          ),
        },
        {
          label: t({ en: "Jeddah to Makkah", ar: "من جدة إلى مكة" }, locale),
          href: href(locale, "jeddahToMakkah"),
          description: t(
            { en: "Airport or city to your hotel", ar: "من المطار أو المدينة إلى فندقك" },
            locale
          ),
        },
        {
          label: t({ en: "Riyadh to Jeddah", ar: "الرياض إلى جدة" }, locale),
          href: href(locale, "riyadhToJeddah"),
          description: t(
            { en: "The road from the capital", ar: "الطريق من العاصمة" },
            locale
          ),
        },
      ],
    },
    {
      label: t({ en: "Services", ar: "الخدمات" }, locale),
      href: homeAnchor(locale, "services"),
    },
    {
      label: t({ en: "How it works", ar: "كيف نعمل" }, locale),
      href: homeAnchor(locale, "how-it-works"),
    },
    {
      label: t({ en: "FAQ", ar: "الأسئلة الشائعة" }, locale),
      href: homeAnchor(locale, "faq"),
    },
  ];
}

/** The one conversion target repeated across the site. */
export function quoteCta(locale: Locale) {
  return {
    label: t({ en: "Request a quote", ar: "اطلب عرض سعر" }, locale),
    href: href(locale, "getQuote"),
  };
}

export function footerNav(
  locale: Locale
): { heading: string; links: NavLink[] }[] {
  return [
    {
      heading: t({ en: "Riyadh transfers", ar: "رحلات الرياض" }, locale),
      links: [
        {
          label: t({ en: "Riyadh transfers", ar: "خدمات النقل في الرياض" }, locale),
          href: href(locale, "riyadh"),
        },
        {
          label: t({ en: "Riyadh airport transfers", ar: "النقل من مطار الرياض" }, locale),
          href: href(locale, "riyadhAirport"),
        },
        {
          label: t({ en: "Riyadh railway stations", ar: "محطات قطار الرياض" }, locale),
          href: href(locale, "riyadhRailway"),
        },
        {
          label: t({ en: "Riyadh hotel transfers", ar: "النقل من فنادق الرياض" }, locale),
          href: href(locale, "riyadhHotel"),
        },
        {
          label: t({ en: "Diriyah transfers", ar: "التوصيل إلى الدرعية" }, locale),
          href: href(locale, "diriyah"),
        },
        {
          label: t({ en: "Riyadh–Al Kharj transfers", ar: "التوصيل بين الرياض والخرج" }, locale),
          href: href(locale, "alKharj"),
        },
        {
          label: t({ en: "Riyadh to Shaqra", ar: "الرياض إلى شقراء" }, locale),
          href: href(locale, "shaqra"),
        },
        {
          label: t({ en: "Riyadh to Jeddah", ar: "الرياض إلى جدة" }, locale),
          href: href(locale, "riyadhToJeddah"),
        },
        {
          label: t({ en: "Riyadh to Dammam", ar: "الرياض إلى الدمام" }, locale),
          href: href(locale, "riyadhToDammam"),
        },
        {
          label: t({ en: "Riyadh to Hofuf", ar: "الرياض إلى الهفوف" }, locale),
          href: href(locale, "riyadhToHofuf"),
        },
        {
          label: t({ en: "Riyadh to Al Khobar", ar: "الرياض إلى الخبر" }, locale),
          href: href(locale, "riyadhToAlKhobar"),
        },
        {
          label: t({ en: "Riyadh to Buraydah", ar: "الرياض إلى بريدة" }, locale),
          href: href(locale, "riyadhToBuraydah"),
        },
        {
          label: t({ en: "Riyadh to Taif", ar: "الرياض إلى الطائف" }, locale),
          href: href(locale, "riyadhToTaif"),
        },
        {
          label: t({ en: "Riyadh to Hail", ar: "الرياض إلى حائل" }, locale),
          href: href(locale, "riyadhToHail"),
        },
        {
          label: t({ en: "Riyadh to AlUla", ar: "الرياض إلى العُلا" }, locale),
          href: href(locale, "riyadhToAlUla"),
        },
      ],
    },
    {
      heading: t({ en: "Makkah Region", ar: "منطقة مكة المكرمة" }, locale),
      links: [
        {
          label: t({ en: "Jeddah transfers", ar: "نقل خاص في جدة" }, locale),
          href: href(locale, "jeddah"),
        },
        {
          label: t({ en: "Jeddah airport transfers", ar: "النقل من مطار جدة" }, locale),
          href: href(locale, "jeddahAirport"),
        },
        {
          label: t({ en: "Jeddah to Makkah", ar: "من جدة إلى مكة" }, locale),
          href: href(locale, "jeddahToMakkah"),
        },
        {
          label: t({ en: "Jeddah to Taif", ar: "من جدة إلى الطائف" }, locale),
          href: href(locale, "jeddahToTaif"),
        },
        {
          label: t({ en: "Taif to Jeddah", ar: "من الطائف إلى جدة" }, locale),
          href: href(locale, "taifToJeddah"),
        },
        {
          label: t({ en: "Makkah transfers", ar: "التوصيل في مكة المكرمة" }, locale),
          href: href(locale, "makkah"),
        },
        {
          label: t({ en: "Taif transfers", ar: "التوصيل في الطائف" }, locale),
          href: href(locale, "taif"),
        },
        {
          label: t({ en: "Makkah to Taif", ar: "من مكة إلى الطائف" }, locale),
          href: href(locale, "makkahToTaif"),
        },
        {
          label: t({ en: "Taif to Makkah", ar: "من الطائف إلى مكة" }, locale),
          href: href(locale, "taifToMakkah"),
        },
        {
          label: t({ en: "Jeddah to Rabigh", ar: "من جدة إلى رابغ" }, locale),
          href: href(locale, "rabigh"),
        },
        {
          label: t({ en: "Riyadh to Jeddah", ar: "الرياض إلى جدة" }, locale),
          href: href(locale, "riyadhToJeddah"),
        },
      ],
    },
    {
      heading: t({ en: "Madinah Region", ar: "منطقة المدينة المنورة" }, locale),
      links: [
        {
          label: t({ en: "Madinah transfers", ar: "التوصيل في المدينة المنورة" }, locale),
          href: href(locale, "madinah"),
        },
        {
          label: t({ en: "AlUla transfers", ar: "التوصيل في العلا" }, locale),
          href: href(locale, "alula"),
        },
        {
          label: t({ en: "Madinah to AlUla", ar: "المدينة المنورة إلى العُلا" }, locale),
          href: href(locale, "madinahToAlUla"),
        },
        {
          label: t({ en: "Yanbu transfers", ar: "التوصيل في ينبع" }, locale),
          href: href(locale, "yanbu"),
        },
      ],
    },
    {
      heading: t({ en: "Eastern Province", ar: "المنطقة الشرقية" }, locale),
      links: [
        {
          label: t({ en: "Dammam, Al Khobar & Dhahran", ar: "الدمام والخبر والظهران" }, locale),
          href: href(locale, "dammam"),
        },
        {
          label: t({ en: "Jubail transfers", ar: "التوصيل في الجبيل" }, locale),
          href: href(locale, "jubail"),
        },
        {
          label: t({ en: "Al Ahsa transfers", ar: "التوصيل في الأحساء" }, locale),
          href: href(locale, "alAhsa"),
        },
        {
          label: t({ en: "Riyadh to Hofuf", ar: "الرياض إلى الهفوف" }, locale),
          href: href(locale, "riyadhToHofuf"),
        },
        {
          label: t({ en: "Dammam to Hofuf", ar: "الدمام إلى الهفوف" }, locale),
          href: href(locale, "dammamToHofuf"),
        },
      ],
    },
    {
      heading: t({ en: "Asir Region", ar: "منطقة عسير" }, locale),
      links: [
        {
          label: t({ en: "Abha & Khamis Mushait", ar: "أبها وخميس مشيط" }, locale),
          href: href(locale, "abha"),
        },
      ],
    },
    {
      heading: t({ en: "Jazan Region", ar: "منطقة جازان" }, locale),
      links: [
        {
          label: t({ en: "Jazan, Sabya & Abu Arish", ar: "جازان وصبيا وأبو عريش" }, locale),
          href: href(locale, "jazan"),
        },
      ],
    },
    {
      heading: t({ en: "Najran Region", ar: "منطقة نجران" }, locale),
      links: [
        {
          label: t({ en: "Najran transfers", ar: "التوصيل في نجران" }, locale),
          href: href(locale, "najran"),
        },
      ],
    },
    {
      heading: t({ en: "Tabuk Region", ar: "منطقة تبوك" }, locale),
      links: [
        {
          label: t({ en: "Tabuk transfers", ar: "التوصيل في تبوك" }, locale),
          href: href(locale, "tabuk"),
        },
      ],
    },
    {
      heading: t({ en: "Qassim Region", ar: "منطقة القصيم" }, locale),
      links: [
        {
          label: t({ en: "Buraydah transfers", ar: "التوصيل في بريدة" }, locale),
          href: href(locale, "buraydah"),
        },
        {
          label: t({ en: "Unaizah transfers", ar: "التوصيل في عنيزة" }, locale),
          href: href(locale, "unaizah"),
        },
      ],
    },
    {
      heading: t({ en: "Services", ar: "الخدمات" }, locale),
      links: [
        // Deliberately still the nationwide services section, not the Riyadh
        // airport page. This column describes the service across Riyadh,
        // Jeddah, Madinah and Dammam; sending it to a Riyadh-only page
        // would be the wrong answer for three of those four airports. The
        // Riyadh page is linked from the Riyadh column above, from the hub and
        // from the header.
        {
          label: t({ en: "Airport transfers", ar: "النقل من وإلى المطار" }, locale),
          href: homeAnchor(locale, "services"),
        },
        {
          label: t({ en: "City-to-city transfers", ar: "النقل بين المدن" }, locale),
          href: homeAnchor(locale, "intercity"),
        },
        {
          label: t({ en: "Hotel transfers", ar: "النقل من وإلى الفنادق" }, locale),
          href: homeAnchor(locale, "services"),
        },
        {
          label: t({ en: "Private day trips", ar: "رحلات يومية خاصة" }, locale),
          href: homeAnchor(locale, "services"),
        },
      ],
    },
    {
      heading: t({ en: "Pilgrimage", ar: "الحج والعمرة" }, locale),
      links: [
        {
          label: t({ en: "Hajj transfers", ar: "نقل الحجاج" }, locale),
          href: homeAnchor(locale, "pilgrimage"),
        },
        {
          label: t({ en: "Umrah transfers", ar: "نقل المعتمرين" }, locale),
          href: homeAnchor(locale, "pilgrimage"),
        },
        {
          label: t({ en: "Ziyarat journeys", ar: "رحلات الزيارة" }, locale),
          href: homeAnchor(locale, "pilgrimage"),
        },
        {
          // The only one of these four with a page of its own. The other three
          // stay on the homepage section until they have somewhere real to go;
          // a link to a page that does not exist is worse than an anchor.
          label: t({ en: "Makkah to Madinah", ar: "مكة إلى المدينة" }, locale),
          href: href(locale, "makkahToMadinah"),
        },
      ],
    },
    {
      heading: t({ en: "Plan a journey", ar: "خطّط رحلتك" }, locale),
      links: [
        {
          label: t({ en: "How it works", ar: "كيف نعمل" }, locale),
          href: homeAnchor(locale, "how-it-works"),
        },
        {
          label: t({ en: "Vehicle options", ar: "خيارات المركبات" }, locale),
          href: homeAnchor(locale, "vehicles"),
        },
        {
          label: t({ en: "Questions", ar: "الأسئلة الشائعة" }, locale),
          href: homeAnchor(locale, "faq"),
        },
        {
          label: t({ en: "Request a quote", ar: "اطلب عرض سعر" }, locale),
          href: href(locale, "getQuote"),
        },
      ],
    },
    {
      // Travel information, deliberately in its own group rather than filed
      // under Services: these guides describe journeys this company does not
      // operate, and grouping them with our services would blur that.
      heading: t({ en: "Travel guides", ar: "أدلة السفر" }, locale),
      links: [
        {
          label: t({ en: "About us", ar: "من نحن" }, locale),
          href: href(locale, "about"),
        },
        {
          label: t({ en: "Contact us", ar: "تواصل معنا" }, locale),
          href: href(locale, "contact"),
        },
        {
          label: t({ en: "Privacy policy", ar: "سياسة الخصوصية" }, locale),
          href: href(locale, "privacy"),
        },
        {
          label: t({ en: "Terms and conditions", ar: "الشروط والأحكام" }, locale),
          href: href(locale, "terms"),
        },
        {
          label: t(
            { en: "Saudi Arabia to Bahrain", ar: "من السعودية إلى البحرين" },
            locale
          ),
          href: href(locale, "saudiToBahrain"),
        },
      ],
    },
  ];
}
