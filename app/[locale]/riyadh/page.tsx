import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloudSunIcon,
  MessageCircleIcon,
  PhoneIcon,
  SunIcon,
  SunsetIcon,
} from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RiyadhPrayerTimes } from "@/components/riyadh/prayer-times";
import { riyadhHub, type HubBranch } from "@/lib/content/riyadh/hub";
import { href } from "@/lib/i18n/routes";
import { isLocale, locales } from "@/lib/i18n/config";
import { ui } from "@/lib/i18n/dictionary";
import { altText } from "@/lib/images";
import { image } from "@/lib/site-images";
import { whatsappUrl } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { clusterPageJsonLd, jsonLdScript, type Crumb } from "@/lib/structured-data";
import type { Locale } from "@/lib/i18n/config";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/riyadh">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  return pageMetadata({
    locale,
    routeKey: "riyadh",
    title: riyadhHub.seo.title[locale],
    description: riyadhHub.seo.description[locale],
    imageKey: "dest-riyadh",
  });
}

const crumbs = (locale: Locale): Crumb[] => [
  { name: ui.home[locale], routeKey: "home" },
  { name: riyadhHub.crumbLabel[locale], routeKey: "riyadh" },
];

/**
 * The Riyadh hub.
 *
 * Design concept — a junction. A split hero rather than the homepage's
 * centred one, then the page's whole middle is a set of branch cards: one
 * wide card for the intercity routes that exist, three narrower ones naming
 * the airport, railway and hotel pages that are still being written. Nothing
 * here links to a page that does not exist.
 */
