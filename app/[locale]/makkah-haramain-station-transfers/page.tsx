import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRightIcon,
  CheckIcon,
  InfoIcon,
  MessageCircleIcon,
  TrainFrontIcon,
} from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { HeroSentinel } from "@/components/layout/site-header";
import { makkahStation as content } from "@/lib/content/makkah-region/station";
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
}: PageProps<"/[locale]/makkah-haramain-station-transfers">): Promise<Metadata> {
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
  { name: { en: "Makkah", ar: "مكة المكرمة" }[locale], routeKey: "makkah" },
  { name: content.crumbLabel[locale], routeKey: content.routeKey },
];

/**
 * Makkah Haramain station transfers.
 *
 * Leads on **arrivals**, because the Makkah station is unusually close — about
 * 3 km from the Grand Mosque — and the difficulty is not the drive but what
 * waits at the end of it. A train arrival hands straight over to the city's
 * controlled vehicle access, so the page's middle section is that handover,
 * and its job is to make sure nobody meets it for the first time on a
 * platform with four suitcases.
 *
 * Its sibling in Madinah is built the other way up: station further out, run
 * simpler, risk concentrated in departures. The two share no paragraphs.
 */
export default async function MakkahStationPage({
  params,
}: PageProps<"/[locale]/makkah-haramain-station-transfers">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const photo = image(content.imageKey);
  const quotePath = href(locale, "getQuote");
  const quoteHref = `${quotePath}?pickup=${encodeURIComponent(
    locale === "ar"
      ? "محطة قطار الحرمين، مكة المكرمة"
      : "Haramain station, Makkah"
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
              href="#send"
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

      {/* ---- The handover --------------------------------------------------- */}
      <section className="section-y bg-palm text-white">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 className="text-h2 text-balance text-white">
              {content.handover.heading[locale]}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              {content.handover.lead[locale]}
            </p>
          </div>

          <ul className="mt-10 max-w-4xl">
            {content.handover.points.map((point, i) => (
              <li
                key={i}
                className="flex items-start gap-4 border-t border-white/15 py-5"
              >
                <span
                  aria-hidden
                  className="numeric mt-0.5 shrink-0 text-xs font-semibold text-brass"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="leading-relaxed text-white/85">
                  {point[locale]}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-8 max-w-3xl border-t border-white/15 pt-6 text-sm leading-relaxed text-white/70">
            {content.handover.note[locale]}
          </p>
        </div>
      </section>

      {/* ---- Both directions -------------------------------------------------- */}
      <section className="section-y bg-sand/40">
        <div className="site-container">
          <h2 className="text-h2 text-balance text-ink">
            {content.directions.heading[locale]}
          </h2>

          <div className="mt-9 grid max-w-5xl gap-6 md:grid-cols-2">
            {content.directions.items.map((item) => (
              <div
                key={item.label.en}
                className="rounded-2xl bg-card p-7 ring-1 ring-ink/8"
              >
                <p className="flex items-center gap-2.5 text-eyebrow text-brass-deep">
                  <TrainFrontIcon aria-hidden className="size-3.5 shrink-0" />
                  {item.label[locale]}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">
                  {item.body[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Checklist --------------------------------------------------------- */}
      <section id="send" className="section-y scroll-mt-24 bg-background">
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

      {/* ---- FAQs --------------------------------------------------------------- */}
      <section className="section-y bg-sand/40">
        <div className="site-container">
          <ClusterFaqList
            locale={locale}
            heading={content.faqHeading[locale]}
            headingId="makkah-station-faqs"
            faqs={content.faqs}
            layout="split"
          />
        </div>
      </section>

      {/* ---- CTA ---------------------------------------------------------------- */}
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

      {/* ---- Related -------------------------------------------------------------- */}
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
