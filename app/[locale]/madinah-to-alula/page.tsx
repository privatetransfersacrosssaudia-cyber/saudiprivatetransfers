import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRightIcon, MessageCircleIcon, SunriseIcon } from "lucide-react";

import { FarePanel } from "@/components/fares/fare-panel";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { AlUlaDaylightBand } from "@/components/madinah/daylight-band";
import { madinahToAlUla as content } from "@/lib/content/madinah-region/alula-road";
import { madinah as madinahHub } from "@/lib/content/madinah-region/madinah";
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
}: PageProps<"/[locale]/madinah-to-alula">): Promise<Metadata> {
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
  { name: madinahHub.crumbLabel[locale], routeKey: "madinah" },
  { name: content.crumbLabel[locale], routeKey: content.routeKey },
];

const relatedHeading = { en: "Related journeys", ar: "رحلات ذات صلة" };

/**
 * Madinah to AlUla.
 *
 * Design concept — built around a clock rather than a map. Every other route
 * page in the set answers "how far" or "which way"; this one answers "what
 * time", because on a four-to-five-hour drive to a place where everything
 * worth seeing is outdoors and unlit, departure hour is the decision that
 * actually shapes the day.
 *
 * So the signature element is a live daylight band — today's sunrise and
 * sunset at AlUla, and the latest sensible hour to leave Madinah — and it is
 * placed high, directly under the overview, because it is the page's argument
 * rather than a detail at the bottom.
 *
 * The hero is a split: headline and buttons on one side, the photograph on
 * the other in a tall rounded frame. Deliberately not the full-bleed centred
 * hero that `/riyadh-to-alula/` uses, so the two AlUla routes do not read as
 * the same page with the numbers changed. They also carry different
 * photographs for the same reason.
 *
 * The photograph is Elephant Rock, which is the destination and is captioned
 * as such. It is not a road photograph and must never be presented as one.
 */
