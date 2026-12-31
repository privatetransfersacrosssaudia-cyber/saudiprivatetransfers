import type { Bilingual } from "@/lib/i18n/config";
import type { RouteKey } from "@/lib/i18n/routes";
import type { SiteImageKey } from "@/lib/site-images";

/** Shared shapes for the Riyadh cluster's page content. */

export type ClusterFaq = {
  question: Bilingual<string>;
  answer: Bilingual<string>;
};

export type ClusterStat = {
  label: Bilingual<string>;
  value: Bilingual<string>;
  /** Shown as a footnote where the figure is an estimate, not a commitment. */
  note?: Bilingual<string>;
};

export type ClusterBlock = {
  heading: Bilingual<string>;
  paragraphs: Bilingual<string>[];
};

export type RelatedLink = {
  routeKey: RouteKey;
  label: Bilingual<string>;
  note: Bilingual<string>;
};

export type JourneyStage = {
  name: Bilingual<string>;
  detail: Bilingual<string>;
  /** Approximate distance from the origin, in km. */
  km?: number;
};

export type PlannedLink = {
  label: Bilingual<string>;
  note: Bilingual<string>;
};

export type ClusterCta = {
  eyebrow: Bilingual<string>;
  heading: Bilingual<string>;
  body: Bilingual<string>;
  button: Bilingual<string>;
};

/**
 * A side-by-side weighing of two travel options. Only pages where the choice
 * is genuinely open carry one — the Dammam corridor has a rail alternative
 * worth comparing honestly, the Jeddah one does not.
 */
export type Comparison = {
  heading: Bilingual<string>;
  lead: Bilingual<string>;
  columns: {
    title: Bilingual<string>;
    /**
     * A single figure set large above the column — "10–12 hrs" against
     * "1h 35m–2h". Only used where the contrast *is* the argument, which so
     * far is drive-or-fly on the AlUla page.
     */
    headline?: Bilingual<string>;
    points: Bilingual<string>[];
  }[];
  footnote: Bilingual<string>;
};

/**
 * A region and the towns around its centre.
 *
 * Only the Qassim page carries one. There the region is the better answer
 * than the city: people search for Qassim and arrive at Buraydah, and the
 * places they actually want are often Unaizah or Ar Rass.
 */
export type RegionBlock = {
  heading: Bilingual<string>;
  lead: Bilingual<string>;
  centre: { name: Bilingual<string>; note: Bilingual<string> };
  satellites: { name: Bilingual<string>; note: Bilingual<string> }[];
};

/**
 * Labelled points on an elevation profile, drawn as an SVG band with a
 * vehicle climbing it. Rendered by components/motion/climb-profile.tsx.
 *
 * Carried by the two routes where the terrain is the story, and they tell
 * different ones: `/riyadh-to-taif/` climbs 612 m to about 1,879 m across
 * 740 km of desert, while `/makkah-to-taif/` goes 277 m to 2,177 m and back
 * down to 1,800 m in 88. Same destination, two directions of approach, and
 * the shape of the data says which is which without a caption.
 *
 * `metres` are real published elevations, not drawing coordinates — the
 * component scales them against the highest point on the route. The
 * horizontal axis is sequence rather than distance, and every page using
 * this must say so in its `footnote`.
 */
export type ElevationProfile = {
  heading: Bilingual<string>;
  lead: Bilingual<string>;
  points: { name: Bilingual<string>; metres: number; note: Bilingual<string> }[];
  footnote: Bilingual<string>;
};

/** A preparation checklist. Only the Hail page carries one. */
export type Checklist = {
  heading: Bilingual<string>;
  lead: Bilingual<string>;
  items: { title: Bilingual<string>; detail: Bilingual<string> }[];
};

/**
 * Two roads to the same destination, where "which way" is a real question
 * with a published answer rather than a dispatcher's preference.
 *
 * Two pages carry one, and they are not interchangeable. On `/riyadh-to-hail/`
 * the choice is between two desert highways of different length. On
 * `/makkah-to-taif/` it is between a mountain road that bans trucks and large
 * buses outright and closes in fog, and the longer road that does not — so
 * the answer there depends on the vehicle and the weather, not on taste.
 * `/taif-to-makkah/` deliberately does **not** carry one: the same two roads
 * exist in that direction, but they are not what the reader of that page is
 * deciding.
 */
