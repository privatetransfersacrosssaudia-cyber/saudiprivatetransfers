import type { Bilingual } from "@/lib/i18n/config";
import type { SiteImageKey } from "@/lib/site-images";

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
  {
    name: Bilingual<string>;
    models: Bilingual<string>;
    seats: number;
    /**
     * A photograph of the category, not of a specific car we own.
     *
     * The models above already say "or similar", and the alt text says
     * "the category used for private transfers" rather than "our car",
     * because no fleet is claimed anywhere on this site. These are
     * open-licensed stand-ins chosen as a matched set — all white, all
     * front three-quarter — and are meant to be replaced by photographs
     * of the actual vehicles when those exist. Swapping one is a manifest
     * entry and a re-run of `scripts/sync-images.mjs`; no component
     * changes.
     */
    image: SiteImageKey;
  }
> = {
  sedan: {
    name: { en: "Sedan", ar: "سيدان" },
    models: { en: "Toyota Camry or similar", ar: "تويوتا كامري أو ما يماثلها" },
    seats: 3,
    image: "vehicle-sedan",
  },
  midSuv: {
    name: { en: "Mid-size SUV", ar: "دفع رباعي متوسط" },
    models: { en: "Toyota Fortuner or similar", ar: "تويوتا فورتشنر أو ما يماثلها" },
    seats: 5,
    image: "vehicle-mid-suv",
  },
  fullSuv: {
    name: { en: "Full-size SUV", ar: "دفع رباعي كبير" },
    models: { en: "GMC Yukon or similar", ar: "جي إم سي يوكن أو ما يماثلها" },
    seats: 7,
    image: "vehicle-full-suv",
  },
  van: {
    name: { en: "Van", ar: "ڤان" },
    models: { en: "Hyundai Staria or H1", ar: "هيونداي ستاريا أو H1" },
    seats: 7,
    image: "vehicle-van",
  },
};

/** A starting price in SAR, or the sheet's "Ask us". */
export type Fare = number | "ask";