export default async function MadinahToAlUlaPage({
  params,
}: PageProps<"/[locale]/madinah-to-alula">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const photo = image(content.imageKey);
  const whatsapp = whatsappUrl(ui.whatsappPrefill[locale]);
  const daylight = content.daylight;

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
              serviceName: content.hero.h1[locale],
              serviceDescription: content.seo.description[locale],
              faqEntries: content.faqs.map((faq) => ({
                question: faq.question[locale],
                answer: faq.answer[locale],
              })),
            })
          ),
        }}
      />

      {/* Split hero — text beside the photograph, not centred over it */}
      <section className="bg-ink" aria-labelledby="route-title">
        <div className="site-container pt-6">
          <Breadcrumbs locale={locale} crumbs={crumbs(locale)} tone="invert" />
        </div>

        <div className="site-container grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <p className="text-eyebrow text-brass">
              {content.hero.eyebrow[locale]}
            </p>
            <h1
              id="route-title"
              className="text-display mt-5 text-balance text-white"
            >
              {content.hero.h1[locale]}
            </h1>
            <p className="text-lead mt-6 max-w-xl text-pretty text-white/80">
              {content.hero.lead[locale]}
            </p>

            {/* Quote and WhatsApp always travel together on this site */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href={href(locale, "getQuote")}
                className="group inline-flex h-12 items-center gap-2 rounded-lg bg-brass px-6 text-sm font-semibold text-ink transition-colors hover:bg-brass-deep"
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
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#25D366] px-6 text-sm font-semibold text-[#0b3d25] transition-colors hover:bg-[#1eb855]"
                >
                  <MessageCircleIcon aria-hidden className="size-4 shrink-0" />
                  {ui.bookOnWhatsapp[locale]}
                </a>
              ) : null}
            </div>
          </div>

          <div className="relative aspect-4/3 overflow-hidden rounded-3xl lg:aspect-5/4">
            <Image
              src={photo.src}
              alt={altText(photo, locale)}
              width={photo.width}
              height={photo.height}
              placeholder="blur"
              blurDataURL={photo.blurDataURL}
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="size-full object-cover"
            />
          </div>
        </div>
        <HeroQuote locale={locale} />
      </section>

      {/* Figures on a light strip */}
      <section aria-label={content.hero.h1[locale]} className="bg-sand-deep">
        <div className="site-container">
          <dl className="grid gap-x-8 gap-y-7 py-10 sm:grid-cols-2 lg:grid-cols-4">
            {content.stats.map((stat) => (
              <div key={stat.label.en}>
                <dt className="text-eyebrow text-palm-deep">
                  {stat.label[locale]}
                </dt>
                <dd className="numeric mt-2 font-heading text-2xl text-ink">
                  {stat.value[locale]}
                </dd>
                {stat.note ? (
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {stat.note[locale]}
                  </p>
                ) : null}
              </div>
            ))}
          </dl>
          <p className="-mt-3 pb-10 text-xs text-muted-foreground">
            {content.statsChecked[locale]}
          </p>
        </div>
      </section>

      <section className="section-y bg-background" aria-labelledby="route-overview">
        <div className="site-container max-w-3xl">
          <h2 id="route-overview" className="text-h2 text-balance text-ink">
            {content.overview.heading[locale]}
          </h2>
          <div className="mt-6 flex flex-col gap-5">
            {content.overview.paragraphs.map((paragraph) => (
              <p key={paragraph.en} className="text-body text-muted-foreground">
                {paragraph[locale]}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/*
        The signature element, placed high because it is the page's argument.
        Computed on the reader's device — see components/madinah/daylight-band.
      */}
      {daylight ? (
        <section className="section-y bg-sand" aria-labelledby="route-daylight">
          <div className="site-container">
            <div className="max-w-2xl">
              <span
                aria-hidden
                className="grid size-11 place-items-center rounded-xl bg-palm-soft text-palm-deep"
              >
                <SunriseIcon className="size-5" />
              </span>
              <h2
                id="route-daylight"
                className="text-h2 mt-5 text-balance text-ink"
              >
                {daylight.heading[locale]}
              </h2>
              <p className="text-lead mt-4 text-pretty text-muted-foreground">
                {daylight.lead[locale]}
              </p>
            </div>

            <div className="mt-10">
              <AlUlaDaylightBand locale={locale} />
            </div>

            <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {daylight.footnote[locale]}
            </p>
          </div>
        </section>
      ) : null}

      {/* Published fare, straight from the owner's rate card */}
      <section className="section-y bg-background" aria-labelledby="route-fares">
        <div className="site-container">
          <FarePanel
            locale={locale}
            rateKey="madinahAlUla"
            headingId="route-fares"
            from={locale === "ar" ? "المدينة المنورة" : "Madinah"}
            to={locale === "ar" ? "العُلا" : "AlUla"}
            className="rounded-3xl border border-border bg-card p-7 lg:p-10"
          />
        </div>
      </section>

      <section className="section-y bg-sand" aria-labelledby="route-stages">
        <div className="site-container">
          <h2 id="route-stages" className="text-h2 text-balance text-ink">
            {content.stages.heading[locale]}
          </h2>
          <p className="text-lead mt-4 max-w-2xl text-pretty text-muted-foreground">
            {content.stages.lead[locale]}
          </p>

          <ol
            role="list"
            className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3"
          >
            {content.stages.items.map((stage) => (
              <li
                key={stage.name.en}
                className="rounded-xl bg-card p-5 ring-1 ring-ink/8"
              >
                {stage.km !== undefined ? (
                  <p className="numeric text-xs font-semibold tracking-[0.14em] text-palm uppercase">
                    {stage.km.toLocaleString("en-US")}{" "}
                    {locale === "ar" ? "كم" : "km"}
                  </p>
                ) : null}
                <h3 className="text-h4 mt-2 text-ink">{stage.name[locale]}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {stage.detail[locale]}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y bg-background" aria-labelledby="route-practical">
        <div className="site-container">
          <div className="grid gap-8 md:grid-cols-2">
            {[content.pickup, content.dropoff].map((block) => (
              <div key={block.heading.en}>
                <h2 className="text-h3 text-ink">{block.heading[locale]}</h2>
                {block.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.en}
                    className="mt-4 text-sm leading-relaxed text-muted-foreground"
                  >
                    {paragraph[locale]}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <h2 id="route-practical" className="text-h2 mt-16 text-balance text-ink">
            {content.practical.heading[locale]}
          </h2>
          <div className="mt-8 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {content.practical.items.map((item) => (
              <div key={item.heading.en}>
                <h3 className="text-h4 text-ink">{item.heading[locale]}</h3>
                {item.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.en}
                    className="mt-3 text-sm leading-relaxed text-muted-foreground"
                  >
                    {paragraph[locale]}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-14 max-w-3xl rounded-2xl border border-palm/20 bg-palm-soft/50 p-7">
            <h2 className="text-h3 text-palm-deep">
              {content.booking.heading[locale]}
            </h2>
            {content.booking.paragraphs.map((paragraph) => (
              <p
                key={paragraph.en}
                className="mt-3 text-sm leading-relaxed text-palm-deep/85"
              >
                {paragraph[locale]}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-sand" aria-labelledby="route-faq">
        <div className="site-container">
          <ClusterFaqList
            locale={locale}
            heading={content.faqHeading[locale]}
            headingId="route-faq"
            faqs={content.faqs}
            layout="split"
          />
        </div>
      </section>

      <section className="bg-brass" aria-labelledby="route-cta">
        <div className="site-container py-16 lg:py-20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-eyebrow text-ink/70">
                {content.cta.eyebrow[locale]}
              </p>
              <h2 id="route-cta" className="text-h2 mt-3 text-balance text-ink">
                {content.cta.heading[locale]}
              </h2>
              <p className="text-lead mt-4 text-pretty text-ink/80">
                {content.cta.body[locale]}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                href={href(locale, "getQuote")}
                className="group inline-flex h-13 items-center justify-center gap-2 rounded-lg bg-ink px-8 text-[0.95rem] font-semibold text-white transition-colors hover:bg-palm-deep"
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
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 text-[0.95rem] font-semibold text-[#0b3d25] transition-colors hover:bg-[#1eb855]"
                >
                  <MessageCircleIcon aria-hidden className="size-4 shrink-0" />
                  {ui.bookOnWhatsapp[locale]}
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-background" aria-label={relatedHeading[locale]}>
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
