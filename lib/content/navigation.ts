/**
 * Global navigation, shared by the header and the footer.
 *
 * Built per locale so English and Arabic keep entirely separate internal link
 * sets, as the cluster specification requires. Routes that do not exist yet
 * are marked `planned`; the header renders those as plain text rather than
 * links, so the site never ships a nav item that leads nowhere.
 *
 * ## Why this file is an SEO surface, not just a menu
 *
 * Whatever `footerNav` lists gets an inbound link from all 95 pages of its
 * locale, because the footer is server-rendered on every page. Whatever it
 * omits depends on related-links blocks and hub pages, which is a handful of
 * links at best.
 *
 * `primaryNav` does not have that effect. Its dropdown panels are mounted by
 * Radix only when opened, so their links never reach the HTML a crawler
 * sees. The header is navigation for people; the footer is the link graph.
 *
 * The December 2026 Search Console export made the cost of that gap
 * measurable. Of 190 URLs, 151 had earned impressions over three months and
 * 39 had earned none. Setting aside the pages published in the final ten
 * days, every remaining page with no impressions turned out to have between
 * three and seven inbound internal links, against a site median of 95 — and
 * every one of them was missing from both the header and the footer. The
 * nine regional airport pages, the non-Riyadh hotel pages, the Ziyarat pages
 * and the eastern cross-border routes were all in that set.
 *
 * So the regional footer groups now carry their own airports, hotels and
 * routes, the six country guides have a column of their own, the Services
 * column points at the seven nationwide hubs instead of at homepage anchors,
 * and Umrah and Ziyarat link to their pages rather than to the section that
 * describes them. A homepage anchor is a fine piece of navigation and a dead
 * end as a ranking signal; where a real page exists, the link goes to the
 * page. Hajj keeps its anchor, because it has no page to go to.
 *
 * After the change every one of the 190 URLs has 95 inbound internal links —
 * min, median and max alike. Nothing is starved.
 *
 * The rule to keep: when a new page ships, it belongs in a group here, not
 * only in a related-links list.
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
      /*
       * The seven nationwide service hubs. This was a bare anchor to the
       * homepage until the December 2026 Search Console review found those
       * seven pages reachable from only a handful of places, and every one of
       * them either unindexed or stuck past position 45.
       *
       * This menu is for people, not for crawlers. `NavigationMenuContent` is
       * Radix, which mounts a panel's contents only once it opens, so nothing
       * in `items` appears in the server-rendered HTML and none of it counts
       * as an inbound link. The same is true of every other group here and of
       * the mobile menu. `footerNav` below is the part search engines read —
       * that is where a page has to be listed to gain the link, and it is why
       * these seven also appear there.
       */
      label: t({ en: "Services", ar: "الخدمات" }, locale),
      href: homeAnchor(locale, "services"),
      items: [
        {
          label: t({ en: "Airport transfers", ar: "النقل من المطارات" }, locale),
          href: href(locale, "airportTransfers"),
          description: t(
            { en: "Every airport we cover", ar: "كل المطارات التي نغطيها" },
            locale
          ),
        },
        {
          label: t({ en: "Flight cancelled?", ar: "أُلغيت رحلتك؟" }, locale),
          href: href(locale, "flightCancellation"),
          description: t(
            {
              en: "The road answer, by driving hours",
              ar: "جواب الطريق، بساعات القيادة",
            },
            locale
          ),
        },
        {
          label: t({ en: "City-to-city transfers", ar: "النقل بين المدن" }, locale),
          href: href(locale, "cityToCity"),
          description: t(
            { en: "The intercity board", ar: "لوحة الرحلات بين المدن" },
            locale
          ),
        },
        {
          label: t({ en: "Hotel transfers", ar: "النقل من الفنادق" }, locale),
          href: href(locale, "hotelTransfers"),
          description: t({ en: "A named entrance", ar: "مدخل محدد" }, locale),
        },
        {
          label: t({ en: "Private day trips", ar: "الرحلات اليومية الخاصة" }, locale),
          href: href(locale, "privateDayTrips"),
          description: t(
            { en: "A car for the whole day", ar: "سيارة ليوم كامل" },
            locale
          ),
        },
        {
          label: t({ en: "Umrah transfers", ar: "نقل العمرة" }, locale),
          href: href(locale, "umrahTransfers"),
          description: t(
            { en: "Airport, hotel and between the two Harams", ar: "المطار والفندق وبين الحرمين" },
            locale
          ),
        },
        {
          label: t({ en: "Ziyarat transfers", ar: "النقل للزيارة" }, locale),
          href: href(locale, "ziyaratTransfers"),
          description: t(
            { en: "Makkah and Madinah routes", ar: "مسارات مكة والمدينة" },
            locale
          ),
        },
        {
          label: t({ en: "Cross-border transfers", ar: "النقل عبر الحدود" }, locale),
          href: href(locale, "crossBorderTransfers"),
          description: t(
            { en: "Gulf crossings by road", ar: "عبور الخليج برًّا" },
            locale
          ),
        },
      ],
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
        {
          label: t({ en: "Riyadh to Bahrain", ar: "الرياض إلى البحرين" }, locale),
          href: href(locale, "riyadhToBahrain"),
        },
        {
          label: t({ en: "Riyadh to Kuwait", ar: "الرياض إلى الكويت" }, locale),
          href: href(locale, "riyadhToKuwait"),
        },
        {
          label: t({ en: "Riyadh to Doha", ar: "الرياض إلى الدوحة" }, locale),
          href: href(locale, "riyadhToDoha"),
        },
        {
          label: t({ en: "Doha to Riyadh", ar: "الدوحة إلى الرياض" }, locale),
          href: href(locale, "dohaToRiyadh"),
        },
        {
          label: t({ en: "Riyadh to Dubai", ar: "الرياض إلى دبي" }, locale),
          href: href(locale, "riyadhToDubai"),
        },
        {
          label: t({ en: "Dubai to Riyadh", ar: "دبي إلى الرياض" }, locale),
          href: href(locale, "dubaiToRiyadh"),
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
        {
          label: t({ en: "Jeddah hotel transfers", ar: "النقل إلى فنادق جدة" }, locale),
          href: href(locale, "jeddahHotel"),
        },
        {
          label: t({ en: "Makkah hotel transfers", ar: "النقل إلى فنادق مكة" }, locale),
          href: href(locale, "makkahHotelTransfers"),
        },
        {
          label: t({ en: "Makkah Ziyarat transfers", ar: "النقل للزيارة في مكة" }, locale),
          href: href(locale, "makkahZiyarat"),
        },
        {
          label: t({ en: "Taif airport transfers", ar: "النقل من مطار الطائف" }, locale),
          href: href(locale, "taifAirport"),
        },
        {
          label: t({ en: "Jeddah to Riyadh", ar: "جدة إلى الرياض" }, locale),
          href: href(locale, "jeddahToRiyadh"),
        },
        {
          label: t({ en: "Jeddah Haramain station", ar: "محطة قطار الحرمين بجدة" }, locale),
          href: href(locale, "jeddahStation"),
        },
        {
          label: t({ en: "Makkah Haramain station", ar: "محطة قطار الحرمين بمكة" }, locale),
          href: href(locale, "makkahStation"),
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
        {
          label: t({ en: "Madinah airport transfers", ar: "النقل من مطار المدينة المنورة" }, locale),
          href: href(locale, "madinahAirport"),
        },
        {
          label: t({ en: "Madinah hotel transfers", ar: "النقل إلى فنادق المدينة" }, locale),
          href: href(locale, "madinahHotelTransfers"),
        },
        {
          label: t({ en: "Madinah Ziyarat transfers", ar: "النقل للزيارة في المدينة" }, locale),
          href: href(locale, "madinahZiyarat"),
        },
        {
          label: t({ en: "AlUla airport transfers", ar: "النقل من مطار العلا" }, locale),
          href: href(locale, "alulaAirport"),
        },
        {
          label: t({ en: "Yanbu airport transfers", ar: "النقل من مطار ينبع" }, locale),
          href: href(locale, "yanbuAirport"),
        },
        {
          label: t({ en: "Madinah Haramain station", ar: "محطة قطار الحرمين بالمدينة" }, locale),
          href: href(locale, "madinahStation"),
        },
        {
          label: t({ en: "Jeddah to Madinah", ar: "جدة إلى المدينة" }, locale),
          href: href(locale, "jeddahToMadinah"),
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
        {
          label: t({ en: "Dammam airport transfers", ar: "النقل من مطار الدمام" }, locale),
          href: href(locale, "dammamAirport"),
        },
        {
          label: t({ en: "Al-Ahsa airport transfers", ar: "النقل من مطار الأحساء" }, locale),
          href: href(locale, "alAhsaAirport"),
        },
        {
          label: t({ en: "Dammam to Bahrain", ar: "من الدمام إلى البحرين" }, locale),
          href: href(locale, "dammamToBahrain"),
        },
        {
          label: t({ en: "Bahrain to Dammam", ar: "من البحرين إلى الدمام" }, locale),
          href: href(locale, "bahrainToDammam"),
        },
        {
          label: t({ en: "Dammam to Kuwait", ar: "من الدمام إلى الكويت" }, locale),
          href: href(locale, "dammamToKuwait"),
        },
        {
          label: t({ en: "Dammam to Doha", ar: "من الدمام إلى الدوحة" }, locale),
          href: href(locale, "dammamToDoha"),
        },
        {
          label: t({ en: "Dammam to Dubai", ar: "من الدمام إلى دبي" }, locale),
          href: href(locale, "dammamToDubai"),
        },
        {
          label: t({ en: "Dubai to Dammam", ar: "من دبي إلى الدمام" }, locale),
          href: href(locale, "dubaiToDammam"),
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
        {
          label: t({ en: "Abha airport transfers", ar: "النقل من مطار أبها" }, locale),
          href: href(locale, "abhaAirport"),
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
        {
          label: t({ en: "Jazan airport transfers", ar: "النقل من مطار جازان" }, locale),
          href: href(locale, "jazanAirport"),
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
        {
          label: t({ en: "Najran airport transfers", ar: "النقل من مطار نجران" }, locale),
          href: href(locale, "najranAirport"),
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
        {
          label: t({ en: "Tabuk airport transfers", ar: "النقل من مطار تبوك" }, locale),
          href: href(locale, "tabukAirport"),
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
        {
          label: t({ en: "Qassim airport transfers", ar: "النقل من مطار القصيم" }, locale),
          href: href(locale, "qassimAirport"),
        },
        {
          label: t({ en: "Riyadh to Qassim", ar: "الرياض إلى القصيم" }, locale),
          href: href(locale, "riyadhToQassim"),
        },
        {
          label: t({ en: "Qassim to Riyadh", ar: "القصيم إلى الرياض" }, locale),
          href: href(locale, "qassimToRiyadh"),
        },
      ],
    },
    {
      heading: t({ en: "Services", ar: "الخدمات" }, locale),
      links: [
        // These pointed at homepage anchors until the December 2026 Search
        // Console review. The original note explained that "Airport
        // transfers" must not go to the Riyadh airport page, because this
        // column covers Riyadh, Jeddah, Madinah and Dammam alike — that
        // reasoning still holds and is still honoured: each link now goes to
        // the nationwide hub for its service, never to a city-specific page.
        // What changed is that an anchor passes no ranking signal to the hub
        // it describes, and all four hubs were sitting past position 45.
        {
          label: t({ en: "Airport transfers", ar: "النقل من المطارات" }, locale),
          href: href(locale, "airportTransfers"),
        },
        {
          label: t(
            { en: "Flight cancelled?", ar: "أُلغيت رحلتك؟" },
            locale
          ),
          href: href(locale, "flightCancellation"),
        },
        {
          label: t({ en: "City-to-city transfers", ar: "النقل بين المدن" }, locale),
          href: href(locale, "cityToCity"),
        },
        {
          label: t({ en: "Hotel transfers", ar: "النقل من الفنادق" }, locale),
          href: href(locale, "hotelTransfers"),
        },
        {
          label: t({ en: "Private day trips", ar: "الرحلات اليومية الخاصة" }, locale),
          href: href(locale, "privateDayTrips"),
        },
        {
          label: t({ en: "Cross-border transfers", ar: "النقل عبر الحدود" }, locale),
          href: href(locale, "crossBorderTransfers"),
        },
      ],
    },
    {
      heading: t({ en: "Pilgrimage", ar: "الحج والعمرة" }, locale),
      links: [
        {
          // The one entry here with no page of its own, so it keeps the
          // homepage anchor. A link to a page that does not exist is worse
          // than an anchor; the other four now have real destinations.
          label: t({ en: "Hajj transfers", ar: "نقل الحجاج" }, locale),
          href: homeAnchor(locale, "pilgrimage"),
        },
        {
          label: t({ en: "Umrah transfers", ar: "نقل العمرة" }, locale),
          href: href(locale, "umrahTransfers"),
        },
        {
          label: t({ en: "Ziyarat transfers", ar: "النقل للزيارة" }, locale),
          href: href(locale, "ziyaratTransfers"),
        },
        {
          label: t({ en: "Makkah Ziyarat transfers", ar: "النقل للزيارة في مكة" }, locale),
          href: href(locale, "makkahZiyarat"),
        },
        {
          label: t({ en: "Madinah Ziyarat transfers", ar: "النقل للزيارة في المدينة" }, locale),
          href: href(locale, "madinahZiyarat"),
        },
        {
          label: t({ en: "Makkah to Madinah", ar: "مكة إلى المدينة" }, locale),
          href: href(locale, "makkahToMadinah"),
        },
        {
          label: t({ en: "Riyadh to Makkah", ar: "الرياض إلى مكة" }, locale),
          href: href(locale, "riyadhToMakkah"),
        },
        {
          label: t({ en: "Riyadh to Madinah", ar: "الرياض إلى المدينة" }, locale),
          href: href(locale, "riyadhToMadinah"),
        },
        {
          label: t({ en: "Jeddah to Makkah", ar: "من جدة إلى مكة" }, locale),
          href: href(locale, "jeddahToMakkah"),
        },
      ],
    },
    {
      /*
       * The six country guides had three to seven inbound links each before
       * December 2026, because the only route into them was the cross-border
       * hub. They answer a distinct question from the city-pair pages — what
       * the crossing is, rather than what a particular drive costs — so they
       * get a column rather than being folded into the regional groups where
       * the city pairs live.
       */
      heading: t({ en: "Cross-border", ar: "عبر الحدود" }, locale),
      links: [
        {
          label: t({ en: "Cross-border transfers", ar: "النقل عبر الحدود" }, locale),
          href: href(locale, "crossBorderTransfers"),
        },
        {
          label: t({ en: "Saudi Arabia to Bahrain", ar: "من السعودية إلى البحرين" }, locale),
          href: href(locale, "saudiToBahrainTransfers"),
        },
        {
          label: t({ en: "Saudi Arabia to the UAE", ar: "من السعودية إلى الإمارات" }, locale),
          href: href(locale, "saudiToUae"),
        },
        {
          label: t({ en: "Saudi Arabia to Qatar", ar: "من السعودية إلى قطر" }, locale),
          href: href(locale, "saudiToQatar"),
        },
        {
          label: t({ en: "Saudi Arabia to Kuwait", ar: "من السعودية إلى الكويت" }, locale),
          href: href(locale, "saudiToKuwait"),
        },
        {
          label: t({ en: "Saudi Arabia to Oman", ar: "من السعودية إلى عُمان" }, locale),
          href: href(locale, "saudiToOman"),
        },
        {
          label: t({ en: "Saudi Arabia to Jordan", ar: "من السعودية إلى الأردن" }, locale),
          href: href(locale, "saudiToJordan"),
        },
        // The Gulf road in both directions. It is the one route on the card
        // priced separately each way, so both URLs belong in the footer: a
        // reader arriving from the Emirates is not served by the page headed
        // with the outbound figure.
        {
          label: t({ en: "Dammam to Dubai", ar: "من الدمام إلى دبي" }, locale),
          href: href(locale, "dammamToDubai"),
        },
        {
          label: t({ en: "Dubai to Dammam", ar: "من دبي إلى الدمام" }, locale),
          href: href(locale, "dubaiToDammam"),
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