export type RouteChoice = {
  heading: Bilingual<string>;
  lead: Bilingual<string>;
  options: {
    name: Bilingual<string>;
    via: Bilingual<string>;
    distance: Bilingual<string>;
    duration: Bilingual<string>;
    note: Bilingual<string>;
  }[];
  footnote: Bilingual<string>;
};

/**
 * The consolidated airport page.
 *
 * Not a `RoutePageContent`: it has no origin and destination, and its shape is
 * set by the four mandatory `<h2>` sections approved in
 * docs/riyadh-url-inventory.md — arrivals, departures, hotel connections and
 * onward intercity connections. Two directions, one page.
 */
export type AirportPageContent = {
  routeKey: RouteKey;
  imageKey: SiteImageKey;
  seo: { title: Bilingual<string>; description: Bilingual<string> };
  crumbLabel: Bilingual<string>;
  hero: {
    eyebrow: Bilingual<string>;
    h1: Bilingual<string>;
    lead: Bilingual<string>;
  };
  stats: ClusterStat[];
  statsChecked: Bilingual<string>;
  overview: ClusterBlock;
  /**
   * The signature element: arrivals and departures side by side, each with its
   * own `<h2>`. Both are always visible — the page makes the argument for
   * consolidating two directions into one URL by answering both at once, with
   * no switcher and no JavaScript.
   */
  directions: {
    lead: Bilingual<string>;
    panels: {
      heading: Bilingual<string>;
      lead: Bilingual<string>;
      steps: { title: Bilingual<string>; detail: Bilingual<string> }[];
    }[];
  };
  /** The page's unique angle, given its own band. */
  flightNumber: {
    eyebrow: Bilingual<string>;
    heading: Bilingual<string>;
    paragraphs: Bilingual<string>[];
  };
  /** `<h2>` three of four. No link until the hotel page exists. */
  hotels: ClusterBlock;
  /** `<h2>` four of four: the airport as a starting point for a long drive. */
  onward: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    links: RelatedLink[];
  };
  /**
   * What the written quotation states, rather than a list of inclusions.
   * Deliberate: the inclusions themselves are unconfirmed operational
   * information, so the page describes the *process* it can vouch for.
   */
  quotation: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    stated: Bilingual<string>[];
    withheld: Bilingual<string>[];
    footnote: Bilingual<string>;
  };
  practical: { heading: Bilingual<string>; items: ClusterBlock[] };
  booking: ClusterBlock;
  faqHeading: Bilingual<string>;
  faqs: ClusterFaq[];
  related: RelatedLink[];
  cta: ClusterCta;
};

/**
 * The consolidated railway station page.
 *
 * Riyadh has **two** passenger railway stations, not three: the city station
 * on the Dammam line (which SAR's network pages and most travellers call
 * *Riyadh East*) and Riyadh North at Thumamah on the Qurayyat line. "Riyadh
 * East" is an alias for the first, not a third station — see
 * docs/research/railway-architecture-validation.md.
 *
 * So one page, with a substantial section per real station, and the aliases
 * used naturally in the copy rather than split across duplicate URLs.
 */
