import type { Bilingual } from "@/lib/i18n/config";

/**
 * Published starting fares for the long-distance routes.
 *
 * ## Where these come from
 *
 * Every figure here is transcribed from the owner's own rate card,
 * `docs/Saudi-Private-Transfers-Partner-Rates-December-2026.xlsx`, which
 * carries this business's WhatsApp number and is the authority. Where that
 * sheet and the public reference site disagree, the sheet wins — it already
 * has on the full-size SUV for Jeddah–Riyadh.
 *
 * ## The rules the sheet sets, which this file encodes
 *
 * 1. **Every price is a starting price.** The sheet says so in terms: "from",
 *    and negotiable. Nothing in the UI may present one as a fixed total.
 * 2. **Per vehicle, one way, in SAR** — never per seat.
 * 3. **An airport costs the same as its city.** Jeddah includes JED, Riyadh
 *    includes RUH, Dammam includes DMM, and so on.
 * 4. **Some routes are direction-specific.** The sheet marks a route `⇄` when
 *    the price is the same both ways and `→` when it is not. Riyadh→Dammam
 *    and Dammam→Riyadh carry genuinely different prices, so they are separate
 *    records here and must not be collapsed into one.
 * 5. **"Ask us" is a real answer**, not a missing value. It means the vehicle
 *    runs on that route but is priced per journey.
 *
 * ## The rule for adding to this file
 *
 * A route absent from the sheet is absent from here, and a page without a
 * record renders its quotation copy instead of a table. Do not interpolate a
 * price from a neighbouring route or scale one by distance — on a 900 km
 * journey that is a number somebody travels on.
 */

export type VehicleKey = "sedan" | "midSuv" | "fullSuv" | "van";

/** The four categories as the rate card defines them. */
export const vehicleCatalogue: Record<
  VehicleKey,
  { name: Bilingual<string>; models: Bilingual<string>; seats: number }
> = {
  sedan: {
    name: { en: "Sedan", ar: "سيدان" },
    models: { en: "Toyota Camry or similar", ar: "تويوتا كامري أو ما يماثلها" },
    seats: 3,
  },
  midSuv: {
    name: { en: "Mid-size SUV", ar: "دفع رباعي متوسط" },
    models: { en: "Toyota Fortuner or similar", ar: "تويوتا فورتشنر أو ما يماثلها" },
    seats: 5,
  },
  fullSuv: {
    name: { en: "Full-size SUV", ar: "دفع رباعي كبير" },
    models: { en: "GMC Yukon or similar", ar: "جي إم سي يوكن أو ما يماثلها" },
    seats: 7,
  },
  van: {
    name: { en: "Van", ar: "ڤان" },
    models: { en: "Hyundai Staria or H1", ar: "هيونداي ستاريا أو H1" },
    seats: 7,
  },
};

/** A starting price in SAR, or the sheet's "Ask us". */
export type Fare = number | "ask";

export type RouteRate = {
  /** As written on the rate card, so the page and the sheet never drift. */
  distance: Bilingual<string>;
  duration: Bilingual<string>;
  fares: Record<VehicleKey, Fare>;
  /** A condition the rate card attaches to this route. */
  note?: Bilingual<string>;
};

/**
 * Keyed by route. A `⇄` route on the sheet appears once and is read by both
 * direction pages; a `→` route appears once per direction.
 */
