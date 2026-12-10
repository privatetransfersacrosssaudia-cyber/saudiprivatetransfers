import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRightIcon, ClockIcon, MessageCircleIcon } from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { HeroSentinel } from "@/components/layout/site-header";
import { madinahHotel as content } from "@/lib/content/madinah-region/hotel";
import { vehicleClasses } from "@/lib/content/vehicles";
import { href } from "@/lib/i18n/routes";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { ui } from "@/lib/i18n/dictionary";
import { altText } from "@/lib/images";
import { image } from "@/lib/site-images";
import { pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/site";
import { clusterPageJsonLd, jsonLdScript, type Crumb } from "@/lib/structured-data";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/madinah-hotel-transfers">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({
    locale,
    routeKey: content.routeKey,
    title: content.seo.title[locale],
    description: content.seo.description[locale],
    imageKey: content.imageKey,
  });
}

/** Three levels: this sits under the Madinah city hub. */
const crumbs = (locale: Locale): Crumb[] => [
  { name: ui.home[locale], routeKey: "home" },
  { name: { en: "Madinah", ar: "المدينة المنورة" }[locale], routeKey: "madinah" },
  { name: content.crumbLabel[locale], routeKey: content.routeKey },
];

/**
 * Madinah hotel transfers.
 *
 * ## Design concept — **the city's timetable**
 *
 * Its sibling page in Makkah is organised around *where* a car may stop,
 * because there the access arrangement differs hotel by hotel. Madinah's
 * central area is compact and largely walkable, so the variable is *when*:
 * the hub's published position is that vehicle movement is managed there,
 * particularly around prayer times and in busy seasons.
 *
 * So this page's signature section is a **three-phase strip** — the half hour
 * before a prayer, the prayer itself, the half hour after — rather than
 * Makkah's two access panels. Same honesty, different axis, and the two pages
 * share no paragraphs.
 *
 * Note the one thing the strip deliberately does not contain: times. A prayer
 * timetable moves through the year and is published far more reliably
 * elsewhere, so the page describes the shape of the day and asks the reader
 * for the hour they have in mind instead of printing a schedule it would then
 * have to maintain.
 *
 * ## What it refuses to say
 *
 * No hotel names, no walking times, no prayer times, and no promise of
 * vehicle access to the mosque grounds, pedestrian areas or any hotel
 * forecourt — the hub's exact wording, repeated rather than softened.
 */