export type StationPageContent = {
  routeKey: RouteKey;
  imageKey: SiteImageKey;
  seo: { title: Bilingual<string>; description: Bilingual<string> };
  crumbLabel: Bilingual<string>;
  hero: {
    eyebrow: Bilingual<string>;
    h1: Bilingual<string>;
    lead: Bilingual<string>;
  };
  /**
   * The departure-board panel in the hero: one row per station, naming its
   * line and where that line goes. Destinations only — never a time or a
   * fare, neither of which we can know.
   */
  board: {
    caption: Bilingual<string>;
    rows: {
      station: Bilingual<string>;
      line: Bilingual<string>;
      towards: Bilingual<string>;
    }[];
  };
  stats: ClusterStat[];
  statsChecked: Bilingual<string>;
  overview: ClusterBlock;
  /**
   * The signature element: the two corridors drawn as parallel lines of
   * station chips, so "which station do I need" is answered by looking at
   * where you are going.
   */
  corridors: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    lines: {
      name: Bilingual<string>;
      from: Bilingual<string>;
      stops: Bilingual<string>[];
      note: Bilingual<string>;
    }[];
    footnote: Bilingual<string>;
  };
  /** One block per real station, each with its own `<h2>`. */
  stations: {
    heading: Bilingual<string>;
    aliases: Bilingual<string>;
    lead: Bilingual<string>;
    /** Published facts about the station, as a short labelled list. */
    facts: { label: Bilingual<string>; value: Bilingual<string> }[];
    paragraphs: Bilingual<string>[];
    /** Route pages this station's line actually serves. */
    links: RelatedLink[];
    /** Omitted where no honest photograph of that station exists. */
    imageKey?: SiteImageKey;
  }[];
  /** What is documented and what is not — stated plainly, not buried. */
  limits: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    items: Bilingual<string>[];
  };
  practical: { heading: Bilingual<string>; items: ClusterBlock[] };
  booking: ClusterBlock;
  faqHeading: Bilingual<string>;
  faqs: ClusterFaq[];
  related: RelatedLink[];
  cta: ClusterCta;
};

/**
 * The hotel transfers page.
 *
 * The smallest service intent in the Riyadh cluster, and shaped accordingly:
 * no stat band, because the page makes no distance or duration claim; no hero
 * photograph, because we hold none and will not use hotel-branded imagery; one
 * column throughout. The quietest page in the set by design.
 *
 * Its one real insight is that large Riyadh hotels have several entrances, and
 * naming the right one is where transfers actually go wrong. That is advice we
 * can give without needing anything confirmed by a partner.
 */
export type HotelPageContent = {
  routeKey: RouteKey;
  /** Social card and structured data only; nothing is rendered on the page. */
  imageKey: SiteImageKey;
  seo: { title: Bilingual<string>; description: Bilingual<string> };
  crumbLabel: Bilingual<string>;
  hero: {
    eyebrow: Bilingual<string>;
    h1: Bilingual<string>;
    lead: Bilingual<string>;
  };
  /** The unique angle, given the first `<h2>`. */
  entrance: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    kinds: { name: Bilingual<string>; detail: Bilingual<string> }[];
    footnote: Bilingual<string>;
  };
  /** One `<h2>` per kind of hotel journey, each with its own links. */
  journeys: {
    heading: Bilingual<string>;
    paragraphs: Bilingual<string>[];
    links: RelatedLink[];
  }[];
  /** The process, not a list of inclusions nobody has confirmed. */
  quotation: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    items: Bilingual<string>[];
    booking: Bilingual<string>[];
  };
  faqHeading: Bilingual<string>;
  faqs: ClusterFaq[];
  related: RelatedLink[];
  cta: ClusterCta;
};

/**
 * The places a road's own authority names along it, in order, with no
 * distances attached. Only the Riyadh–Makkah page carries one.
 *
 * Deliberately numberless. The Ministry of Transport's route description for
 * Highway 40 names the settlements between the two cities, but the page's
 * segment lengths do not reconcile with each other or with the road's stated
 * total, so per-town distances would be invented precision. The list on its
 * own still earns its place: read as a column it is the length of the day,
 * and that is the thing a reader needs to feel before deciding to drive.
 */
export type WayNames = {
  heading: Bilingual<string>;
  lead: Bilingual<string>;
  from: Bilingual<string>;
  to: Bilingual<string>;
  places: { name: Bilingual<string> }[];
  /** Named in the page, because the list is only worth anything attributed. */
  source: Bilingual<string>;
  footnote: Bilingual<string>;
};

/**
 * A long journey with one substantial city at its middle, drawn as two legs
 * hinged on that city. Only the Riyadh–Madinah page carries one.
 *
 * It exists because this is the single approved route where the midpoint is
 * not a fuel stop but a place the site already documents in full, which makes
 * "where does this break?" a question with a real answer.
 */
