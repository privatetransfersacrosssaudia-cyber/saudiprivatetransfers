import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  MapPinIcon,
  MessageCircleIcon,
  ShieldAlertIcon,
} from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { TwoLegRateMatrix } from "@/components/fares/two-leg-rate-matrix";
import { dammamToKuwait as content } from "@/lib/content/cross-border/dammam-kuwait";
import {
  lowestFare,
  rates,
  type RateKey,
  type RouteRate,
} from "@/lib/content/long-haul/fares";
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
}: PageProps<"/[locale]/dammam-to-kuwait">): Promise<Metadata> {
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

/** See the note in `two-leg-rate-matrix.tsx`: the literal widens to a union. */
const rateOf = (key: RateKey): RouteRate => rates[key];

/**
 * Dammam to Kuwait.
 *
 * ## The design idea — the road drawn to scale
 *
 * The rate card prices this corridor twice, to the Khafji crossing and
 * through to Kuwait City, so the page's one job is to make the difference
 * between those two journeys obvious. Two devices do that and nothing else
 * on the site uses either:
 *
 * 1. **A scaled route line in the hero.** The two segments are laid out
 *    with `flex-grow` set to their actual kilometres, so the bar for the
 *    leg to the border really is 185/470 of the line. The proportion is
 *    the argument; the numbers underneath are the citation.
 * 2. **One price matrix instead of two price lists** — see
 *    `TwoLegRateMatrix`. Vehicle down the side, leg across the top, so the
 *    two figures for a given car sit next to each other.
 *
 * Deliberately *not* reused: the clock on `dammam-to-bahrain` and the
 * arrivals board on `bahrain-to-dammam`. Both would have argued about this
 * road the way an earlier page argued about a different one.
 *
 * ## On the two sedan figures
 *
 * The card gives 500 SAR for the sedan on both legs. The page publishes
 * that and declines to explain it, because no explanation is known; the FAQ
 * says so in those terms and points at the written quotation. See the note
 * in `lib/content/cross-border/dammam-kuwait.ts` for the full reasoning.
 *
 * ## Entity markup
 *
 * `areaServed` names both countries. The published floor is emitted as an
 * `Offer` carrying `minPrice`, never a fixed `price`, because every figure
 * on the card is a starting price. `extraGraph` carries the places the page
 * names so prose, markup and links agree.
 */
export default async function DammamToKuwaitPage({
  params,
}: PageProps<"/[locale]/dammam-to-kuwait">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const ar = locale === "ar";
  const hero = image(content.heroImageKey);
  const band = image(content.bandImageKey);
  const through = rates[content.throughRateKey];
  const cheapest = lowestFare(through);

  const waGeneral = whatsappUrl(
    ar
      ? "السلام عليكم، أرغب في عرض سعر لرحلة خاصة من الدمام إلى الكويت."
      : "Hello, I would like a quote for a private transfer from Dammam to Kuwait.",
  );

  const quoteHref = `${href(locale, "getQuote")}?pickup=${encodeURIComponent(
    ar ? "الدمام" : "Dammam",
  )}&dropoff=${encodeURIComponent(ar ? "مدينة الكويت، الكويت" : "Kuwait City, Kuwait")}`;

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
    areaServed: ["Saudi Arabia", "Kuwait"],
    ...(cheapest !== null ? { offers: { minPrice: cheapest, currency: "SAR" } } : {}),
    extraGraph: [
      place("Dammam", "SA"),
      place("Al Khobar", "SA"),
      place("Jubail", "SA"),
      place(
        "Khafji",
        "SA",
        "The coastal road crossing between Saudi Arabia and Kuwait, facing Nuwaiseeb on the Kuwaiti side.",
      ),
      place("Kuwait City", "KW"),
      place("King Fahd International Airport", "SA"),
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />

      {/* ---- Hero: copy, price, and the road drawn to scale -------------- */}
      <section className="bg-sand" aria-labelledby="dk-title">
        <div className="site-container pt-10 lg:pt-14">
          <Breadcrumbs locale={locale} crumbs={crumbs(locale)} />

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className="text-eyebrow text-brass-deep">
                {content.hero.eyebrow[locale]}
              </p>
              <h1 id="dk-title" className="text-display mt-4 text-balance text-ink">
                {content.hero.h1[locale]}
              </h1>
              <p className="text-lead mt-6 text-pretty text-ink/75">
                {content.hero.lead[locale]}
              </p>
            </div>

            <div className="lg:col-span-5 lg:pt-4">
              <div className="rounded-2xl border border-ink/10 bg-card p-6 shadow-sm">
                <p className="numeric font-heading text-3xl text-palm-deep">
                  {content.hero.price.value[locale]}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  {content.hero.price.note[locale]}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href={quoteHref}
                    className="inline-flex h-11 items-center gap-2 rounded-xl bg-palm px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    {content.cta.button[locale]}
                    <ArrowRightIcon aria-hidden className="size-4 rtl:-scale-x-100" />
                  </Link>
                  {waGeneral ? (
                    <a
                      href={waGeneral}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#25D366] px-5 text-sm font-semibold text-[#07351b] transition-opacity hover:opacity-90"
                    >
                      <MessageCircleIcon aria-hidden className="size-4" />
                      {ar ? "واتساب" : "WhatsApp"}
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>

          {/* The route, to scale. Each segment's flex-grow is its real
              kilometres, so the border genuinely sits where it sits. A
              flex row follows the document direction, so this mirrors in
              Arabic without a second rule. */}
          <div className="mt-14">
            <ol className="flex flex-col gap-5 sm:flex-row sm:gap-2">
              {content.hero.segments.map((segment, index) => (
                <li
                  key={segment.label.en}
                  className="sm:basis-0"
                  style={{ flexGrow: segment.km }}
                >
                  <div
                    aria-hidden
                    className={`h-1.5 rounded-full ${
                      index === 0 ? "bg-brass" : "bg-palm"
                    }`}
                  />
                  <p className="mt-3 text-xs uppercase tracking-wide text-ink/55">
                    {segment.label[locale]}
                  </p>
                  <p className="numeric mt-1 font-heading text-xl text-ink">
                    {segment.value[locale]}
                  </p>
                </li>
              ))}
            </ol>
            <p className="numeric mt-5 border-t border-ink/10 pt-4 text-sm text-ink/65">
              {content.hero.total[locale]}
            </p>
          </div>
        </div>

        <HeroQuote locale={locale} className="mt-14" />
      </section>

      {/* ---- The two legs, and one matrix pricing both ------------------- */}
      <section className="section-y bg-background" aria-labelledby="dk-legs">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 id="dk-legs" className="text-h2 text-balance text-ink">
              {content.legs.heading[locale]}
            </h2>
            <p className="text-lead mt-5 text-pretty text-ink/75">
              {content.legs.lead[locale]}
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
            {content.legs.items.map((leg, index) => (
              <div
                key={leg.id}
                className={`rounded-2xl border-s-4 bg-sand p-6 lg:p-8 ${
                  index === 0 ? "border-s-palm" : "border-s-brass"
                }`}
              >
                <h3 className="font-heading text-xl text-ink">
                  {leg.name[locale]}
                </h3>
                <p className="numeric mt-2 text-xs uppercase tracking-wide text-brass-deep">
                  {rateOf(leg.rateKey).distance?.[locale]}
                  {rateOf(leg.rateKey).duration ? " · " : ""}
                  {rateOf(leg.rateKey).duration?.[locale]}
                </p>
                <p className="mt-4 leading-relaxed text-ink/80">
                  {leg.body[locale]}
                </p>
                <p className="mt-4 border-t border-ink/10 pt-4 text-sm leading-relaxed text-ink/65">
                  {leg.forWhom[locale]}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <TwoLegRateMatrix
              locale={locale}
              legs={[content.legs.items[0], content.legs.items[1]]}
              from={ar ? "الدمام" : "Dammam"}
            />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {content.legs.footnote[locale]}
            </p>
          </div>
        </div>
      </section>

      {/* ---- The road north --------------------------------------------- */}
      <section
        className="relative isolate overflow-hidden bg-ink py-18 text-white lg:py-22"
        aria-labelledby="dk-road"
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
            <h2 id="dk-road" className="text-h2 text-balance">
              {content.road.heading[locale]}
            </h2>
            <p className="text-lead mt-5 text-pretty text-white/75">
              {content.road.lead[locale]}
            </p>
          </div>

          <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/15 sm:grid-cols-2">
            {content.road.stages.map((stage, index) => {
              const inner = (
                <>
                  <div className="flex items-baseline gap-3">
                    <span className="numeric font-heading text-sm text-brass/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-heading text-lg text-white">
                      {stage.name[locale]}
                    </h3>
                    {stage.routeKey ? (
                      <ArrowUpRightIcon
                        aria-hidden
                        className="size-4 shrink-0 text-brass transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                      />
                    ) : null}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    {stage.detail[locale]}
                  </p>
                </>
              );

              return (
                <li key={stage.name.en} className="bg-ink">
                  {stage.routeKey ? (
                    <Link
                      href={href(locale, stage.routeKey)}
                      className="group block h-full p-6 transition-colors hover:bg-white/5 lg:p-7"
                    >
                      {inner}
                    </Link>
                  ) : (
                    <div className="h-full p-6 lg:p-7">{inner}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ---- Pickup ------------------------------------------------------ */}
      <section className="section-y bg-background" aria-labelledby="dk-pickup">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 id="dk-pickup" className="text-h2 text-balance text-ink">
                {content.pickup.heading[locale]}
              </h2>
              <MapPinIcon aria-hidden className="mt-6 size-8 text-brass" />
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

      {/* ---- At the crossing --------------------------------------------- */}
      <section className="section-y bg-sand" aria-labelledby="dk-border">
        <div className="site-container">
          <div className="mx-auto max-w-3xl rounded-2xl border border-ink/10 bg-card p-7 lg:p-10">
            <div className="flex items-center gap-3">
              <ShieldAlertIcon aria-hidden className="size-6 shrink-0 text-brass-deep" />
              <h2 id="dk-border" className="text-h2 text-balance text-ink">
                {content.border.heading[locale]}
              </h2>
            </div>
            <div className="mt-6 space-y-5">
              {content.border.paragraphs.map((p) => (
                <p key={p.en} className="leading-relaxed text-ink/80">
                  {p[locale]}
                </p>
              ))}
            </div>
            <div className="mt-7 border-t border-ink/10 pt-6">
              <p className="text-sm leading-relaxed text-ink/70">
                {content.border.guideNote[locale]}
              </p>
              <Link
                href={href(locale, content.border.guideRouteKey)}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-palm hover:underline"
              >
                {ar ? "من السعودية إلى الكويت" : "Saudi Arabia to Kuwait"}
                <ArrowUpRightIcon aria-hidden className="size-4 rtl:-scale-x-100" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---- FAQs -------------------------------------------------------- */}
      <section className="section-y bg-background">
        <div className="site-container">
          <ClusterFaqList
            locale={locale}
            heading={ar ? "أسئلة متكررة" : "Common questions"}
            headingId="dk-faqs"
            faqs={content.faqs}
            layout="split"
          />
        </div>
      </section>

      {/* ---- CTA, closing on the destination ------------------------------

          The hero carries no photograph on this page — the scaled route
          line is its figure — so the Kuwait City image lands here, where
          the question is whether to go the whole way. */}
      <section className="section-y border-t border-border bg-sand">
        <div className="site-container">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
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

            <div className="lg:col-span-5">
              <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
                <Image
                  src={hero.src}
                  alt={altText(hero, locale)}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 26rem, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Related ----------------------------------------------------- */}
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
