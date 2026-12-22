import { destinations } from "@/lib/content/destinations";
import { faqs } from "@/lib/content/faqs";
import { services } from "@/lib/content/services";
import { htmlLang, type Locale } from "@/lib/i18n/config";
import { href, type RouteKey } from "@/lib/i18n/routes";
import { absoluteUrl, site, socialProfiles } from "@/lib/site";

/**
 * Structured data.
 *
 * Only facts that are true of the service appear here. There is deliberately
 * no aggregateRating, review, priceRange, opening hours or postal address:
 * none of those are established, and inventing them to win a rich result is
 * exactly the kind of thing that gets a site penalised.
 *
 * The telephone and the two addresses were on that list until the owner
 * published them. They are now printed on every page, in the bar above the
 * header and in the footer, so stating them here repeats a visible fact
 * rather than asserting a new one — which is the test every entry in this
 * file has to pass. Opening hours and a postal address stay out: still not
 * established.
 *
 * Organization and WebSite are shared; each page adds its own WebPage,
 * BreadcrumbList and — where it has questions — FAQPage.
 */

const organizationId = `${site.url}/#organization`;
const websiteId = (locale: Locale) => `${site.url}/#website-${locale}`;

function organization(locale: Locale) {
  const { phone, email, bookingEmail } = site.contact;
  const profiles = socialProfiles();

  // Each channel is spread in only when it is configured, so an unset value
  // in lib/site.ts removes it from the graph rather than emitting null.
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: site.name,
    url: absoluteUrl(href(locale, "home")),
    description: site.description[locale],
    areaServed: { "@type": "Country", name: "Saudi Arabia" },
    // The profiles that belong to this business. `sameAs` is what tells a
    // search engine that these accounts and this domain are one entity
    // rather than several with similar names, so the reputation each earns
    // accrues to the same thing. Omitted entirely when none is configured:
    // an empty array is a claim that there are no profiles.
    ...(profiles.length ? { sameAs: profiles.map((p) => p.url) } : {}),
    ...(phone ? { telephone: phone } : {}),
    ...(email ? { email } : {}),
    contactPoint: [
      ...(phone
        ? [
            {
              "@type": "ContactPoint",
              telephone: phone,
              contactType: "customer service",
              areaServed: "SA",
              availableLanguage: ["en", "ar"],
            },
          ]
        : []),
      ...(bookingEmail
        ? [
            {
              "@type": "ContactPoint",
              email: bookingEmail,
              contactType: "reservations",
              areaServed: "SA",
              availableLanguage: ["en", "ar"],
            },
          ]
        : []),
    ],
    knowsAbout: destinations.map((d) => `Private transfers in ${d.name.en}`),
  };
}

function website(locale: Locale) {
  return {
    "@type": "WebSite",
    "@id": websiteId(locale),
    url: absoluteUrl(href(locale, "home")),
    name: site.name,
    inLanguage: htmlLang[locale],
    publisher: { "@id": organizationId },
  };
}

export type Crumb = { name: string; routeKey: RouteKey };

/**
 * A BreadcrumbList for the visible breadcrumb trail. The two must always
 * agree, so both are built from the same array.
 */
export function breadcrumbJsonLd(locale: Locale, crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(href(locale, crumbs[crumbs.length - 1].routeKey))}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(href(locale, crumb.routeKey)),
    })),
  };
}

export function faqJsonLd(
  locale: Locale,
  routeKey: RouteKey,
  entries: { question: string; answer: string }[],
) {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(href(locale, routeKey))}#faq`,
    inLanguage: htmlLang[locale],
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };
}

