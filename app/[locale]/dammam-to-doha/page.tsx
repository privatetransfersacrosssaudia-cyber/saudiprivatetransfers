import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  MessageCircleIcon,
} from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { OriginRatePanels } from "@/components/fares/origin-rate-panels";
import { dammamToDoha as content } from "@/lib/content/cross-border/dammam-doha";
import { lowestFare, rates } from "@/lib/content/long-haul/fares";
import { href } from "@/lib/i18n/routes";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { ui } from "@/lib/i18n/dictionary";
import { altText } from "@/lib/images";
import { image } from "@/lib/site-images";
import { whatsappUrl } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { clusterPageJsonLd, jsonLdScript, type Crumb } from "@/lib/structured-data";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/dammam-to-doha">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  return pageMetadata({
    locale,
    routeKey: content.routeKey,
    title: content.seo.title[locale],
    description: content.seo.description[locale],
    imageKey: content.heroImageKey,
  });
}

const crumbs = (locale: Locale): Crumb[] => [
  { name: ui.home[locale], routeKey: "home" },
  {
    name: locale === "ar" ? "النقل عبر الحدود" : "Cross-border transfers",
    routeKey: "crossBorderTransfers",
  },
  { name: content.crumbLabel[locale], routeKey: content.routeKey },
];

const relatedHeading = { en: "Read next", ar: "اقرأ بعد ذلك" };

/**
 * Dammam to Doha.
 *
 * ## The design idea — two starting points, held side by side
 *
 * This is the one corridor where the rate card prices Dammam and Al Khobar
 * separately, and prices Al Khobar *higher* for a near-identical distance.
 * Everything about the page is built to put that in front of the reader
 * rather than behind a quotation:
 *
 * - The hero's figure is **two origin plates, not one price**. They
 *   straddle a wide photograph of Doha, so the first thing settled is
 *   which city you are leaving from.
 * - The section that follows says plainly that we do not know why the
 *   figures differ and will not invent a reason.
 * - The prices are **stacked origin panels**, not a comparison grid — see
 *   `OriginRatePanels`. Three records on this road are three offers, not
 *   two readings of one journey, so there is nothing to subtract.
 *
 * Deliberately not reused: the clock on `dammam-to-bahrain`, the arrivals
 * board on `bahrain-to-dammam`, the scaled route line and two-leg matrix on
 * `dammam-to-kuwait`. Four route pages, four arguments.
 *
 * ## What the neighbouring pages keep
 *
 * The Qatar country page owns "Qatar has one land border in the world";
 * `riyadh-doha` owns the two-drives-around-one-gate reading and the
 * closure question; `doha-riyadh` owns the border arriving early westbound.
 * This page names Salwa, prices the road, and links out for the gate
 * itself rather than arguing the geography a fourth time.
 *
 * ## Entity markup
 *
 * `areaServed` names both countries. The floor is emitted as an `Offer`
 * carrying `minPrice`, never a fixed `price` — every card figure is a
 * starting price. `extraGraph` carries the places the page names.
 */