export type Midpoint = {
  heading: Bilingual<string>;
  lead: Bilingual<string>;
  hinge: { name: Bilingual<string>; note: Bilingual<string>; routeKey?: RouteKey };
  legs: {
    index: Bilingual<string>;
    name: Bilingual<string>;
    distance: Bilingual<string>;
    duration: Bilingual<string>;
    detail: Bilingual<string>;
  }[];
  footnote: Bilingual<string>;
};

/**
 * The destination's daylight, worked out live, against the length of the
 * drive. Only the Madinah–AlUla page carries one.
 *
 * It exists because this is the one approved route whose planning question is
 * not "which road" or "drive or fly" but *what time to leave*. Almost
 * everything a visitor goes to AlUla for is outdoors and unlit — a rock
 * formation, a tomb facade, an oasis valley — and the drive is four to five
 * hours. Leave Madinah after lunch in December and you arrive to a car park
 * in the dark.
 *
 * The figures are astronomical, not commercial: sunrise and sunset for
 * AlUla's own coordinates. That matters, because it is the one kind of timing
 * claim this site can make without a source it would have to keep checking —
 * opening hours change and are not ours to publish, but sunset is arithmetic.
 *
 * `driveHours` is the upper bound of the published driving range, and the
 * component subtracts it from sunset to get the latest sensible departure.
 * Keep it the upper bound: a reader who leaves at the time this page gives
 * should arrive before dark on a slow day, not only on a fast one.
 */
export type Daylight = {
  heading: Bilingual<string>;
  lead: Bilingual<string>;
  labels: {
    sunrise: Bilingual<string>;
    sunset: Bilingual<string>;
    leaveBy: Bilingual<string>;
  };
  /** Shown until the visitor's own device has worked the times out. */
  loading: Bilingual<string>;
  /** How the departure time was arrived at, stated rather than implied. */
  method: Bilingual<string>;
  footnote: Bilingual<string>;
  /** Upper bound of the published driving range, in hours. */
  driveHours: number;
};

/**
 * Today's five prayer times at one named place, worked out on the reader's
 * own device.
 *
 * A board, not a calculator: it states the times and nothing else. The
 * Makkah–Taif page carries one for Taif, because the useful fact there is
 * what hour it will be at the top when you arrive — on a mountain the sun
 * goes behind the ridge well before maghrib, and people planning an evening
 * in Al Hada ask about it.
 *
 * The times are indicative. Every copy block that uses this type has to say
 * so: the authority is the mosque in front of you, not a page.
 */
export type PrayerBoard = {
  heading: Bilingual<string>;
  lead: Bilingual<string>;
  labels: {
    fajr: Bilingual<string>;
    sunrise: Bilingual<string>;
    dhuhr: Bilingual<string>;
    asr: Bilingual<string>;
    maghrib: Bilingual<string>;
    isha: Bilingual<string>;
  };
  loading: Bilingual<string>;
  method: Bilingual<string>;
  footnote: Bilingual<string>;
};

/**
 * Today's prayer times at the destination, and the hour they imply for
 * leaving. Only the Taif–Makkah page carries one.
 *
 * It is the mirror of `Daylight` and exists for the same reason: the one
 * question that page's reader is actually asking is *what time to set off*,
 * and the answer moves every day. But where AlUla's constraint is the light,
 * Makkah's is the prayer. Almost nobody drives down from Taif to arrive at a
 * neutral hour — they are coming for Umrah, and they want to be at the Haram
 * for a particular prayer rather than arriving as one ends.
 *
 * So the band shows today's five times for Makkah's own coordinates and
 * subtracts the upper bound of the published driving range from each, giving
 * the latest hour to leave Taif and still be there. `driveHours` is the upper
 * bound deliberately: a reader who leaves when this page says should arrive
 * in time on a slow day, not only on a fast one.
 *
 * The times are astronomical arithmetic for a fixed point, not a claim about
 * traffic, parking or how long it takes to reach the mataf from a drop-off
 * point. The copy says so rather than letting a precise clock time imply it.
 */
