import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ClockIcon,
  FileTextIcon,
  MessageCircleIcon,
} from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { HeroSentinel } from "@/components/layout/site-header";
import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { FarePanel } from "@/components/fares/fare-panel";
import { dammamToBahrain as content } from "@/lib/content/cross-border/dammam-bahrain";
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
}: PageProps<"/[locale]/dammam-to-bahrain">): Promise<Metadata> {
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
 * Dammam to Bahrain.
 *
 * ## The design idea — a clock, not a road
 *
 * Every other route page in this site is organised around distance, because
 * on an 800 km drive distance is the story. Here it is not: eighty
 * kilometres of dual carriageway has nothing to say for itself. What people
 * are actually weighing on this crossing is **time** — an hour of driving
 * against a border nobody can put a number on — so the page is built around
 * that instead:
 *
 * - The hero is a single wide band with the price set in the copy, not in a
 *   photograph's corner, and it states the hour twice: once as driving and
 *   once as the thing we will not estimate.
 * - The spine is `occasions`, four reasons to make this crossing, laid out
 *   as a stepped two-column list with a clock pill on each. Not milestones:
 *   there is no point on this road worth marking.
 * - The addresses section is a deliberate two-card split, because on this
 *   route the two ends behave completely differently — one is priced flat
 *   across three cities, the other varies by where in Bahrain you are going.
 *
 * ## The split with the country page
 *
 * `/saudi-arabia-to-bahrain/` owns the crossing from anywhere in the
 * Kingdom, and now carries the corridor table for both priced routes. This
 * page owns the one pair that most of the demand is for, and commits to a
 * single figure the country page cannot. They link to each other rather than
 * competing: the country page is the chooser, this is the answer.
 */
export default async function DammamToBahrainPage({
  params,
}: PageProps<"/[locale]/dammam-to-bahrain">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const ar = locale === "ar";
  const hero = image(content.heroImageKey);
  const city = image(content.cityImageKey);

  const waGeneral = whatsappUrl(
    ar
      ? "السلام عليكم، أرغب في عرض سعر لرحلة خاصة من الدمام إلى البحرين."
      : "Hello, I would like a quote for a private transfer from Dammam to Bahrain.",
  );

  const quoteHref = `${href(locale, "getQuote")}?pickup=${encodeURIComponent(
    ar ? "الدمام" : "Dammam",
  )}&dropoff=${encodeURIComponent(ar ? "المنامة، البحرين" : "Manama, Bahrain")}`;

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
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />

      {/* ---- Hero: one wide band, the price in the copy ------------------- */}
      <section className="relative isolate -mt-16 overflow-hidden bg-ink md:-mt-18">
        <HeroSentinel />
        <Image
          src={hero.src}
          alt={altText(hero, locale)}
          width={hero.width}
          height={hero.height}
          placeholder="blur"
          blurDataURL={hero.blurDataURL}
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 size-full object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/92 via-ink/88 to-ink/97"
        />

        <div className="site-container pb-14 pt-28 md:pb-16 md:pt-32">
          <Breadcrumbs locale={locale} crumbs={crumbs(locale)} tone="invert" />

          <div className="mt-8 max-w-3xl">
            <p className="text-eyebrow text-brass">
              {content.hero.eyebrow[locale]}
            </p>
            <h1 className="text-display mt-4 text-balance text-white">
              {content.hero.h1[locale]}
            </h1>
            <p className="text-lead mt-6 text-pretty text-white/80">
              {content.hero.lead[locale]}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href={quoteHref}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-brass px-6 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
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

          {/* The three figures, inline on the dark band rather than on a
              separate rail: at this length the journey has only three facts
              worth stating and they fit beside each other. */}
          <dl className="mt-12 grid max-w-4xl gap-x-10 gap-y-6 sm:grid-cols-3">
            {content.hero.figures.map((figure) => (
              <div
                key={figure.label.en}
                className="border-s-2 border-brass/70 ps-4"
              >
                <dt className="text-xs uppercase tracking-wide text-white/60">
                  {figure.label[locale]}
                </dt>
                <dd className="numeric mt-1.5 font-heading text-3xl text-brass">
                  {figure.value[locale]}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <HeroQuote locale={locale} />
      </section>

      {/* ---- The drive --------------------------------------------------- */}
      <section className="section-y bg-background">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="text-h2 text-balance text-ink">
                {content.drive.heading[locale]}
              </h2>
            </div>
            <div className="space-y-5 lg:col-span-7">
              {content.drive.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.en}
                  className="text-lg leading-relaxed text-ink/80"
                >
                  {paragraph[locale]}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---- Published fare, straight from the owner's rate card --------- */}
      <section
        className="section-y border-t border-border bg-sand"
        aria-labelledby="route-fares"
      >
        <div className="site-container">
          <FarePanel
            locale={locale}
            rateKey={content.rateKey}
            headingId="route-fares"
            from={ar ? "الدمام" : "Dammam"}
            to={ar ? "البحرين" : "Bahrain"}
            className="rounded-3xl border border-border bg-card p-7 lg:p-10"
          />
        </div>
      </section>

      {/* ---- Occasions: the page's spine --------------------------------- */}
      <section className="section-y bg-background">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 className="text-h2 text-balance text-ink">
              {content.occasions.heading[locale]}
            </h2>
            <p className="text-lead mt-5 text-pretty text-muted-foreground">
              {content.occasions.lead[locale]}
            </p>
          </div>

          <ol className="mt-12 space-y-px overflow-hidden rounded-2xl bg-border">
            {content.occasions.items.map((item, index) => (
              <li
                key={item.title.en}
                className="grid gap-4 bg-card px-6 py-7 md:grid-cols-12 md:gap-8 md:px-8"
              >
                <div className="md:col-span-4">
                  <p className="numeric font-heading text-sm text-brass-deep">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-ink">
                    {item.title[locale]}
                  </h3>
                  <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-palm-soft px-3 py-1 text-xs text-palm-deep">
                    <ClockIcon aria-hidden className="size-3.5 shrink-0" />
                    {item.timing[locale]}
                  </p>
                </div>
                <p className="leading-relaxed text-ink/80 md:col-span-8">
                  {item.body[locale]}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---- Addresses: the two ends behave differently ------------------ */}
      <section className="section-y bg-sand/40">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 className="text-h2 text-balance text-ink">
              {content.addresses.heading[locale]}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/80">
              {content.addresses.lead[locale]}
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {[content.addresses.pickup, content.addresses.dropoff].map((side) => (
              <div
                key={side.heading.en}
                className="rounded-2xl border-s-4 border-brass bg-card p-7"
              >
                <h3 className="text-lg font-semibold text-ink">
                  {side.heading[locale]}
                </h3>
                <p className="mt-4 leading-relaxed text-ink/80">
                  {side.body[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- The border -------------------------------------------------- */}
      <section className="section-y bg-palm text-white">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="text-h2 text-balance">
                {content.border.heading[locale]}
              </h2>
              <div className="relative mt-8 hidden aspect-4/3 overflow-hidden rounded-2xl lg:block">
                <Image
                  src={city.src}
                  alt={altText(city, locale)}
                  fill
                  sizes="(min-width: 1024px) 28rem, 100vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="space-y-5">
                {content.border.paragraphs.map((paragraph) => (
                  <p key={paragraph.en} className="leading-relaxed text-white/85">
                    {paragraph[locale]}
                  </p>
                ))}
              </div>

              <div className="mt-8 rounded-2xl bg-white/10 p-6">
                <p className="flex items-start gap-3 text-sm leading-relaxed text-white/85">
                  <FileTextIcon aria-hidden className="mt-0.5 size-5 shrink-0 text-brass" />
                  {content.border.guideNote[locale]}
                </p>
                <Link
                  href={href(locale, content.border.guideRouteKey)}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brass hover:underline"
                >
                  {ar ? "دليل العبور" : "The crossing guide"}
                  <ArrowUpRightIcon aria-hidden className="size-4 rtl:-scale-x-100" />
                </Link>
              </div>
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
            headingId="route-faqs"
            faqs={content.faqs}
            layout="split"
          />
        </div>
      </section>

      {/* ---- CTA --------------------------------------------------------- */}
      <section className="section-y bg-ink text-white">
        <div className="site-container">
          <div className="max-w-3xl">
            <p className="text-eyebrow text-brass">
              {content.cta.eyebrow[locale]}
            </p>
            <h2 className="text-h2 mt-4 text-balance">
              {content.cta.heading[locale]}
            </h2>
            <p className="text-lead mt-5 text-pretty text-white/80">
              {content.cta.body[locale]}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={quoteHref}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-brass px-6 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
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