export default async function MadinahHotelTransfersPage({
  params,
}: PageProps<"/[locale]/madinah-hotel-transfers">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const photo = image(content.imageKey);
  const quotePath = href(locale, "getQuote");
  const quoteHref = `${quotePath}?dropoff=${encodeURIComponent(
    locale === "ar" ? "فندق في المدينة المنورة" : "Hotel in Madinah"
  )}`;
  const whatsapp = whatsappUrl(content.whatsappMessage[locale]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            clusterPageJsonLd({
              locale,
              routeKey: content.routeKey,
              title: content.seo.title[locale],
              description: content.seo.description[locale],
              imageUrl: photo.src,
              crumbs: crumbs(locale),
              serviceName: content.crumbLabel[locale],
              serviceDescription: content.seo.description[locale],
              faqEntries: content.faqs.map((faq) => ({
                question: faq.question[locale],
                answer: faq.answer[locale],
              })),
            })
          ),
        }}
      />

      {/* ---- Hero --------------------------------------------------------- */}
      <section className="relative isolate -mt-16 overflow-hidden bg-ink md:-mt-18">
        <HeroSentinel />
        <Image
          src={photo.src}
          alt={altText(photo, locale)}
          width={photo.width}
          height={photo.height}
          placeholder="blur"
          blurDataURL={photo.blurDataURL}
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 size-full object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/92 via-ink/88 to-ink/97"
        />

        <div className="site-container pt-28 pb-14 md:pt-30 lg:pt-36 lg:pb-18">
          <Breadcrumbs locale={locale} crumbs={crumbs(locale)} tone="invert" />

          <div className="mt-8 max-w-3xl">
            <p className="text-eyebrow text-brass">{content.eyebrow[locale]}</p>
            <h1 className="text-display mt-4 text-balance text-white">
              {content.title[locale]}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/85">
              {content.standfirst[locale]}
            </p>
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={quoteHref}
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-brass px-6 text-sm font-semibold text-ink transition-colors hover:bg-brass-deep"
            >
              {content.primaryCta[locale]}
              <ArrowRightIcon
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
              />
            </Link>
            <a
              href="#rhythm"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {content.secondaryCta[locale]}
            </a>
          </div>

          <p className="mt-5 text-xs text-white/50">{altText(photo, locale)}</p>
        </div>
        <HeroQuote locale={locale} />
      </section>

      {/* ---- The city's timetable ------------------------------------------ */}
      <section id="rhythm" className="section-y scroll-mt-24 bg-palm text-white">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 className="text-h2 text-balance text-white">
              {content.rhythm.heading[locale]}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              {content.rhythm.lead[locale]}
            </p>
          </div>

          {/* A three-phase strip: a rising/falling bar, then the phases. */}
          <div className="mt-12">
            <div
              aria-hidden
              className="flex items-end gap-1.5"
              role="presentation"
            >
              {[30, 52, 74, 96, 74, 34, 20, 46, 78, 100, 70, 38].map((h, i) => (
                <span
                  key={i}
                  className={
                    i === 3 || i === 9
                      ? "flex-1 rounded-t-sm bg-brass"
                      : "flex-1 rounded-t-sm bg-white/22"
                  }
                  style={{ height: `${h * 0.55}px` }}
                />
              ))}
            </div>
            <div
              aria-hidden
              className="mt-2 h-px w-full bg-white/25"
            />

            <ol className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-white/15 md:grid-cols-3">
              {content.rhythm.phases.map((phase) => (
                <li key={phase.id} className="bg-palm p-7">
                  <p className="flex items-center gap-2.5 text-eyebrow text-brass">
                    <ClockIcon aria-hidden className="size-3.5 shrink-0" />
                    {phase.label[locale]}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    {phase.body[locale]}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-10 grid max-w-5xl gap-6 border-t border-white/15 pt-8 md:grid-cols-2">
            <p className="text-sm leading-relaxed text-white/75">
              {content.rhythm.note[locale]}
            </p>
            <p className="text-sm leading-relaxed text-white/75">
              {content.rhythm.honest[locale]}
            </p>
          </div>
        </div>
      </section>

      {/* ---- Arriving ------------------------------------------------------- */}
      <section className="section-y bg-background">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 className="text-h2 text-balance text-ink">
              {content.arrivals.heading[locale]}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/80">
              {content.arrivals.lead[locale]}
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {content.arrivals.sources.map((source) => (
              <div
                key={source.label.en}
                className="flex flex-col rounded-2xl bg-card p-7 ring-1 ring-ink/8"
              >
                <h3 className="text-lg font-semibold text-balance text-ink">
                  {source.label[locale]}
                </h3>
                <p className="mt-3 grow text-sm leading-relaxed text-ink/75">
                  {source.detail[locale]}
                </p>
                <Link
                  href={href(locale, source.routeKey)}
                  className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-palm transition-colors hover:text-brass-deep"
                >
                  {locale === "ar" ? "تفاصيل هذه الرحلة" : "That journey in detail"}
                  <ArrowRightIcon
                    aria-hidden
                    className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- What makes it go smoothly --------------------------------------- */}
      <section className="section-y bg-sand/40">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="text-h2 text-balance text-ink">
                {content.planning.heading[locale]}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink/80">
                {content.planning.lead[locale]}
              </p>
            </div>
            <dl className="lg:col-span-7">
              {content.planning.items.map((item) => (
                <div
                  key={item.label.en}
                  className="border-b border-ink/10 py-5 first:pt-0"
                >
                  <dt className="text-base font-semibold text-ink">
                    {item.label[locale]}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-ink/75">
                    {item.body[locale]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ---- Changing hotels / going on ---------------------------------------- */}
      <section className="section-y bg-background">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 className="text-h2 text-balance text-ink">
              {content.moving.heading[locale]}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/80">
              {content.moving.body[locale]}
            </p>
          </div>
        </div>
      </section>

      {/* ---- Vehicles ----------------------------------------------------------- */}
      <section className="section-y bg-sand/40">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 className="text-h2 text-balance text-ink">
              {content.vehicles.heading[locale]}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/80">
              {content.vehicles.lead[locale]}
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {vehicleClasses.map((vehicle) => (
              <div
                key={vehicle.slug}
                className="rounded-2xl bg-card p-6 ring-1 ring-ink/8"
              >
                <h3 className="text-base font-semibold text-ink">
                  {vehicle.name[locale]}
                </h3>
                <p className="numeric mt-2 text-xs text-muted-foreground">
                  {vehicle.seats[locale]} · {vehicle.luggage[locale]}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">
                  {vehicle.summary[locale]}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink/70">
            {content.vehicles.note[locale]}
          </p>
        </div>
      </section>

      {/* ---- FAQs ----------------------------------------------------------------- */}
      <section className="section-y bg-background">
        <div className="site-container">
          <ClusterFaqList
            locale={locale}
            heading={content.faqHeading[locale]}
            headingId="madinah-hotel-faqs"
            faqs={content.faqs}
            layout="split"
          />
        </div>
      </section>

      {/* ---- CTA ------------------------------------------------------------------- */}
      <section className="section-y bg-ink text-white">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="text-eyebrow text-brass">{content.cta.eyebrow[locale]}</p>
            <h2 className="text-h2 mt-4 text-balance text-white">
              {content.cta.heading[locale]}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              {content.cta.body[locale]}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={quoteHref}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-brass px-6 text-sm font-semibold text-ink transition-colors hover:bg-brass-deep"
              >
                {content.cta.button[locale]}
                <ArrowRightIcon
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                />
              </Link>
              {whatsapp ? (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <MessageCircleIcon aria-hidden className="size-4" />
                  {content.whatsappCta[locale]}
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* ---- Related ----------------------------------------------------------------- */}
      <section className="section-y bg-background">
        <div className="site-container">
          <RelatedLinks
            locale={locale}
            heading={content.relatedHeading[locale]}
            links={content.related}
          />
        </div>
      </section>
    </>
  );
}
