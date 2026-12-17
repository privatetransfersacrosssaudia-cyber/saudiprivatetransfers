import type { Bilingual } from "@/lib/i18n/config";

/**
 * Global interface strings — chrome rather than page content.
 *
 * Page copy is not here: it lives beside the page that owns it, so a
 * translation can be read next to the sentence it translates. This file is
 * only for strings that appear on every page.
 *
 * The Arabic is written, not transliterated from the English word order.
 */
export const ui = {
  skipToContent: {
    en: "Skip to content",
    ar: "تخطّي إلى المحتوى",
  },
  openMenu: {
    en: "Open menu",
    ar: "فتح القائمة",
  },
  closeMenu: {
    en: "Close menu",
    ar: "إغلاق القائمة",
  },
  menu: {
    en: "Menu",
    ar: "القائمة",
  },
  mainNavigation: {
    en: "Main",
    ar: "التنقل الرئيسي",
  },
  footerNavigation: {
    en: "Footer",
    ar: "روابط التذييل",
  },
  breadcrumb: {
    en: "Breadcrumb",
    ar: "مسار التصفح",
  },
  home: {
    en: "Home",
    ar: "الرئيسية",
  },
  switchLanguage: {
    en: "العربية",
    ar: "English",
  },
  switchLanguageLabel: {
    en: "Read this page in Arabic",
    ar: "اقرأ هذه الصفحة بالإنجليزية",
  },
  quoteCta: {
    en: "Request a quote",
    ar: "اطلب عرض سعر",
  },
  footerIntro: {
    en:
      "Private car, SUV, van and minibus transfers arranged across Saudi " +
      "Arabia — airports, hotels, intercity routes and pilgrimage journeys. " +
      "Tell us the journey and we send a quotation.",
    ar:
      "نُرتّب رحلات نقل خاصة بسيارات وسيارات دفع رباعي وڤانات وحافلات صغيرة " +
      "في جميع أنحاء المملكة العربية السعودية — من المطارات والفنادق وبين " +
      "المدن وفي رحلات الحج والعمرة. أخبرنا بتفاصيل رحلتك ونرسل لك عرض سعر.",
  },
  footerDisclaimer: {
    en:
      "arranges private road transport. We are not an official Hajj or Umrah " +
      "operator and do not issue visas, pilgrimage permits or travel " +
      "packages. Journey times and distances shown on this site are " +
      "approximate. Availability and price are confirmed in writing for each " +
      "journey before it is booked.",
    ar:
      "يُرتّب النقل البري الخاص. نحن لسنا مشغّلاً رسمياً للحج أو العمرة ولا " +
      "نُصدر تأشيرات أو تصاريح حج أو برامج سياحية. أزمنة الرحلات والمسافات " +
      "المذكورة في هذا الموقع تقريبية. يتم تأكيد التوفّر والسعر كتابةً لكل " +
      "رحلة قبل الحجز.",
  },
  footerRights: {
    en: "All rights reserved.",
    ar: "جميع الحقوق محفوظة.",
  },
  /** Links the attribution the photograph licences require. */
  footerPhotoCredits: {
    en: "Photo credits",
    ar: "حقوق الصور",
  },
  footerEmailLabel: {
    en: "Email",
    ar: "البريد الإلكتروني",
  },
  footerFollowLabel: {
    en: "Follow",
    ar: "تابعنا",
  },
  /** Contact bar, above the header. */
  contactBarGeneral: {
    en: "Enquiries",
    ar: "للاستفسارات",
  },
  contactBarBookings: {
    en: "Bookings",
    ar: "للحجوزات",
  },
  /**
   * The number in the bar. WhatsApp only: the business does not take voice
   * calls, so nothing offers one and there is no `tel:` link anywhere.
   */
  contactBarCall: {
    en: "WhatsApp",
    ar: "واتساب",
  },
  /** The hero and header call to action. */
  bookOnWhatsapp: {
    en: "Book on WhatsApp",
    ar: "احجز عبر واتساب",
  },
  contactBarWhatsappLink: {
    en: "Message us on WhatsApp",
    ar: "راسلنا على واتساب",
  },
  /** The site-wide journey starter above the footer. */
  quoteBandHeading: {
    en: "Start a journey from here",
    ar: "ابدأ رحلتك من هنا",
  },
  quoteBandLead: {
    en: "Tell us where you are going and roughly when. You will get a written quotation — the form sends an enquiry, not a booking.",
    ar: "أخبرنا إلى أين تقصد ومتى تقريبًا. وسيصلك عرض سعر مكتوب — فالنموذج يرسل طلبًا لا حجزًا.",
  },
  footerWhatsappLabel: {
    en: "WhatsApp",
    ar: "واتساب",
  },
  /** Sub-line on the mobile quote bar, so the button is not a bare verb. */
  quoteBarHint: {
    en: "Tell us your journey, get a price",
    ar: "أخبرنا بتفاصيل رحلتك واحصل على السعر",
  },
  /**
   * The WhatsApp link that now sits beside every quote button. Worded as an
   * alternative rather than a competing instruction: the quote form is still
   * the way to get a price in writing, and this is for the visitor who would
   * rather type a message than fill in fields.
   */
  askOnWhatsapp: {
    en: "Or ask on WhatsApp",
    ar: "أو اسأل عبر واتساب",
  },
  whatsappAria: {
    en: "Message us on WhatsApp",
    ar: "راسلنا على واتساب",
  },
  /** Prefilled into the WhatsApp thread so the first message is not empty. */
  whatsappPrefill: {
    en: "Hello — I would like a quote for a private transfer.",
    ar: "مرحبًا، أرغب في الحصول على عرض سعر لرحلة نقل خاصة.",
  },
} satisfies Record<string, Bilingual<string>>;

export type UiKey = keyof typeof ui;