/** Structured data for the homepage. */
export function homepageJsonLd(locale: Locale, title: string) {
  const url = absoluteUrl(href(locale, "home"));

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(locale),
      website(locale),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description: site.description[locale],
        inLanguage: htmlLang[locale],
        isPartOf: { "@id": websiteId(locale) },
        about: { "@id": organizationId },
        primaryImageOfPage: absoluteUrl("/images/riyadh-skyline.webp"),
      },
      {
        // The catalogue of what can be requested, without prices, since every
        // journey is quoted individually.
        "@type": "Service",
        "@id": `${site.url}/#service-${locale}`,
        serviceType: "Private ground transfer",
        provider: { "@id": organizationId },
        areaServed: { "@type": "Country", name: "Saudi Arabia" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Private transfer services",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.name[locale],
              description: service.detail[locale],
            },
          })),
        },
      },
      faqJsonLd(
        locale,
        "home",
        faqs.map((faq) => ({
          question: faq.question[locale],
          answer: faq.answer[locale],
        })),
      ),
    ],
  };
}

/**
 * Structured data for a page in the Riyadh cluster.
 *
 * A route page describes one journey, so it carries a Service scoped to that
 * journey rather than repeating the whole catalogue. `distanceKm` and
 * `duration` are not emitted as schema properties: there is no honest
 * schema.org field for an approximate road distance on a quoted service, and
 * putting an estimate into structured data reads as a commitment.
 */
export function clusterPageJsonLd({
  locale,
  routeKey,
  title,
  description,
  imageUrl,
  crumbs,
  serviceName,
  serviceDescription,
  faqEntries,
  areaServed,
  offers,
  extraGraph,
}: {
  locale: Locale;
  routeKey: RouteKey;
  title: string;
  description: string;
  imageUrl?: string;
  crumbs: Crumb[];
  serviceName: string;
  serviceDescription: string;
  faqEntries: { question: string; answer: string }[];
  /**
   * Countries the page's service actually covers. Defaults to Saudi Arabia,
   * which is right for all the domestic pages but wrong for a cross-border
   * one: a Bahrain-to-Dammam service is not served only in Saudi Arabia, and
   * saying so understates the entity to anything reading the graph.
   */
  areaServed?: string[];
  /**
   * The published starting fare, if the rate card holds one. Emitted as an
   * Offer with a `minPrice`, never a fixed `price`, because every figure on
   * the card is a starting price and marking one as fixed would be a false
   * claim in machine-readable form.
   */
  offers?: { minPrice: number; currency: string };
  /** Route-specific entities: the places the journey names, and so on. */
  extraGraph?: unknown[];
}) {
  const url = absoluteUrl(href(locale, routeKey));

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(locale),
      website(locale),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: htmlLang[locale],
        isPartOf: { "@id": websiteId(locale) },
        about: { "@id": organizationId },
        ...(imageUrl ? { primaryImageOfPage: absoluteUrl(imageUrl) } : {}),
        breadcrumb: {
          "@id": `${absoluteUrl(href(locale, crumbs[crumbs.length - 1].routeKey))}#breadcrumb`,
        },
      },
      breadcrumbJsonLd(locale, crumbs),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: serviceName,
        description: serviceDescription,
        serviceType: "Private ground transfer",
        provider: { "@id": organizationId },
        areaServed: (areaServed ?? ["Saudi Arabia"]).map((name) => ({
          "@type": "Country",
          name,
        })),
        ...(offers
          ? {
              offers: {
                "@type": "Offer",
                priceCurrency: offers.currency,
                priceSpecification: {
                  "@type": "PriceSpecification",
                  minPrice: offers.minPrice,
                  priceCurrency: offers.currency,
                  valueAddedTaxIncluded: false,
                },
                availability: "https://schema.org/InStock",
              },
            }
          : {}),
      },
      ...(faqEntries.length ? [faqJsonLd(locale, routeKey, faqEntries)] : []),
      ...(extraGraph ?? []),
    ],
  };
}

/**
 * Structured data for a standing page that is not a journey: About, Contact,
 * the privacy policy and their like.
 *
 * These pages were emitting no JSON-LD at all, which meant the Organization
 * node — and with it `sameAs`, the telephone and the contact points — was
 * missing from exactly the pages a search engine looks at hardest when it is
 * deciding who runs a site.
 *
 * Deliberately narrower than `clusterPageJsonLd`:
 *
 * - **No Service node.** That one describes a bookable transfer. A privacy
 *   policy is not a bookable transfer, and attaching the catalogue to one
 *   would assert something false in machine-readable form.
 * - **No BreadcrumbList.** The rule on `breadcrumbJsonLd` is that the markup
 *   mirrors a visible trail, and none of these pages renders one. Emitting a
 *   trail that a reader cannot see is the sort of mismatch that gets
 *   structured data ignored.
 *
 * `pageType` takes the schema.org subtype where one genuinely fits —
 * `AboutPage` and `ContactPage` exist and are understood. There is no
 * subtype for a privacy policy, so that page stays a plain `WebPage` rather
 * than borrowing a type that means something else.
 */