export default async function DammamToDohaPage({
  params,
}: PageProps<"/[locale]/dammam-to-doha">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const ar = locale === "ar";
  const hero = image(content.heroImageKey);
  const band = image(content.bandImageKey);
  const cheapest = lowestFare(rates[content.headlineRateKey]);

  const waGeneral = whatsappUrl(
    ar
      ? "السلام عليكم، أرغب في عرض سعر لرحلة خاصة من الدمام إلى الدوحة."
      : "Hello, I would like a quote for a private transfer from Dammam to Doha.",
  );

  const quoteHref = `${href(locale, "getQuote")}?pickup=${encodeURIComponent(
    ar ? "الدمام" : "Dammam",
  )}&dropoff=${encodeURIComponent(ar ? "الدوحة، قطر" : "Doha, Qatar")}`;

  const place = (name: string, country: string, description?: string) => ({
    "@type": "Place",
    name,
    address: { "@type": "PostalAddress", addressCountry: country },
    ...(description ? { description } : {}),
  });

  const jsonLd = clusterPageJsonLd({
    locale,
    routeKey: content.routeKey,
    title: content.seo.title[locale],
    description: content.seo.description[locale],
    imageUrl: hero.src,
    crumbs: crumbs(locale),
    faqEntries: content.faqs.map((f) => ({
      question: f.question[locale],
      answer: f.answer[locale],
    })),
    serviceName: content.hero.h1[locale],
    serviceDescription: content.hero.lead[locale],
    areaServed: ["Saudi Arabia", "Qatar"],
    ...(cheapest !== null ? { offers: { minPrice: cheapest, currency: "SAR" } } : {}),
    extraGraph: [
      place("Dammam", "SA"),
      place("Al Khobar", "SA"),
      place("Dhahran", "SA"),
      place(
        "Salwa",
        "SA",
        "The road crossing between Saudi Arabia and Qatar, facing Abu Samra on the Qatari side.",
      ),
      place("Doha", "QA"),
      place("Hamad International Airport", "QA"),
      place("King Fahd International Airport", "SA"),
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />

      {/* ---- Hero: copy, a wide band, and the two origins straddling it ---

          No `HeroSentinel`: that is the opt-in for a dark hero and turns the
          nav links white, which on sand are unreadable. */}
      <section className="bg-sand" aria-labelledby="dd-title">
        <div className="site-container pt-10 lg:pt-14">
          <Breadcrumbs locale={locale} crumbs={crumbs(locale)} />

          <div className="mt-8 max-w-3xl">
            <p className="text-eyebrow text-brass-deep">
              {content.hero.eyebrow[locale]}
            </p>
            <h1 id="dd-title" className="text-display mt-4 text-balance text-ink">
              {content.hero.h1[locale]}
            </h1>
            <p className="text-lead mt-6 text-pretty text-ink/75">
              {content.hero.lead[locale]}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={quoteHref}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-palm px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                {content.cta.button[locale]}
                <ArrowRightIcon aria-hidden className="size-4 rtl:-scale-x-100" />
              </Link>
              {waGeneral ? (
                <a
                  href={waGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#25D366] px-6 text-sm font-semibold text-[#07351b] transition-opacity hover:opacity-90"
                >
                  <MessageCircleIcon aria-hidden className="size-4" />
                  {ar ? "واتساب" : "WhatsApp"}
                </a>
              ) : null}
            </div>
          </div>
        </div>

        {/* Full-bleed band. The destination, at the width of the page. */}
        <div className="relative mt-12 aspect-16/9 max-h-[24rem] w-full overflow-hidden sm:aspect-21/9 lg:max-h-[30rem]">
          <Image
            src={hero.src}
            alt={altText(hero, locale)}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* The page's argument, straddling the band: which city you leave
            from is on the price list here, and nowhere else on the site.

            `relative z-10` is load-bearing. The band's `<Image fill>` is
            absolutely positioned, and a positioned element paints above
            following content that is not positioned, whatever the DOM
            order — without this the plates slide under the photograph and
            their prices are hidden. */}
        <div className="site-container relative z-10">
          <div className="-mt-10 grid gap-4 sm:-mt-14 sm:grid-cols-2 sm:gap-6 lg:-mt-20">
            {content.hero.origins.map((origin, index) => (
              <div
                key={origin.city.en}
                className={`rounded-2xl border border-border border-s-4 bg-card p-6 shadow-lg lg:p-7 ${
                  index === 0 ? "border-s-palm" : "border-s-brass"
                }`}
              >
                <p className="text-xs uppercase tracking-wide text-ink/55">
                  {origin.city[locale]}
                </p>
                <p className="numeric mt-2 font-heading text-3xl text-palm-deep">
                  {origin.price[locale]}
                </p>
                <p className="numeric mt-1.5 text-sm text-ink/60">
                  {origin.basis[locale]}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink/65">
            {content.hero.originsNote[locale]}
          </p>
        </div>

        <HeroQuote locale={locale} className="mt-14" />
      </section>

      {/* ---- Why there are two figures ------------------------------------ */}
      <section className="section-y bg-background" aria-labelledby="dd-why">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 id="dd-why" className="text-h2 text-balance text-ink">
                {content.difference.heading[locale]}
              </h2>
            </div>
            <div className="space-y-6 lg:col-span-7">
              {content.difference.paragraphs.map((p) => (
                <p key={p.en} className="text-lg leading-relaxed text-ink/80">
                  {p[locale]}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---- Every priced record on this road ----------------------------- */}
      <section className="section-y bg-sand" aria-labelledby="dd-pricing">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 id="dd-pricing" className="text-h2 text-balance text-ink">
              {content.pricing.heading[locale]}
            </h2>
            <p className="text-lead mt-5 text-pretty text-ink/75">
              {content.pricing.lead[locale]}
            </p>
          </div>

          <OriginRatePanels
            locale={locale}
            panels={content.pricing.panels}
            className="mt-10"
          />

          <p className="mt-6 max-w-4xl text-sm leading-relaxed text-muted-foreground">
            {content.pricing.footnote[locale]}
          </p>
        </div>
      </section>

      {/* ---- Where in Qatar ----------------------------------------------- */}
      <section
        className="relative isolate overflow-hidden bg-ink py-18 text-white lg:py-22"
        aria-labelledby="dd-arrival"
      >
        <Image
          src={band.src}
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          className="-z-20 object-cover opacity-20"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/92 to-ink"
        />
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 id="dd-arrival" className="text-h2 text-balance">
              {content.arrival.heading[locale]}
            </h2>
            <p className="text-lead mt-5 text-pretty text-white/75">
              {content.arrival.lead[locale]}
            </p>
          </div>

          <dl className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-10">
            {content.arrival.items.map((item) => (
              <div key={item.name.en} className="border-t-2 border-brass/70 pt-5">
                <dt className="font-heading text-lg text-white">
                  {item.name[locale]}
                </dt>
                <dd className="mt-3 text-sm leading-relaxed text-white/75">
                  {item.detail[locale]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---- Pickup -------------------------------------------------------- */}
      <section className="section-y bg-background" aria-labelledby="dd-pickup">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 id="dd-pickup" className="text-h2 text-balance text-ink">
                {content.pickup.heading[locale]}
              </h2>
            </div>
            <div className="space-y-5 lg:col-span-7">
              {content.pickup.paragraphs.map((p) => (
                <p key={p.en} className="text-lg leading-relaxed text-ink/80">
                  {p[locale]}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---- At the crossing ----------------------------------------------- */}
      <section className="section-y bg-sand" aria-labelledby="dd-border">
        <div className="site-container">
          <div className="mx-auto max-w-2xl">
            <h2
              id="dd-border"
              className="text-h2 border-b border-ink/15 pb-5 text-balance text-ink"
            >
              {content.border.heading[locale]}
            </h2>
            <div className="mt-7 space-y-5">
              {content.border.paragraphs.map((p) => (
                <p key={p.en} className="leading-relaxed text-ink/80">
                  {p[locale]}
                </p>
              ))}
            </div>
            <p className="mt-8 border-s-2 border-brass ps-5 text-sm leading-relaxed text-ink/70">
              {content.border.guideNote[locale]}
            </p>
            <Link
              href={href(locale, content.border.guideRouteKey)}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-palm hover:underline"
            >
              {ar ? "من السعودية إلى قطر" : "Saudi Arabia to Qatar"}
              <ArrowUpRightIcon aria-hidden className="size-4 rtl:-scale-x-100" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---- FAQs ---------------------------------------------------------- */}
      <section className="section-y bg-background">
        <div className="site-container">
          <ClusterFaqList
            locale={locale}
            heading={ar ? "أسئلة متكررة" : "Common questions"}
            headingId="dd-faqs"
            faqs={content.faqs}
            layout="split"
          />
        </div>
      </section>

      {/* ---- CTA ------------------------------------------------------------ */}
      <section className="section-y border-t border-border bg-sand">
        <div className="site-container">
          <div className="max-w-3xl">
            <p className="text-eyebrow text-brass-deep">
              {content.cta.eyebrow[locale]}
            </p>
            <h2 className="text-h2 mt-4 text-balance text-ink">
              {content.cta.heading[locale]}
            </h2>
            <p className="text-lead mt-5 text-pretty text-ink/75">
              {content.cta.body[locale]}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={quoteHref}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-palm px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                {content.cta.button[locale]}
                <ArrowRightIcon aria-hidden className="size-4 rtl:-scale-x-100" />
              </Link>
              {waGeneral ? (
                <a
                  href={waGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#25D366] px-6 text-sm font-semibold text-[#07351b] transition-opacity hover:opacity-90"
                >
                  <MessageCircleIcon aria-hidden className="size-4" />
                  {ar ? "واتساب" : "WhatsApp"}
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* ---- Related -------------------------------------------------------- */}
      <section className="section-y bg-background">
        <div className="site-container">
          <RelatedLinks
            locale={locale}
            heading={relatedHeading[locale]}
            links={content.related}
          />
        </div>
      </section>
    </>
  );
}