export default async function RiyadhHubPage({
  params,
}: PageProps<"/[locale]/riyadh">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const photo = image("dest-riyadh");
  const heroWhatsapp = whatsappUrl(ui.whatsappPrefill[locale]);
  const visitor = riyadhHub.visitorInfo;
  const mosque = image("riyadh-hilla-mosque");
  // Widened to the declared type on purpose. The content file uses
  // `satisfies HubBranch[]`, which checks the data but keeps the narrow
  // inferred type — so now that every branch has a page and none carries a
  // `planned` list, that key is absent from the inferred type and
  // `PlannedList` below could not be fed. The capability belongs to the type.
  const branches: HubBranch[] = riyadhHub.branches;
  const [intercity, ...supporting] = branches;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            clusterPageJsonLd({
              locale,
              routeKey: "riyadh",
              title: riyadhHub.seo.title[locale],
              description: riyadhHub.seo.description[locale],
              imageUrl: photo.src,
              crumbs: crumbs(locale),
              serviceName: riyadhHub.hero.h1[locale],
              serviceDescription: riyadhHub.seo.description[locale],
              faqEntries: riyadhHub.faqs.map((faq) => ({
                question: faq.question[locale],
                answer: faq.answer[locale],
              })),
            })
          ),
        }}
      />

      {/* Split hero — image beside the text, unlike the homepage's centred one */}
      <section className="bg-ink" aria-labelledby="riyadh-title">
        <div className="site-container grid items-center gap-10 py-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14 lg:py-16">
          <div>
            <Breadcrumbs locale={locale} crumbs={crumbs(locale)} tone="invert" />

            <p className="text-eyebrow mt-7 text-brass">
              {riyadhHub.hero.eyebrow[locale]}
            </p>
            <h1
              id="riyadh-title"
              className="text-display mt-4 text-balance text-white"
            >
              {riyadhHub.hero.h1[locale]}
            </h1>
            <p className="text-lead mt-6 max-w-xl text-pretty text-white/75">
              {riyadhHub.hero.lead[locale]}
            </p>

            {/*
              Two ways out of the hero, not one. The brass button is still the
              primary action — a written quotation is the thing that gets a
              price — and WhatsApp sits beside it for the visitor who would
              rather type a sentence than fill in a form. They wrap onto
              separate lines on a narrow screen rather than shrinking.
            */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href={href(locale, "getQuote")}
                className="group inline-flex h-12 items-center gap-2 rounded-lg bg-brass px-6 text-sm font-semibold text-ink transition-colors hover:bg-brass-deep"
              >
                {riyadhHub.cta.button[locale]}
                <ArrowRightIcon
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                />
              </Link>

              {heroWhatsapp ? (
                <a
                  href={heroWhatsapp}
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

          <div className="relative aspect-4/3 overflow-hidden rounded-3xl lg:aspect-4/5">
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

      {/* Orientation prose, kept narrow so it reads as an explanation */}
      <section className="section-y bg-background" aria-labelledby="riyadh-intro">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 id="riyadh-intro" className="text-h2 text-balance text-ink">
              {riyadhHub.intro.heading[locale]}
            </h2>
            <div className="mt-6 flex flex-col gap-5">
              {riyadhHub.intro.paragraphs.map((paragraph) => (
                <p key={paragraph.en} className="text-body text-muted-foreground">
                  {paragraph[locale]}
                </p>
              ))}
            </div>

            {/* The three city services the paragraph above names in passing. */}
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
              {riyadhHub.introLinks.map((entry) => (
                <li key={entry.routeKey}>
                  <Link
                    href={href(locale, entry.routeKey)}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-palm-deep underline-offset-4 hover:underline"
                  >
                    {entry.label[locale]}
                    <ArrowUpRightIcon
                      aria-hidden
                      className="size-3.5 transition-transform group-hover:-translate-y-0.5 rtl:-scale-x-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* The junction itself */}
      <section className="section-y bg-sand" aria-labelledby="riyadh-branches">
        <div className="site-container">
          <h2 id="riyadh-branches" className="text-h2 text-balance text-ink">
            {riyadhHub.branchesHeading[locale]}
          </h2>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {/* Intercity runs wide: it is the branch with live pages */}
            <article className="rounded-2xl bg-card p-6 ring-1 ring-ink/8 lg:col-span-2 lg:p-8">
              <h3 className="text-h3 text-ink">{intercity.title[locale]}</h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {intercity.summary[locale]}
              </p>

              <ul role="list" className="mt-6 grid gap-2.5 sm:grid-cols-3">
                {intercity.links?.map((link) => (
                  <li key={link.routeKey}>
                    <Link
                      href={href(locale, link.routeKey)}
                      className="group flex h-full flex-col justify-between gap-3 rounded-xl bg-palm-soft/70 p-4 transition-colors hover:bg-palm-soft"
                    >
                      <span className="flex items-start justify-between gap-2 text-[0.95rem] font-semibold text-palm-deep">
                        {link.label[locale]}
                        <ArrowUpRightIcon
                          aria-hidden
                          className="mt-0.5 size-4 shrink-0 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                        />
                      </span>
                      <span className="numeric text-xs font-medium text-palm-deep/75">
                        {link.meta[locale]}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <PlannedList locale={locale} items={intercity.planned} />
            </article>

            {supporting.map((branch) => (
              <article
                key={branch.title.en}
                className="rounded-2xl bg-card p-6 ring-1 ring-ink/8"
              >
                <h3 className="text-h4 text-ink">{branch.title[locale]}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {branch.summary[locale]}
                </p>
                <PlannedList locale={locale} items={branch.planned} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Beyond the city: Riyadh Region destination hubs */}
      <section
        id="riyadh-region"
        className="section-y scroll-mt-24 bg-background"
        aria-labelledby="riyadh-region-title"
      >
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 id="riyadh-region-title" className="text-h2 text-balance text-ink">
              {riyadhHub.region.heading[locale]}
            </h2>
            <p className="mt-4 text-[0.975rem] leading-relaxed text-muted-foreground">
              {riyadhHub.region.lead[locale]}
            </p>
          </div>

          <ul role="list" className="mt-10 grid gap-4 md:grid-cols-3">
            {riyadhHub.region.items.map((item) => (
              <li key={item.routeKey}>
                <Link
                  href={href(locale, item.routeKey)}
                  className="group flex h-full flex-col rounded-2xl border border-border p-6 transition-colors hover:border-palm/40 hover:bg-palm-soft/40"
                >
                  <span className="numeric text-xs font-semibold text-palm">
                    {item.meta[locale]}
                  </span>
                  <span className="mt-2 flex items-start justify-between gap-3 text-h4 text-ink">
                    {item.label[locale]}
                    <ArrowUpRightIcon
                      aria-hidden
                      className="mt-1 size-4 shrink-0 text-palm transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                    />
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.note[locale]}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Practical notes */}
      <section
        className="section-y bg-background"
        aria-labelledby="riyadh-practical"
      >
        <div className="site-container">
          <h2 id="riyadh-practical" className="text-h2 text-balance text-ink">
            {riyadhHub.practical.heading[locale]}
          </h2>

          <div className="mt-10 grid gap-x-10 gap-y-9 md:grid-cols-3">
            {riyadhHub.practical.items.map((item) => (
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
        </div>
      </section>

      {/*
        Three things a visitor otherwise leaves the page to look up. Grouped
        as one band so they read as reference rather than as more selling,
        and placed after the practical notes because that is where someone
        who has decided to travel has got to.
      */}
      {/*
        A short band rather than a full section, with the minaret of a Riyadh
        mosque behind it.

        The photograph is decorative: it is dimmed almost to a texture, and
        every word of meaning is in the markup above it, so `alt` is empty
        and the image is hidden from assistive technology. Giving it the
        manifest's description here would make a screen reader announce a
        building nobody is being told about.

        `py-12` and a single row keep it short, as asked. The times are the
        point of the band, so they sit at the reading-end edge where the eye
        lands last and stays.
      */}
      <section
        className="relative isolate overflow-hidden bg-ink"
        aria-labelledby="riyadh-prayer"
      >
        <Image
          src={mosque.src}
          alt=""
          aria-hidden
          width={mosque.width}
          height={mosque.height}
          placeholder="blur"
          blurDataURL={mosque.blurDataURL}
          sizes="100vw"
          className="absolute inset-0 -z-20 size-full object-cover object-center"
        />
        {/*
          Two layers: a flat dim so the text passes contrast wherever it
          falls, and a gradient from the reading-start edge so the heading
          side is darker still without flattening the sky on the other.
        */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/75 to-ink/55 rtl:bg-gradient-to-l"
        />

        <div className="site-container py-12 lg:py-14">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-14">
            <div className="max-w-sm">
              <h2
                id="riyadh-prayer"
                className="text-h3 text-balance text-white"
              >
                {visitor.prayer.heading[locale]}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                {visitor.prayer.lead[locale]}
              </p>
            </div>

            <div className="lg:min-w-0 lg:flex-1">
              <RiyadhPrayerTimes locale={locale} tone="invert" />
            </div>
          </div>

          <p className="mt-8 max-w-3xl border-t border-white/15 pt-5 text-xs leading-relaxed text-white/60">
            {visitor.prayer.note[locale]}
          </p>
        </div>
      </section>

      <section className="section-y bg-sand" aria-labelledby="riyadh-weather">
        <div className="site-container">
          <div className="flex items-start gap-4">
            <CloudSunIcon
              aria-hidden
              className="mt-1 size-7 shrink-0 text-brass-deep"
            />
            <div className="max-w-2xl">
              <h2
                id="riyadh-weather"
                className="text-h2 text-balance text-ink"
              >
                {visitor.weather.heading[locale]}
              </h2>
              <p className="mt-4 leading-relaxed text-ink/75">
                {visitor.weather.lead[locale]}
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visitor.weather.seasons.map((season, index) => {
              /*
                An icon rather than a photograph on each card. A photograph
                here would have to be captioned as a particular season, and
                no stock image of Riyadh can honestly carry that label — the
                sky looks the same in March and in July. A symbol says "hot"
                without pretending to be evidence of it.
              */
              const SeasonIcon = [SunsetIcon, CloudSunIcon, SunIcon, SunsetIcon][
                index
              ];
              return (
              <div
                key={season.period.en}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <SeasonIcon
                  aria-hidden
                  className="size-6 text-brass-deep"
                />
                <p className="numeric mt-4 text-xs font-semibold tracking-[0.08em] text-brass-deep uppercase">
                  {season.period[locale]}
                </p>
                <h3 className="mt-2 font-semibold text-ink">
                  {season.summary[locale]}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {season.detail[locale]}
                </p>
              </div>
              );
            })}
          </div>

          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {visitor.weather.note[locale]}
          </p>
        </div>
      </section>

      {/*
        Dark, because it is the one section here nobody reads for pleasure and
        it should be findable by scrolling fast.
      */}
      <section className="bg-ink" aria-labelledby="riyadh-emergency">
        <div className="site-container py-14 lg:py-16">
          <div className="flex items-start gap-4">
            <PhoneIcon
              aria-hidden
              className="mt-1 size-7 shrink-0 text-brass"
            />
            <div className="max-w-2xl">
              <h2
                id="riyadh-emergency"
                className="text-h2 text-balance text-white"
              >
                {visitor.emergency.heading[locale]}
              </h2>
              <p className="mt-4 leading-relaxed text-white/75">
                {visitor.emergency.lead[locale]}
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {visitor.emergency.numbers.map((entry) => (
              <div
                key={entry.number}
                className="rounded-2xl border border-white/15 bg-white/5 p-6"
              >
                {/*
                  `dir="ltr"` on the digits: a short number is a Latin string
                  and must not be reordered on the Arabic page, the same
                  treatment the footer gives the phone number.
                */}
                <p
                  dir="ltr"
                  className="numeric text-4xl font-semibold text-brass tabular-nums"
                >
                  {entry.number}
                </p>
                <h3 className="mt-3 font-semibold text-white">
                  {entry.label[locale]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {entry.detail[locale]}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-col gap-5 border-t border-white/15 pt-8 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-2xl text-sm leading-relaxed text-white/70">
              {visitor.emergency.note[locale]}
            </p>

            {heroWhatsapp ? (
              <a
                href={heroWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 text-sm font-semibold text-[#0b3d25] transition-colors hover:bg-[#1eb855]"
              >
                <MessageCircleIcon aria-hidden className="size-4 shrink-0" />
                {ui.bookOnWhatsapp[locale]}
              </a>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section-y bg-sand" aria-labelledby="riyadh-faq">
        <div className="site-container max-w-3xl">
          <ClusterFaqList
            locale={locale}
            heading={riyadhHub.faqHeading[locale]}
            headingId="riyadh-faq"
            faqs={riyadhHub.faqs}
          />
        </div>
      </section>

      {/* CTA — a plain brass band, distinct from the route pages' dark blocks */}
      <section className="bg-brass" aria-labelledby="riyadh-cta">
        <div className="site-container flex flex-col gap-7 py-14 lg:flex-row lg:items-center lg:justify-between lg:py-16">
          <div className="max-w-2xl">
            <p className="text-eyebrow text-ink/85">
              {riyadhHub.cta.eyebrow[locale]}
            </p>
            <h2
              id="riyadh-cta"
              className="text-h3 mt-3 text-balance text-ink"
            >
              {riyadhHub.cta.heading[locale]}
            </h2>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/85">
              {riyadhHub.cta.body[locale]}
            </p>
          </div>

          <Link
            href={href(locale, "getQuote")}
            className="group inline-flex h-13 shrink-0 items-center justify-center gap-2 rounded-lg bg-ink px-8 text-[0.95rem] font-semibold text-white transition-colors hover:bg-palm-deep"
          >
            {riyadhHub.cta.button[locale]}
            <ArrowRightIcon
              aria-hidden
              className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
            />
          </Link>
        </div>
      </section>
    </>
  );
}

/** Pages named but not yet written — listed as text, never as dead links. */
function PlannedList({
  locale,
  items,
}: {
  locale: Locale;
  items?: { en: string; ar: string }[];
}) {
  if (!items?.length) return null;

  const label = {
    en: "Being written:",
    ar: "قيد الإعداد:",
  };

  return (
    <p className="mt-5 border-t pt-4 text-xs leading-relaxed text-muted-foreground">
      <span className="font-semibold text-ink">{label[locale]}</span>{" "}
      {items.map((item) => item[locale]).join(" · ")}
    </p>
  );
}