export function sitePageJsonLd({
  locale,
  routeKey,
  title,
  description,
  imageUrl,
  pageType = "WebPage",
  faqEntries = [],
}: {
  locale: Locale;
  routeKey: RouteKey;
  title: string;
  description: string;
  imageUrl?: string;
  pageType?: "WebPage" | "AboutPage" | "ContactPage";
  /**
   * Questions the page actually renders. Same rule as the cluster pages:
   * the FAQPage node is emitted only when there is a visible accordion
   * carrying the identical text, so the markup never describes a page the
   * reader is not looking at.
   */
  faqEntries?: { question: string; answer: string }[];
}) {
  const url = absoluteUrl(href(locale, routeKey));

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(locale),
      website(locale),
      {
        "@type": pageType,
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: htmlLang[locale],
        isPartOf: { "@id": websiteId(locale) },
        about: { "@id": organizationId },
        ...(imageUrl ? { primaryImageOfPage: absoluteUrl(imageUrl) } : {}),
      },
      ...(faqEntries.length ? [faqJsonLd(locale, routeKey, faqEntries)] : []),
    ],
  };
}

/**
 * Structured data for a researched guide — the border guides, which are
 * articles about crossing rather than offers to drive one.
 *
 * An `Article` on top of the WebPage, because that is what the page is: a
 * written, dated, authored piece whose claims are each traced to a source.
 * `dateModified` is the guide's own `lastVerified`, which is a recorded fact
 * rather than a publishing flourish. There is deliberately no
 * `datePublished`: the date the guide first went up is not recorded
 * anywhere, and inventing one to satisfy a rich-result checklist is exactly
 * what the rest of this file refuses to do.
 *
 * No Service node, for two reasons. The page is a guide, not a journey; and
 * the journey it describes is already owned by the route pages, so a second
 * Service for the same crossing would split one offering across two
 * entities.
 *
 * No BreadcrumbList either — same rule as `sitePageJsonLd`: these pages
 * render no visible trail.
 */
export function guidePageJsonLd({
  locale,
  routeKey,
  title,
  headline,
  description,
  imageUrl,
  dateModified,
  faqEntries,
}: {
  locale: Locale;
  routeKey: RouteKey;
  /** The meta title, used as the WebPage name. */
  title: string;
  /** The visible h1. Kept separate because Google truncates a headline. */
  headline: string;
  description: string;
  imageUrl?: string;
  /** ISO date the guide's claims were last checked against their sources. */
  dateModified?: string;
  faqEntries: { question: string; answer: string }[];
}) {
  const url = absoluteUrl(href(locale, routeKey));
  const image = imageUrl ? absoluteUrl(imageUrl) : undefined;

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(locale),
      website(locale),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: htmlLang[locale],
        isPartOf: { "@id": websiteId(locale) },
        about: { "@id": organizationId },
        ...(image ? { primaryImageOfPage: image } : {}),
        ...(dateModified ? { dateModified } : {}),
      },
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline,
        description,
        inLanguage: htmlLang[locale],
        mainEntityOfPage: { "@id": `${url}#webpage` },
        author: { "@id": organizationId },
        publisher: { "@id": organizationId },
        ...(image ? { image } : {}),
        ...(dateModified ? { dateModified } : {}),
      },
      ...(faqEntries.length ? [faqJsonLd(locale, routeKey, faqEntries)] : []),
    ],
  };
}

/**
 * Serialises JSON-LD for embedding in a script tag, escaping `<` so a value
 * can never break out of the element.
 */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