export type PrayerArrival = {
  heading: Bilingual<string>;
  lead: Bilingual<string>;
  /** Column headers for the table: the prayer, its time, and the departure. */
  columns: {
    prayer: Bilingual<string>;
    at: Bilingual<string>;
    leaveBy: Bilingual<string>;
  };
  /** The five names, in order. Sunrise is not a prayer and is not listed. */
  prayers: {
    fajr: Bilingual<string>;
    dhuhr: Bilingual<string>;
    asr: Bilingual<string>;
    maghrib: Bilingual<string>;
    isha: Bilingual<string>;
  };
  /** Shown until the visitor's own device has worked the times out. */
  loading: Bilingual<string>;
  /**
   * Marks a row that has rolled over to the following day.
   *
   * Once today's departure for a prayer has passed, showing it struck
   * through tells a reader nothing they can act on — and by the evening that
   * is every row in the table. Those rows show tomorrow's figures instead
   * and carry this label, so the band is useful at every hour rather than
   * only in the morning.
   */
  nextDayLabel: Bilingual<string>;
  /** How the departure times were arrived at, stated rather than implied. */
  method: Bilingual<string>;
  footnote: Bilingual<string>;
  /** Upper bound of the published driving range, in hours. */
  driveHours: number;
};

/**
 * The same journey at two elevations, and what the climb or the descent does
 * to the air. Only the Makkah–Taif pair carries one, in opposite directions.
 *
 * It earns a place because on this route the temperature is not background
 * colour — it is the reason the journey exists. Taif is the hill station
 * Makkah empties into in summer, and the gap between the two is wide enough
 * to change what a traveller should be wearing when they get out of the car.
 *
 * Figures are long-term normals, and only the ones every source agrees on
 * are given: a daytime figure for the coolest month and one for the hottest,
 * rounded, at each end. Rainfall is omitted entirely — the datasets for both
 * cities conflict badly enough that publishing a number would be inventing
 * precision. The same rule the Riyadh page's climate section runs on.
 */
/**
 * A full-bleed photograph with one sentence over it.
 *
 * `quote` is the sentence. Keep it short: it is set at display size over a
 * photograph, and a paragraph there is a wall. `support` is the one line of
 * ordinary prose allowed under it. Both are white type over a scrim — see
 * components/layout/photo-band.tsx for why there is no light variant.
 */
export type PhotoInterlude = {
  imageKey: SiteImageKey;
  quote: Bilingual<string>;
  support?: Bilingual<string>;
};

/**
 * The several places one journey can begin, and what changes between them.
 *
 * Only `/jeddah-to-taif/` carries one, and it is the right page for it.
 * Every other route page on this site starts somewhere singular: a Makkah
 * hotel, a Taif address, a Riyadh district. Jeddah does not. A reader on
 * that page has landed at King Abdulaziz, is standing in Al Balad, has just
 * come off the Haramain train, or has walked off a ship — four genuinely
 * different first ten minutes, and four different things we need from them
 * before the journey can be priced.
 *
 * `send` is the point of the whole block: one short line naming what the
 * reader has to give us from that start. A page that lists departure points
 * without saying what each one needs has described the problem and left the
 * reader to solve it.
 */
export type DepartureSet = {
  heading: Bilingual<string>;
  lead: Bilingual<string>;
  points: {
    name: Bilingual<string>;
    detail: Bilingual<string>;
    /** What we need from the reader for this start, in a few words. */
    send: Bilingual<string>;
    /**
     * Which mark the card carries. A presentation hint in content, as
     * `surface` and `tone` are elsewhere, because only the copy knows
     * whether a start is a runway, a door, a platform or a quay.
     */
    icon: "flight" | "address" | "rail" | "sea";
    link?: { routeKey: RouteKey; label: Bilingual<string> };
  }[];
  footnote: Bilingual<string>;
};

