import type { Bilingual } from "@/lib/i18n/config";
import type { RateKey } from "@/lib/content/long-haul/fares";
import type { RelatedLink } from "@/lib/content/riyadh/types";
import type { RouteKey } from "@/lib/i18n/routes";
import type { SiteImageKey } from "@/lib/site-images";

/**
 * The Qassim region pages.
 *
 * These are deliberately NOT `LongHaulPage`. A long-haul page is a line
 * between two points; Qassim is a province with half a dozen towns in it and
 * one road serving all of them, so the page is shaped as a board of
 * destinations rather than a route with milestones.
 *
 * ## The split with `/riyadh-to-buraydah/`
 *
 * That page is the city page: Highway 65 stage by stage, the car-or-train
 * comparison, the distance-ambiguity explainer, waiting and returning the
 * same day. This type carries only what belongs to the *region* — which town
 * you actually need, the farm and rest-house addresses, the harvest calendar,
 * the multi-town day, and the regional airport. Nothing in here should
 * restate the city page, and the two must not share an FAQ.
 */

/** One town on the region board. */
export type QassimTown = {
  name: Bilingual<string>;
  /** Written out rather than transliterated, so the board reads bilingually. */
  arabicName: string;
  /**
   * Where it sits relative to Buraydah, in words. No kilometre figure: the
   * rate card prices Qassim as one region and we have no per-town distance we
   * can stand behind, so the page quotes to the address instead of implying a
   * precision we do not have.
   */
  position: Bilingual<string>;
  why: Bilingual<string>;
  /** Links the tile to its own page where one exists. */
  routeKey?: RouteKey;
};

/** One entry in the regional calendar. */
export type QassimSeason = {
  when: Bilingual<string>;
  title: Bilingual<string>;
  body: Bilingual<string>;
};

/**
 * A guide row. Rendered as a two-column ledger, not as numbered cards — the
 * Doha pages already use numbered cards and these must not read alike.
 *
 * No row may assert a rule that is the authorities' to set, or a timing we
 * cannot stand behind.
 */
export type QassimGuideRow = {
  item: Bilingual<string>;
  detail: Bilingual<string>;
};

export type QassimPage = {
  routeKey: RouteKey;
  reverseRouteKey?: RouteKey;

  heroImageKey: SiteImageKey;
  boardImageKey: SiteImageKey;
  seasonImageKey: SiteImageKey;
  roadImageKey: SiteImageKey;

  from: Bilingual<string>;
  to: Bilingual<string>;

  seo: { title: Bilingual<string>; description: Bilingual<string> };
  crumbLabel: Bilingual<string>;

  hero: {
    eyebrow: Bilingual<string>;
    h1: Bilingual<string>;
    lead: Bilingual<string>;
    /** Sits on the hero photograph, above the "from" price. */
    photoCaption: Bilingual<string>;
  };

  /** The dark rail under the hero. Four figures, no more. */
  rail: { label: Bilingual<string>; value: Bilingual<string> }[];

  /** Which row of the rate card this page publishes. */
  rateKey: RateKey;
  fareHeading: Bilingual<string>;
  fareLead: Bilingual<string>;
  /** One line per vehicle saying who it actually suits on this route. */
  vehicleNotes: Bilingual<string>[];

  board?: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    towns: QassimTown[];
    footnote: Bilingual<string>;
  };

  shape: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    rows: { marker: Bilingual<string>; title: Bilingual<string>; body: Bilingual<string> }[];
  };

  seasons?: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    entries: QassimSeason[];
    footnote: Bilingual<string>;
  };

  /**
   * Return direction only. The inverse of the outbound board: not "which
   * town are you going to" but "what are you travelling back towards", since
   * on the way home the deadline is in Riyadh and it is what shapes the day.
   */
  arrivals?: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    items: {
      title: Bilingual<string>;
      /** What this destination changes about the booking. */
      tag: Bilingual<string>;
      body: Bilingual<string>;
      routeKey?: RouteKey;
    }[];
    footnote: Bilingual<string>;
  };

  /**
   * Return direction only. People leave Qassim carrying more than they
   * arrived with, and the vehicle that was right going up is often wrong
   * coming back. No weight or volume limit is stated here: we do not publish
   * one, and inventing a figure would be worse than asking.
   */
  load?: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    paragraphs: Bilingual<string>[];
    note: Bilingual<string>;
  };

  guide: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    columns: { title: Bilingual<string>; rows: QassimGuideRow[] }[];
  };

  faqHeading: Bilingual<string>;
  faqs: { question: Bilingual<string>; answer: Bilingual<string> }[];

  related: RelatedLink[];

  cta: {
    eyebrow: Bilingual<string>;
    heading: Bilingual<string>;
    body: Bilingual<string>;
    button: Bilingual<string>;
  };
};
