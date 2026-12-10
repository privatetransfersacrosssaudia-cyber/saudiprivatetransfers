import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRightIcon,
  CheckIcon,
  MessageCircleIcon,
  TrainFrontIcon,
} from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { HeroSentinel } from "@/components/layout/site-header";
import { madinahStation as content } from "@/lib/content/madinah-region/station";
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
}: PageProps<"/[locale]/madinah-haramain-station-transfers">): Promise<Metadata> {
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

const crumbs = (locale: Locale): Crumb[] => [
  { name: ui.home[locale], routeKey: "home" },
  { name: { en: "Madinah", ar: "المدينة المنورة" }[locale], routeKey: "madinah" },
  { name: content.crumbLabel[locale], routeKey: content.routeKey },
];

/**
 * Madinah Haramain station transfers.
 *
 * Built upside-down relative to its Makkah sibling. There the station is 3 km
 * out and the risk is the controlled access at the end of the drive, so that
 * page leads on arrivals. Here the station is about 7 km out in Knowledge
 * Economic City, the run is straightforward, and the thing that actually goes
 * wrong is leaving too late — so this page leads on **departures** and is
 * organised as a countdown worked backwards from the train.
 *
 * It prints no timetable, no prayer times and no fixed number of minutes to
 * leave by. It names the four things that set the margin and then asks for
 * the train, which is a rule the page can keep rather than one it would have
 * to maintain.
 */
export default async function MadinahStationPage({
  params,
}: PageProps<"/[locale]/madinah-haramain-station-transfers">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const photo = image(content.imageKey);
  const quotePath = href(locale, "getQuote");
  const quoteHref = `${quotePath}?dropoff=${encodeURIComponent(
    locale === "ar"
      ? "محطة قطار الحرمين، المدينة المنورة"
      : "Haramain station, Madinah"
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
              href="#departure"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {content.secondaryCta[locale]}
            </a>
          </div>

          <p className="mt-5 text-xs text-white/50">{altText(photo, locale)}</p>
        </div>
        <HeroQuote locale={locale} />
      </section>

      {/* ---- Where the station is ------------------------------------------ */}
      <section className="section-y bg-background">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="text-h2 text-balance text-ink">
                {content.station.heading[locale]}
              </h2>
            </div>
            <div className="lg:col-span-7">
              {content.station.paragraphs.map((para, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "text-lg leading-relaxed text-ink/80"
                      : "mt-5 leading-relaxed text-ink/80"
                  }
                >
                  {para[locale]}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---- Work backwards --------------------------------------------------- */}
      <section id="departure" className="section-y scroll-mt-24 bg-palm text-white">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 className="text-h2 text-balance text-white">
              {content.backwards.heading[locale]}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              {content.backwards.lead[locale]}
            </p>
          </div>

          {/* A countdown: the train at the end, the factors stacked before it. */}
          <ol className="mt-11 grid gap-px overflow-hidden rounded-2xl bg-white/15 md:grid-cols-2">
            {content.backwards.factors.map((factor) => (
              <li key={factor.label.en} className="bg-palm p-7">
                <h3 className="text-lg font-semibold text-balance text-white">
                  {factor.label[locale]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                  {factor.body[locale]}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-6 flex max-w-3xl items-start gap-3 rounded-xl bg-brass/15 p-5 text-sm leading-relaxed text-white">
            <TrainFrontIcon
              aria-hidden
              className="mt-0.5 size-4 shrink-0 text-brass"
            />
            {content.backwards.note[locale]}
          </p>
        </div>
      </section>

      {/* ---- Arriving ----------------------------------------------------------- */}
      <section className="section-y bg-sand/40">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 className="text-h2 text-balance text-ink">
              {content.arriving.heading[locale]}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/80">
              {content.arriving.body[locale]}
            </p>
          </div>
        </div>
      </section>

      {/* ---- Checklist ----------------------------------------------------------- */}
      <section className="section-y bg-background">
        <div className="site-container">
          <h2 className="text-h2 text-balance text-ink">
            {content.checklist.heading[locale]}
          </h2>

          <ul className="mt-8 grid max-w-4xl gap-x-10 gap-y-4 md:grid-cols-2">
            {content.checklist.items.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckIcon
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-palm"
                />
                <span className="text-sm leading-relaxed text-ink/80">
                  {item[locale]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- FAQs ------------------------------------------------------------------ */}
      <section className="section-y bg-sand/40">
        <div className="site-container">
          <ClusterFaqList
            locale={locale}
            heading={content.faqHeading[locale]}
            headingId="madinah-station-faqs"
            faqs={content.faqs}
            layout="split"
          />
        </div>
      </section>

      {/* ---- CTA -------------------------------------------------------------------- */}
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

      {/* ---- Related ------------------------------------------------------------------ */}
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