/**
 * A journey planned backwards from the hour it has to finish.
 *
 * Only `/taif-to-jeddah/` carries one, because it is the only page here
 * whose readers are overwhelmingly working to a deadline rather than from a
 * pickup. Almost everyone coming down off the escarpment to Jeddah is doing
 * it to catch something — a flight out of King Abdulaziz, most often — and
 * the question in their head is not "how long does it take" but "what time
 * does the car have to leave".
 *
 * ## The line this must not cross
 *
 * The reader supplies the hour they want to be at the airport. We supply
 * the drive and nothing else. We do not publish check-in cut-offs, security
 * queues or how early anyone should be for a given airline: no operator
 * source has ever been readable for this airport, that is the Jeddah
 * cluster's standing rule, and a transport company inventing an airline's
 * advice is the one way this tool could do real harm. `boundary` is where
 * the copy says so, in the reader's face rather than in a footnote.
 *
 * `driveHours` is the upper bound of the published driving range, and
 * `driveLabel` states it, so the arithmetic is never a black box.
 */
export type ReversePlan = {
  heading: Bilingual<string>;
  lead: Bilingual<string>;
  /** Label for the time the reader enters. */
  arriveLabel: Bilingual<string>;
  /** Label for the hour the answer gives. */
  departLabel: Bilingual<string>;
  /** The drive being subtracted, written out — e.g. "2½ hours". */
  driveLabel: Bilingual<string>;
  /** Upper bound of the published driving range, in hours. */
  driveHours: number;
  /** Shown when the sum lands before midnight on the previous day. */
  previousDayLabel: Bilingual<string>;
  /** Where the copy says what this tool refuses to know. */
  boundary: Bilingual<string>;
  footnote: Bilingual<string>;
};

export type ClimateContrast = {
  heading: Bilingual<string>;
  lead: Bilingual<string>;
  /** Low end first, high end second — the order the journey travels in. */
  ends: {
    name: Bilingual<string>;
    elevation: Bilingual<string>;
    /**
     * Labelled figures for the same two months in both places, in the same
     * order in both cards. Usually two — the coolest month by day and the
     * hottest — but a third is allowed where the temperature is not the
     * whole story: `/jeddah-to-taif/` carries summer humidity, because the
     * coast-to-highland difference people actually feel is the air drying
     * out rather than the four degrees it loses.
     */
    readings: { season: Bilingual<string>; value: Bilingual<string> }[];
  }[];
  /** The gap itself, stated once as the thing the reader came for. */
  gap: { value: Bilingual<string>; label: Bilingual<string> };
  advice: { title: Bilingual<string>; detail: Bilingual<string> }[];
  footnote: Bilingual<string>;
};

/** A journey split across days. Only the AlUla page carries one. */
export type Itinerary = {
  heading: Bilingual<string>;
  lead: Bilingual<string>;
  stops: { day: Bilingual<string>; name: Bilingual<string>; detail: Bilingual<string> }[];
  footnote: Bilingual<string>;
};

/**
 * A destination that is a region rather than a point.
 *
 * Built for Riyadh to Hofuf, where the single most useful thing the page can
 * do is pull three names apart. "Al Ahsa" is the governorate, the oasis and,
 * in everyday use, the city of Hofuf itself — so it is not an address, and a
 * driver sent to "Al Ahsa" has been sent to the largest governorate in the
 * Kingdom by area. The panel renders as containment, not as a row of equal
 * cards: the region holds the cities, the cities hold the addresses.
 */
export type RegionAddress = {
  heading: Bilingual<string>;
  lead: Bilingual<string>;
  /** The outer ring: the governorate or region the names all point at. */
  region: {
    name: Bilingual<string>;
    detail: Bilingual<string>;
    /** Two or three figures that make the scale concrete. */
    figures: { value: Bilingual<string>; label: Bilingual<string> }[];
  };
  /** The places inside it that are actually addressable. */
  places: {
    name: Bilingual<string>;
    kind: Bilingual<string>;
    detail: Bilingual<string>;
    /** The one thing the enquiry needs for this place. */
    send: Bilingual<string>;
  }[];
  /**
   * Arrival points that are neither the region nor a street address — an
   * airport, a station. Rendered smaller, because they are not where anybody
   * is actually going.
   */
  points?: {
    name: Bilingual<string>;
    detail: Bilingual<string>;
  }[];
  source: Bilingual<string>;
  footnote: Bilingual<string>;
};

