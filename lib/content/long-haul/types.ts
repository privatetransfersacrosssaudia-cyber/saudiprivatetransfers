import type { Bilingual } from "@/lib/i18n/config";
import type { RouteKey } from "@/lib/i18n/routes";
import type { SiteImageKey } from "@/lib/site-images";
import type { RateKey, VehicleKey } from "@/lib/content/long-haul/fares";
import type {
  ClusterCta,
  ClusterFaq,
  ClusterStat,
  JourneyStage,
  RelatedLink,
} from "@/lib/content/riyadh/types";

/**
 * A long-distance route page.
 *
 * `rateKey` is optional and that is the point: a route the rate card does not
 * cover renders `noFareNote` instead of a table. The page never carries fare
 * numbers of its own — it names a row in the rate module and that row is the
 * single source — so a price can only be changed where its provenance is
 * recorded.
 */
export type LongHaulPage = {
  routeKey: RouteKey;
  /** The reverse direction, linked as a pair so neither page is a dead end. */
  reverseRouteKey: RouteKey;
  imageKey: SiteImageKey;
  /** Illustrates the "why this drive" section. */
  midImageKey?: SiteImageKey;
  /** A wide plate under the route milestones. */
  roadImageKey?: SiteImageKey;

  /** Set either side of the hero's ruled line. */
  from: Bilingual<string>;
  to: Bilingual<string>;
  distanceLabel: Bilingual<string>;
  durationLabel: Bilingual<string>;

  seo: { title: Bilingual<string>; description: Bilingual<string> };
  crumbLabel: Bilingual<string>;

  hero: {
    eyebrow: Bilingual<string>;
    h1: Bilingual<string>;
    lead: Bilingual<string>;
  };

  stats: ClusterStat[];

  /** Introduces the fare table, or the absence of one. */
  fareLead: Bilingual<string>;
  /** Names a row in `rates`. Omit where the rate card has no price. */
  rateKey?: RateKey;
  /**
   * Who each category is the right answer for ON THIS ROUTE. Kept per page
   * rather than in the catalogue because the advice genuinely differs: a
   * sedan is fine for four hours to Dammam and a poor idea for ten to Dubai.
   */
  vehicleNotes: Record<VehicleKey, Bilingual<string>>;
  /** Rendered in place of the table where `fare` is absent. */
  noFareNote: Bilingual<string>;

  overview: { heading: Bilingual<string>; paragraphs: Bilingual<string>[] };

  /** Only where the choice is genuinely open to the reader. */
  flyOrDrive?: {
    fly: { heading: Bilingual<string>; body: Bilingual<string> };
    drive: {
      heading: Bilingual<string>;
      body: Bilingual<string>;
      points: Bilingual<string>[];
    };
  };

  stages: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    items: JourneyStage[];
  };

  /**
   * Cross-border routes only. The site's standing rule holds here: we publish
   * the crossing's name and the road either side of it, and never its opening
   * hours, waiting times or procedures — those are the authorities' to state
   * and ours to plan around. There is no field for a crossing duration.
   */
  border?: {
    heading: Bilingual<string>;
    lead: Bilingual<string>;
    crossing: { saudiSide: Bilingual<string>; otherSide: Bilingual<string> };
    paragraphs: Bilingual<string>[];
    /** What we decline to promise, stated plainly rather than omitted. */
    note: Bilingual<string>;
  };

  pickup: { heading: Bilingual<string>; paragraphs: Bilingual<string>[] };
  dropoff: { heading: Bilingual<string>; paragraphs: Bilingual<string>[] };
  practical: {
    items: { heading: Bilingual<string>; paragraphs: Bilingual<string>[] }[];
  };

  faqHeading: Bilingual<string>;
  faqs: ClusterFaq[];
  related: RelatedLink[];
  cta: ClusterCta;
};