export type RouteRate = {
  /**
   * As written on the rate card, so the page and the sheet never drift.
   *
   * Optional because the card leaves them blank on a row it prices by
   * reference to another ("Same price as from Jeddah"). A blank cell on the
   * sheet is a blank cell here; it is never filled in by estimating from a
   * neighbouring route.
   */
  distance?: Bilingual<string>;
  duration?: Bilingual<string>;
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

  /**
   * Sheet row 38 (route 30), ⇄ — same price both ways.
   *
   * The odd row on the card, and worth knowing before reading the figure:
   * the mid-size SUV is the only vehicle with a printed price. Every other
   * row where the sedan is "Ask us" is a cross-border route — Dubai, Doha,
   * Bahrain, Kuwait — which makes this the only domestic journey shaped
   * that way. The card gives no reason and none is invented on the page;
   * the figure is simply published as what it is, a five-seat SUV price.
   */
  dammamHofuf: {
    distance: { en: "160 km", ar: "160 كم" },
    duration: { en: "1 hour 45 min", ar: "ساعة و45 دقيقة" },
    fares: { sedan: "ask", midSuv: 700, fullSuv: "ask", van: "ask" },
  },

  /**
   * Sheet row 28 (route 21), ⇄ — same price both ways.
   *
   * Two of the four cells are "Ask us", which is the card's ordinary shape
   * for a route of this length rather than anything particular to Al Ahsa:
   * the Dammam and Taif rows out of Riyadh are priced the same way.
   */
  riyadhHofuf: {
    distance: { en: "325–330 km", ar: "325–330 كم" },
    duration: { en: "3.5–4 hours", ar: "3.5–4 ساعات" },
    fares: { sedan: 600, midSuv: "ask", fullSuv: 1000, van: "ask" },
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

  /**
   * Sheet row 5, ⇄. The note is not on this row of the card: it is the
   * card's own rule 6, which applies to any Jeddah Airport pickup of Umrah
   * travellers whatever the destination, so it is published here rather
   * than left for someone to discover on an invoice.
   *
   * Read by both `/jeddah-to-taif/` and `/taif-to-jeddah/`: a `⇄` row is one
   * price in both directions, so one record serves both pages.
   *
   * The card measures this journey at 165–175 km. The Jeddah and Taif hubs
   * both publish a wider 163–201 km range taken from general sources, which
   * is not a contradiction: the card is measuring the route it actually
   * drives. Where the two differ, the card wins — it is the price source.
   */
  jeddahTaif: {
    distance: { en: "165–175 km", ar: "165–175 كم" },
    duration: { en: "2–2½ hours", ar: "ساعتان إلى ساعتين ونصف" },
    fares: { sedan: 500, midSuv: 600, fullSuv: "ask", van: 500 },
    note: {
      en: "The card's standing airport rule applies here: Umrah travellers collected at Jeddah airport add 90 SAR for airport parking. No other traveller is charged it.",
      ar: "تنطبق هنا قاعدة المطار الثابتة في قائمة الأسعار: استقبال المعتمرين من مطار جدة يضيف 90 ريالًا رسوم مواقف المطار، ولا تُحتسب على غيرهم.",
    },
  },

  /**
   * Sheet row 11, ⇄ — the shortest priced route on the card, and the one
   * where the sheet's own note matters: "Same price as from Jeddah". Makkah
   * is not priced independently of Jeddah anywhere on this card, so the two
   * Taif rows carry identical figures by design rather than by coincidence.
   *
   * Read by both `/makkah-to-taif/` and `/taif-to-makkah/`: a `⇄` row is one
   * price in both directions, so one record serves both pages.
   */
  makkahTaif: {
    distance: { en: "88 km", ar: "88 كم" },
    duration: { en: "1¼–1½ hours", ar: "ساعة و15 دقيقة إلى ساعة ونصف" },
    fares: { sedan: 500, midSuv: 600, fullSuv: "ask", van: 500 },
  },

  /**
   * Sheet row 13, ⇄.
   *
   * The distance and duration below are the sheet's own cells, transcribed
   * unchanged as this file's rule requires. They are **not** rendered on the
   * Madinah–AlUla page, and that is deliberate rather than an oversight.
   *
   * The sheet says 330 km and 3 hours 30 min. The site's researched position
   * for this road, set out in lib/content/madinah-region/alula.ts and already
   * published on the AlUla hub, is about 383 km and four to five hours — the
   * Saudi Press Agency's figure of August 2026, as reported by Arab News.
   * Published figures for the road run from roughly 290 km to 383 km because
   * they measure between different points.
   *
   * Two pages that link to each other must not state different distances for
   * the same drive, so the route page carries the sourced figure and leaves
   * these two cells unread. The price is unaffected: the sheet prices the
   * journey, not the kilometre, and 800 SAR is 800 SAR whichever figure is
   * nearer the truth. The owner has been told the sheet's distance column
   * disagrees with the research; if the sheet is corrected, this record and
   * the page's stat band should be re-checked together.
   */
  madinahAlUla: {
    distance: { en: "330 km", ar: "330 كم" },
    duration: { en: "3 hours 30 min", ar: "3 ساعات و30 دقيقة" },
    fares: { sedan: 800, midSuv: "ask", fullSuv: "ask", van: "ask" },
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

  // ---- Cross-border -------------------------------------------------------
  //
  // Sheet rows 33–47, the card's "Cross-border" band. Two of them sit above
  // this comment because a direction-pair page already reads them:
  // `riyadhDubai` (row 37) and `riyadhDoha` (row 36).
  //
  // Read the arrows on these rows carefully. Dammam–Dubai is the one route on
  // the whole card priced `→` in both directions at different figures, so it
  // is two records and must never be collapsed into one.

  /** Sheet row 33, ⇄. No sedan or van figure is published for this distance. */
  jeddahDubai: {
    distance: { en: "1,250 km", ar: "1,250 كم" },
    duration: {
      en: "13–14 hours driving, plus the border",
      ar: "13–14 ساعة قيادة، إضافة إلى المعبر",
    },
    fares: { sedan: "ask", midSuv: "ask", fullSuv: 8000, van: "ask" },
  },

  /**
   * Sheet row 34, ⇄. The card gives no distance or driving time for this
   * row — it prices it by reference to Jeddah instead — so neither is
   * published here.
   */
  makkahDubai: {
    fares: { sedan: "ask", midSuv: "ask", fullSuv: 8000, van: "ask" },
    note: {
      en: "The card prices this at the same figure as from Jeddah.",
      ar: "يُسعّر هذا المسار بالرقم نفسه المعتمد من جدة.",
    },
  },

  /** Sheet row 41, → Dubai only. The return leg is `dubaiDammam`, and dearer. */
  dammamDubai: {
    distance: { en: "850–870 km", ar: "850–870 كم" },
    duration: {
      en: "7.5–8 hours driving, plus the border",
      ar: "7.5–8 ساعة قيادة، إضافة إلى المعبر",
    },
    fares: { sedan: "ask", midSuv: "ask", fullSuv: 4000, van: "ask" },
  },

  /** Sheet row 46, → Dammam only. 500 SAR above the outbound `dammamDubai`. */
  dubaiDammam: {
    distance: { en: "850–870 km", ar: "850–870 كم" },
    duration: {
      en: "7.5–8 hours driving, plus the border",
      ar: "7.5–8 ساعة قيادة، إضافة إلى المعبر",
    },
    fares: { sedan: "ask", midSuv: "ask", fullSuv: 4500, van: "ask" },
  },

  /** Sheet row 35, ⇄. */
  riyadhBahrain: {
    distance: { en: "458–482 km", ar: "458–482 كم" },
    duration: {
      en: "4½–5 hours, plus the border",
      ar: "4½–5 ساعات، إضافة إلى المعبر",
    },
    fares: { sedan: "ask", midSuv: "ask", fullSuv: 2000, van: "ask" },
  },

  /** Sheet row 39, ⇄. The shortest international route on the card. */
  dammamBahrain: {
    distance: { en: "77–81 km", ar: "77–81 كم" },
    duration: {
      en: "1–1¼ hours, plus the border",
      ar: "ساعة إلى ساعة وربع، إضافة إلى المعبر",
    },
    fares: { sedan: 500, midSuv: "ask", fullSuv: 600, van: "ask" },
  },

  /** Sheet row 40, ⇄. */
  dammamDoha: {
    distance: { en: "420 km", ar: "420 كم" },
    duration: {
      en: "4.5–5 hours driving, plus the border",
      ar: "4.5–5 ساعة قيادة، إضافة إلى المعبر",
    },
    fares: { sedan: "ask", midSuv: 1000, fullSuv: 2000, van: "ask" },
  },

  /** Sheet row 45, ⇄. Priced separately from Dammam, and slightly above it. */
  alKhobarDoha: {
    distance: { en: "400–420 km", ar: "400–420 كم" },
    duration: {
      en: "4.5–5.5 hours driving, plus the border",
      ar: "4.5–5.5 ساعة قيادة، إضافة إلى المعبر",
    },
    fares: { sedan: "ask", midSuv: 1100, fullSuv: 2200, van: "ask" },
  },

  /**
   * Sheet row 44, ⇄. A run to the Saudi side of the crossing, not into
   * Qatar — which is why the driving time carries no "plus the border".
   */
  dammamSalwaBorder: {
    distance: { en: "300 km", ar: "300 كم" },
    duration: { en: "3 hours", ar: "3 ساعات" },
    fares: { sedan: 500, midSuv: 1000, fullSuv: 2000, van: "ask" },
  },

  /**
   * Sheet row 38, ⇄. The card annotates the full-size SUV figure "About
   * 300 KWD", which is 3,650 SAR at the pegged rate of 12.17 — the sheet is
   * internally consistent here.
   */
  riyadhKuwait: {
    distance: { en: "680–715 km", ar: "680–715 كم" },
    duration: {
      en: "7½ hours driving, plus the border",
      ar: "7½ ساعة قيادة، إضافة إلى المعبر",
    },
    fares: { sedan: "ask", midSuv: "ask", fullSuv: 3650, van: "ask" },
    note: {
      en: "The rate card gives the full-size SUV figure as about 300 Kuwaiti dinars.",
      ar: "تورد قائمة الأسعار رقم الدفعة الكبيرة بنحو 300 دينار كويتي.",
    },
  },

  /** Sheet row 42, ⇄. */
  dammamKuwait: {
    distance: { en: "470 km", ar: "470 كم" },
    duration: {
      en: "5 hours, plus the border",
      ar: "5 ساعات، إضافة إلى المعبر",
    },
    fares: { sedan: 500, midSuv: "ask", fullSuv: 1200, van: "ask" },
  },

  /**
   * Sheet row 43, ⇄. A run to the Saudi side of the crossing, not into
   * Kuwait — hence no "plus the border" in the driving time.
   */
  dammamKhafjiBorder: {
    distance: { en: "185 km", ar: "185 كم" },
    duration: { en: "2 hours 15 min", ar: "ساعتان وربع" },
    fares: { sedan: 500, midSuv: "ask", fullSuv: 1000, van: "ask" },
  },

  /**
   * Sheet row 47, ⇄. The only row on the card where the two priced
   * categories buy a materially different journey, so the card's note is
   * published verbatim beside the figures rather than summarised.
   */
  tabukAmman: {
    distance: { en: "600 km", ar: "600 كم" },
    duration: {
      en: "6–7 hours, plus the border",
      ar: "6–7 ساعات، إضافة إلى المعبر",
    },
    fares: { sedan: 1200, midSuv: "ask", fullSuv: 1500, van: "ask" },
    note: {
      en: "The sedan price includes a change of car at the border. The full-size SUV goes the whole way in the same car.",
      ar: "يشمل سعر السيارة السيدان تغيير السيارة عند الحدود. أما الدفعة الكبيرة فتمضي الطريق كله بالسيارة نفسها.",
    },
  },
} satisfies Record<string, RouteRate>;

export type RateKey = keyof typeof rates;

/**
 * Ziyarat, from the card's "Umrah & Ziyarat" sheet.
 *
 * Kept separate from `rates` because it is not a route. A Ziyarat booking
 * buys a car and driver for a block of time, so it is priced by duration
 * and has no distance, no origin and no destination — forcing it into
 * `RouteRate` would mean inventing all three.
 *
 * The sheet prices only the sedan and the full-size SUV, and says in terms
 * that a mid-size SUV or a van is arranged on request. That is published as
 * "Ask us" rather than hidden, so the two unpriced categories still read as
 * available.
 *
 * Makkah and Madinah Ziyarat carry the same figures. One record serves both
 * pages, so they cannot drift apart.
 */
export type ZiyaratTier = {
  label: Bilingual<string>;
  fares: Record<VehicleKey, Fare>;
};

export const ziyaratRates: {
  tiers: ZiyaratTier[];
  includes: Bilingual<string>;
  unpriced: Bilingual<string>;
} = {
  tiers: [
    {
      label: { en: "Up to 3 hours", ar: "حتى 3 ساعات" },
      fares: { sedan: 250, midSuv: "ask", fullSuv: 400, van: "ask" },
    },
    {
      label: {
        en: "Full day, 6–8 hours",
        ar: "يوم كامل، 6–8 ساعات",
      },
      fares: { sedan: 600, midSuv: "ask", fullSuv: 1000, van: "ask" },
    },
  ],
  includes: {
    en: "Each figure buys the car and the driver for the time shown.",
    ar: "كل رقم يشمل السيارة والسائق للمدة المذكورة.",
  },
  unpriced: {
    en: "The rate card prices the sedan and the full-size SUV for Ziyarat. A mid-size SUV or a van can be arranged on request, and is quoted before you book rather than carrying a published figure.",
    ar: "تُسعّر قائمة الأسعار السيدان والدفعة الكبيرة للزيارة. ويمكن ترتيب دفعة متوسطة أو فان عند الطلب، ويُسعّر ذلك قبل الحجز لا برقم منشور.",
  },
};

/**
 * One priced leg on a country page. A country page lists several of these,
 * because "Saudi Arabia to Bahrain" is a dozen different journeys sharing a
 * border post, and their prices are nowhere near each other.
 */
export type Corridor = {
  rateKey: RateKey;
  /** Shown to the reader, and used to prefill the enquiry. */
  from: Bilingual<string>;
  to: Bilingual<string>;
  /**
   * Set where the rate card marks the row `→` rather than `⇄`. It makes the
   * page say so, because a reader who assumes the return leg costs the same
   * has been misled on those routes.
   */
  oneWayOnly?: boolean;
};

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