export const rates = {
  /** Sheet row 4, ⇄ — same price both ways. */
  riyadhJeddah: {
    distance: { en: "950 km", ar: "950 كم" },
    duration: { en: "9.5–10.5 hours", ar: "9.5–10.5 ساعة" },
    fares: { sedan: 1500, midSuv: 1700, fullSuv: 3000, van: 2500 },
  },

  /** Sheet row 10, ⇄ — the rate card prices Makkah as Jeddah. */
  riyadhMakkah: {
    distance: { en: "870 km", ar: "870 كم" },
    duration: { en: "9.5–11 hours with stops", ar: "9.5–11 ساعة مع الاستراحات" },
    fares: { sedan: 1500, midSuv: 1700, fullSuv: 3000, van: 2500 },
  },

  /** Sheet row 19, → westbound only. Note the asymmetry with the row below. */
  riyadhToDammam: {
    distance: { en: "414 km", ar: "414 كم" },
    duration: { en: "4 hours", ar: "4 ساعات" },
    fares: { sedan: 700, midSuv: "ask", fullSuv: 1000, van: "ask" },
  },

  /** Sheet row 32, → eastbound only, and cheaper than the reverse. */
  dammamToRiyadh: {
    distance: { en: "413 km", ar: "413 كم" },
    duration: { en: "4 hours", ar: "4 ساعات" },
    fares: { sedan: 550, midSuv: 700, fullSuv: 1000, van: 750 },
  },

  /** Sheet row 25, ⇄. */
  riyadhQassim: {
    distance: { en: "345 km", ar: "345 كم" },
    duration: { en: "3 hours 30 min", ar: "3 ساعات و30 دقيقة" },
    fares: { sedan: 600, midSuv: 700, fullSuv: 1200, van: "ask" },
  },

  /** Sheet row 17, ⇄. Priced separately from Dammam, and not the same. */
  riyadhAlKhobar: {
    distance: { en: "405 km", ar: "405 كم" },
    duration: { en: "4 hours", ar: "4 ساعات" },
    fares: { sedan: 650, midSuv: 800, fullSuv: 1200, van: 800 },
  },

  /** Sheet row 27, ⇄. */
  riyadhTaif: {
    distance: { en: "740 km", ar: "740 كم" },
    duration: { en: "7 hours 30 min", ar: "7 ساعات و30 دقيقة" },
    fares: { sedan: 1200, midSuv: "ask", fullSuv: 1500, van: "ask" },
  },

  /** Sheet row 20, ⇄. */
  riyadhHail: {
    distance: { en: "640 km", ar: "640 كم" },
    duration: { en: "6 hours 30 min", ar: "6 ساعات و30 دقيقة" },
    fares: { sedan: 1000, midSuv: "ask", fullSuv: "ask", van: "ask" },
  },

  /** Sheet row 18, ⇄. */
  riyadhAlUla: {
    distance: { en: "1,030–1,040 km", ar: "1,030–1,040 كم" },
    duration: { en: "10.5–11 hours", ar: "10.5–11 ساعة" },
    fares: { sedan: 1700, midSuv: "ask", fullSuv: "ask", van: "ask" },
  },

  /**
   * Sheet row 3, ⇄. The only row on the card carrying a named surcharge, so
   * it is published rather than quietly folded into the starting price.
   */
  jeddahMadinah: {
    distance: { en: "400 km", ar: "400 كم" },
    duration: { en: "4–4.5 hours", ar: "4–4.5 ساعة" },
    fares: { sedan: 350, midSuv: 600, fullSuv: 1000, van: 450 },
    note: {
      en: "The one exception to the note below: a pickup at Jeddah airport adds 90 SAR for airport parking.",
      ar: "الاستثناء الوحيد من الملاحظة أدناه: الاستقبال من مطار جدة يضيف 90 ريالًا رسوم مواقف المطار.",
    },
  },

  /** Sheet row 9, ⇄ — the card prices Makkah as Jeddah here too. */
  makkahMadinah: {
    distance: { en: "440 km", ar: "440 كم" },
    duration: { en: "4.5–5 hours", ar: "4.5–5 ساعة" },
    fares: { sedan: 350, midSuv: 600, fullSuv: 1000, van: 450 },
  },

  /** Sheet row 37, ⇄. Cross-border: driving time excludes the crossing. */
  riyadhDubai: {
    distance: { en: "1,000–1,060 km", ar: "1,000–1,060 كم" },
    duration: {
      en: "10–10.5 hours driving, plus the border",
      ar: "10–10.5 ساعة قيادة، إضافة إلى المعبر",
    },
    fares: { sedan: 3500, midSuv: 3800, fullSuv: 4500, van: "ask" },
  },

  /** Sheet row 36, ⇄. Cross-border: driving time excludes the crossing. */
  riyadhDoha: {
    distance: { en: "570–600 km", ar: "570–600 كم" },
    duration: {
      en: "5.5–6.5 hours driving, plus the border",
      ar: "5.5–6.5 ساعة قيادة، إضافة إلى المعبر",
    },
    fares: { sedan: "ask", midSuv: 1500, fullSuv: 2500, van: "ask" },
  },
} satisfies Record<string, RouteRate>;

export type RateKey = keyof typeof rates;

/** The lowest published figure on a route, or null if every cell is "Ask us". */
export function lowestFare(rate: RouteRate): number | null {
  return Object.values(rate.fares).reduce<number | null>(
    (low, f) => (typeof f === "number" && (low === null || f < low) ? f : low),
    null,
  );
}

/**
 * The standing conditions from the rate card's "Read me first" sheet. Shown
 * under every fare table, because "from" is doing real work in these numbers
 * and a reader who misses it has been misled.
 */
export const fareBasis: Bilingual<string> = {
  en: "Every figure above is a starting price, per vehicle and one way, in Saudi riyals — not per person. A pickup at the city's airport costs the same as the city itself. The exact price for your journey depends on the two addresses, the date and the vehicle, and it is confirmed in writing before anything is booked. Prices can be discussed.",
  ar: "كل رقم أعلاه سعر يبدأ منه، للمركبة وللاتجاه الواحد، بالريال السعودي — لا للشخص. والاستقبال في مطار المدينة بسعر المدينة نفسه. ويعتمد السعر الدقيق لرحلتك على العنوانين والتاريخ والمركبة، ويُعتمد كتابةً قبل أي حجز. والأسعار قابلة للنقاش.",
};

/** Shown where a category reads "Ask us" on the rate card. */
export const askLabel: Bilingual<string> = {
  en: "Ask us",
  ar: "اسألنا",
};