/**
 * A journey short enough to do and undo in a day.
 *
 * Built for Dammam to Hofuf, where an hour and three quarters each way makes
 * the out-and-back the characteristic shape of the booking rather than an
 * unusual request. Drawn symmetrically: the two drives are fixed and known,
 * and the middle — the part the reader is actually going for — is the only
 * variable, which is why it is the widest panel and the one with no figure
 * in it.
 *
 * The boundary matters as much as the shape. We publish no waiting-time
 * allowance anywhere on this site, so the component states that the hours in
 * the middle are quoted rather than assumed, instead of leaving a reader to
 * infer a free wait from a tidy diagram.
 */
export type DayReturn = {
  heading: Bilingual<string>;
  lead: Bilingual<string>;
  /** The two fixed drives. Identical figures, deliberately stated twice. */
  outbound: {
    label: Bilingual<string>;
    distance: Bilingual<string>;
    duration: Bilingual<string>;
  };
  inbound: {
    label: Bilingual<string>;
    distance: Bilingual<string>;
    duration: Bilingual<string>;
  };
  /** The variable middle: no figure, on purpose. */
  middle: {
    label: Bilingual<string>;
    detail: Bilingual<string>;
  };
  /** What the rate card says about the return direction. */
  priceNote: Bilingual<string>;
  /** Where the page stops: no published waiting allowance. */
  boundary: Bilingual<string>;
  footnote: Bilingual<string>;
};

export type RoutePageContent = {
  routeKey: RouteKey;
  imageKey: SiteImageKey;
  seo: { title: Bilingual<string>; description: Bilingual<string> };
  crumbLabel: Bilingual<string>;
  hero: {
    eyebrow: Bilingual<string>;
    h1: Bilingual<string>;
    lead: Bilingual<string>;
  };
  stats: ClusterStat[];
  /**
   * When the distance and driving-time figures above were last verified
   * against public route data, written out in both languages.
   *
   * Required, not optional: a route page without a date would silently look
   * like one that had never been checked. Only move the date when the figures
   * have actually been re-checked — a stale "last checked" line is worse than
   * none, because it transfers confidence it has not earned.
   */
  statsChecked: Bilingual<string>;
  overview: ClusterBlock;
  stages: { heading: Bilingual<string>; lead: Bilingual<string>; items: JourneyStage[] };
  pickup: ClusterBlock;
  dropoff: ClusterBlock;
  practical: { heading: Bilingual<string>; items: ClusterBlock[] };
  booking: ClusterBlock;
  /** Only on routes where a real alternative exists. */
  comparison?: Comparison;
  /** Only on routes that lead somewhere further. */
  onward?: { heading: Bilingual<string>; items: ClusterBlock[] };
  /**
   * The signature element, one per page. Each route page in the cluster owns
   * exactly one of these so no two pages read the same way — the design brief
   * in docs/riyadh-design-concepts.md is enforced here by the type rather
   * than by memory.
   */
  region?: RegionBlock;
  elevation?: ElevationProfile;
  checklist?: Checklist;
  routeChoice?: RouteChoice;
  itinerary?: Itinerary;
  wayNames?: WayNames;
  midpoint?: Midpoint;
  daylight?: Daylight;
  prayerArrival?: PrayerArrival;
  prayerBoard?: PrayerBoard;
  departures?: DepartureSet;
  reversePlan?: ReversePlan;
  regionAddress?: RegionAddress;
  dayReturn?: DayReturn;
  /**
   * Not a signature element — the two escarpment pages both carry one, in
   * opposite directions, because the climb and the descent are the same fact
   * read two ways. Kept out of the one-per-page rule above deliberately.
   */
  climate?: ClimateContrast;
  /**
   * One full-bleed photograph partway down the page, carrying a single line
   * of type and a booking button. Not a signature element either: it is a
   * breath between two dense sections, and any page may have one.
   */
  interlude?: PhotoInterlude;
  faqHeading: Bilingual<string>;
  faqs: ClusterFaq[];
  related: RelatedLink[];
  cta: ClusterCta;
};
