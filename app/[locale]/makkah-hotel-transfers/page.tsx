import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRightIcon,
  CarFrontIcon,
  FootprintsIcon,
  InfoIcon,
  MessageCircleIcon,
} from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { HeroSentinel } from "@/components/layout/site-header";
import { makkahHotel as content } from "@/lib/content/makkah-region/hotel";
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
}: PageProps<"/[locale]/makkah-hotel-transfers">): Promise<Metadata> {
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

/** Three levels: this sits under the Makkah city hub. */
const crumbs = (locale: Locale): Crumb[] => [
  { name: ui.home[locale], routeKey: "home" },
  { name: { en: "Makkah", ar: "مكة المكرمة" }[locale], routeKey: "makkah" },
  { name: content.crumbLabel[locale], routeKey: content.routeKey },
];

/**
 * Makkah hotel transfers.
 *
 * ## Design concept — **the last two hundred metres**
 *
 * The Riyadh and Jeddah hotel pages are about a car arriving at a door. This
 * one is about what happens when it cannot. Vehicle movement around the Grand
 * Mosque is controlled and differs by hotel: some are reached at the entrance,
 * others on foot from the nearest permitted point. That is already the
 * published position on the Makkah hub, and it is the fact a visitor most
 * needs before arriving at 2am with a month's luggage.
 *
 * So the page leads with the two access arrangements as a pair of large
 * panels — the only section on the site built that way — and everything after
 * it is about the walk rather than the drive: who is carrying what, who cannot
 * manage stairs, and when the crowds around the Haram rise.
 *
 * Makkah has no airport, so the arrivals section points outward to Jeddah,
 * Taif, the Haramain station and the Madinah road rather than inward. That is
 * also what keeps this page from competing with the national hotel hub: this
 * is the tail of someone else's journey, and it says so.
 *
 * ## What it refuses to say
 *
 * No hotel names, no per-hotel distances or walking times, no claim that any
 * particular hotel can or cannot be reached by car, and nothing about what the
 * restrictions will be on a given date. The page states which arrangements
 * exist and that the applicable one is confirmed when the journey is booked.
 *
 * Entry to Makkah is restricted to Muslims; the page states it once, in the
 * same words the rest of the site uses, rather than burying it in an FAQ.
 */
export default async function MakkahHotelTransfersPage({
  params,
}: PageProps<"/[locale]/makkah-hotel-transfers">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const photo = image(content.imageKey);
  const quotePath = href(locale, "getQuote");
  const quoteHref = `${quotePath}?dropoff=${encodeURIComponent(
    locale === "ar" ? "فندق في مكة المكرمة" : "Hotel in Makkah"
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
              href="#drop-off"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {content.secondaryCta[locale]}
            </a>
          </div>

          <p className="mt-7 flex max-w-2xl items-start gap-3 rounded-xl bg-white/10 p-4 text-sm leading-relaxed text-white/80">
            <InfoIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-brass" />
            {content.access[locale]}
          </p>
        </div>
        <HeroQuote locale={locale} />
      </section>

      {/* ---- The last two hundred metres ---------------------------------- */}
      <section id="drop-off" className="section-y scroll-mt-24 bg-palm text-white">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 className="text-h2 text-balance text-white">
              {content.lastStretch.heading[locale]}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              {content.lastStretch.lead[locale]}
            </p>
          </div>

          <div className="mt-11 grid gap-px overflow-hidden rounded-2xl bg-white/15 md:grid-cols-2">
            {content.lastStretch.tiers.map((tier) => (
              <div key={tier.id} className="bg-palm p-8">
                <span
                  aria-hidden
                  className="inline-flex size-11 items-center justify-center rounded-full bg-brass/20 text-brass"
                >
                  {tier.id === "door" ? (
                    <CarFrontIcon className="size-5" />
                  ) : (
                    <FootprintsIcon className="size-5" />
                  )}
                </span>
                <h3 className="mt-5 text-xl font-semibold text-white">
                  {tier.label[locale]}
                </h3>
                <p className="mt-3 leading-relaxed text-white/80">
                  {tier.body[locale]}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid max-w-5xl gap-6 border-t border-white/15 pt-8 md:grid-cols-2">
            <p className="text-sm leading-relaxed text-white/75">
              {content.lastStretch.note[locale]}
            </p>
            <p className="text-sm leading-relaxed text-white/75">
              {content.lastStretch.why[locale]}
            </p>
          </div>
        </div>
      </section>

      {/* ---- Where the hotel leg begins ------------------------------------ */}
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

          <ol className="mt-10">
            {content.arrivals.sources.map((source, index) => (
              <li
                key={source.label.en}
                className="grid gap-x-10 gap-y-3 border-t border-ink/12 py-6 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <span className="numeric text-xs font-semibold text-brass-deep">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-h3 mt-1 text-balance text-ink">
                    {source.label[locale]}
                  </h3>
                </div>
                <div className="lg:col-span-8">
                  <p className="leading-relaxed text-ink/75">
                    {source.body[locale]}
                  </p>
                  <Link
                    href={href(locale, source.routeKey)}
                    className="group mt-3 inline-flex items-center gap-2 text-sm font-semibold text-palm transition-colors hover:text-brass-deep"
                  >
                    {locale === "ar" ? "تفاصيل هذه الرحلة" : "That journey in detail"}
                    <ArrowRightIcon
                      aria-hidden
                      className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                    />
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---- Moving hotels mid-stay ---------------------------------------- */}
      <section className="section-y bg-sand/40">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="text-h2 text-balance text-ink">
                {content.within.heading[locale]}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink/80">
                {content.within.lead[locale]}
              </p>
            </div>
            <ul className="lg:col-span-7">
              {content.within.points.map((point, i) => (
                <li
                  key={i}
                  className="border-b border-ink/10 py-5 text-sm leading-relaxed text-ink/80 first:pt-0"
                >
                  {point[locale]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---- What to tell us ------------------------------------------------ */}
      <section className="section-y bg-background">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 className="text-h2 text-balance text-ink">
              {content.planning.heading[locale]}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/80">
              {content.planning.lead[locale]}
            </p>
          </div>

          <ol className="mt-10 grid gap-x-12 gap-y-7 md:grid-cols-2">
            {content.planning.items.map((item, index) => (
              <li key={item.label.en} className="flex gap-5 border-t border-ink/12 pt-5">
                <span className="numeric shrink-0 text-xs font-semibold text-brass-deep">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block text-base font-semibold text-ink">
                    {item.label[locale]}
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-ink/75">
                    {item.body[locale]}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---- Vehicles -------------------------------------------------------- */}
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

      {/* ---- FAQs ------------------------------------------------------------ */}
      <section className="section-y bg-background">
        <div className="site-container">
          <ClusterFaqList
            locale={locale}
            heading={content.faqHeading[locale]}
            headingId="makkah-hotel-faqs"
            faqs={content.faqs}
            layout="split"
          />
        </div>
      </section>

      {/* ---- CTA -------------------------------------------------------------- */}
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

      {/* ---- Related ---------------------------------------------------------- */}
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
