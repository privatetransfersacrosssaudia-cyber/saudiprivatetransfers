import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  MapPinIcon,
  MessageCircleIcon,
} from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { HeroSentinel } from "@/components/layout/site-header";
import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { riyadhToQassim as content } from "@/lib/content/qassim/riyadh-qassim";
import { riyadhHub } from "@/lib/content/riyadh/hub";
import {
  askLabel,
  fareBasis,
  rates,
  vehicleCatalogue,
  type VehicleKey,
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
}: PageProps<"/[locale]/riyadh-to-qassim">): Promise<Metadata> {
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
  { name: riyadhHub.crumbLabel[locale], routeKey: "riyadh" },
  { name: content.crumbLabel[locale], routeKey: content.routeKey },
];

const relatedHeading = { en: "Where to go next", ar: "إلى أين بعد ذلك" };
const vehicleOrder: VehicleKey[] = ["sedan", "midSuv", "fullSuv", "van"];

/**
 * Riyadh to the Qassim region.
 *
 * ## The design idea — a board of destinations, not a road
 *
 * The long-haul pages (Jeddah, Dubai, Doha) are built on a ruled line with
 * two cities at its ends, because that is what those journeys are. Qassim is
 * not. It is one road into a province of six towns, so the organising
 * element here is a **board**: a grid of destination tiles, each answering
 * "is this the one I mean?", with the kilometre line deliberately absent.
 *
 * Three further departures from the long-haul shell, so the two cannot be
 * mistaken for the same template:
 *
 * - The hero is light, not dark, and asymmetric — copy on one side, a tall
 *   photograph on the other carrying the "from" price in its lower corner.
 *   Beneath it a dark figures rail inverts the usual dark-hero-light-body
 *   order the rest of the cluster uses.
 * - Fares are a **ruled strip of rows**, not four cards.
 * - The guide is a **two-column ledger**, not the Doha pages' numbered cards.
 *
 * ## The split with `/riyadh-to-buraydah/`
 *
 * The Buraydah page owns the drive itself, the car-or-train comparison and
 * the distance question. This page owns the region: which town, farm and
 * rest-house addresses, the harvest calendar and the multi-town day. The
 * board links straight into Buraydah rather than competing with it.
 */
export default async function RiyadhToQassimPage({
  params,
}: PageProps<"/[locale]/riyadh-to-qassim">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const ar = locale === "ar";
  const hero = image(content.heroImageKey);
  const board = image(content.boardImageKey);
  const season = image(content.seasonImageKey);
  const road = image(content.roadImageKey);
  const rate = rates[content.rateKey];

  const waGeneral = whatsappUrl(
    ar
      ? "السلام عليكم، أرغب في عرض سعر لرحلة خاصة من الرياض إلى القصيم."
      : "Hello, I would like a quote for a private transfer from Riyadh to Qassim.",
  );
  const waForVehicle = (vehicle: string) =>
    whatsappUrl(
      ar
        ? `السلام عليكم، أرغب في عرض سعر من الرياض إلى القصيم بمركبة من فئة ${vehicle}.`
        : `Hello, I would like a quote from Riyadh to Qassim in the ${vehicle} category.`,
    );
  const waForTown = (town: string) =>
    whatsappUrl(
      ar
        ? `السلام عليكم، أرغب في عرض سعر لرحلة خاصة من الرياض إلى ${town} في القصيم.`
        : `Hello, I would like a quote for a private transfer from Riyadh to ${town} in Qassim.`,
    );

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
              imageUrl: hero.src,
              crumbs: crumbs(locale),
              serviceName: content.hero.h1[locale],
              serviceDescription: content.seo.description[locale],
              faqEntries: content.faqs.map((faq) => ({
                question: faq.question[locale],
                answer: faq.answer[locale],
              })),
            }),
          ),
        }}
      />

      {/* ---- Hero: light and asymmetric, photo carrying the price --------- */}
      <section className="bg-sand" aria-labelledby="qassim-title">
        <HeroSentinel />
        <div className="site-container pt-8">
          <Breadcrumbs locale={locale} crumbs={crumbs(locale)} />
        </div>

        <div className="site-container grid items-center gap-10 pt-8 pb-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pt-12 lg:pb-16">
          <div>
            <p className="text-eyebrow text-palm">{content.hero.eyebrow[locale]}</p>
            <h1 id="qassim-title" className="text-display mt-4 text-balance text-ink">
              {content.hero.h1[locale]}
            </h1>
            <p className="text-lead mt-6 max-w-xl text-pretty text-muted-foreground">
              {content.hero.lead[locale]}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              {waGeneral ? (
                <a
                  href={waGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-13 items-center gap-2 rounded-lg bg-[#25D366] px-6 text-[0.95rem] font-semibold text-[#07351b] transition-opacity hover:opacity-90"
                >
                  <MessageCircleIcon aria-hidden className="size-4.5" />
                  {ar ? "احجز عبر واتساب" : "Book on WhatsApp"}
                </a>
              ) : null}
              <Link
                href={href(locale, "getQuote")}
                className="group inline-flex h-13 items-center gap-2 rounded-lg border border-ink/15 bg-card px-6 text-[0.95rem] font-semibold text-ink transition-colors hover:border-palm/40"
              >
                {content.cta.button[locale]}
                <ArrowRightIcon
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                />
              </Link>
            </div>
          </div>

          {/* The photograph holds the price, so the number is seen before the
              fare section is reached without a second dark band to carry it. */}
          <figure className="relative isolate overflow-hidden rounded-3xl bg-ink">
            <Image
              src={hero.src}
              alt={altText(hero, locale)}
              width={hero.width}
              height={hero.height}
              placeholder="blur"
              blurDataURL={hero.blurDataURL}
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="aspect-4/5 size-full object-cover sm:aspect-16/10 lg:aspect-4/5"
            />
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/70 to-transparent"
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 lg:p-7">
              <p className="text-eyebrow text-brass">
                {content.hero.photoCaption[locale]}
              </p>
              <p className="numeric mt-2 font-heading text-4xl text-white lg:text-5xl">
                {ar ? "من 600 ريال" : "From 600 SAR"}
              </p>
              <p className="mt-1.5 text-xs text-white/70">
                {ar
                  ? "للمركبة، ذهابًا، إلى أي مدينة في القصيم"
                  : "Per vehicle, one way, to any town in Qassim"}
              </p>
            </figcaption>
          </figure>
        </div>

        {/* Dark figures rail — the inversion of the cluster's usual order */}
        <div className="bg-ink">
          <div className="site-container">
            <dl className="grid grid-cols-2 divide-ink-foreground/10 py-7 sm:grid-cols-4 sm:divide-x sm:rtl:divide-x-reverse">
              {content.rail.map((figure) => (
                <div key={figure.label.en} className="px-2 py-3 text-center">
                  <dt className="text-eyebrow text-brass">{figure.label[locale]}</dt>
                  <dd className="numeric mt-1.5 font-heading text-2xl text-white">
                    {figure.value[locale]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <HeroQuote locale={locale} />
      </section>

      {/* ---- Fares as a ruled strip, not cards --------------------------- */}
      <section className="section-y bg-background" aria-labelledby="qassim-fares">
        <div className="site-container">
          <div className="max-w-2xl">
            <h2 id="qassim-fares" className="text-h2 text-balance text-ink">
              {content.fareHeading[locale]}
            </h2>
            <p className="text-lead mt-4 text-pretty text-muted-foreground">
              {content.fareLead[locale]}
            </p>
          </div>

          <ul role="list" className="mt-10 border-t border-ink/10">
            {vehicleOrder.map((key, index) => {
              const vehicle = vehicleCatalogue[key];
              const fare = rate.fares[key];
              const wa = waForVehicle(vehicle.name[locale]);

              return (
                <li
                  key={key}
                  className="grid gap-4 border-b border-ink/10 py-6 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1.6fr)_auto] sm:items-center sm:gap-8"
                >
                  <div>
                    <h3 className="text-h4 text-ink">{vehicle.name[locale]}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {vehicle.models[locale]} ·{" "}
                      {ar
                        ? `حتى ${vehicle.seats} ركاب`
                        : `up to ${vehicle.seats} passengers`}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {content.vehicleNotes[index][locale]}
                  </p>

                  <div className="flex items-center gap-5 sm:justify-end">
                    <p className="numeric shrink-0 font-heading text-2xl text-palm-deep">
                      {typeof fare === "number"
                        ? ar
                          ? `من ${fare.toLocaleString("en-US")} ريال`
                          : `From ${fare.toLocaleString("en-US")} SAR`
                        : askLabel[locale]}
                    </p>
                    {wa ? (
                      <a
                        href={wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#25D366] text-[#07351b] transition-opacity hover:opacity-90"
                        aria-label={
                          ar
                            ? `اسأل عبر واتساب عن ${vehicle.name.ar}`
                            : `Ask on WhatsApp about the ${vehicle.name.en}`
                        }
                      >
                        <MessageCircleIcon aria-hidden className="size-4.5" />
                      </a>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted-foreground">
            {fareBasis[locale]}
          </p>
        </div>
      </section>

      {/* ---- The board: the signature element ---------------------------- */}
      <section className="section-y bg-sand" aria-labelledby="qassim-board">
        <div className="site-container">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16">
            <div>
              <h2 id="qassim-board" className="text-h2 text-balance text-ink">
                {content.board?.heading[locale]}
              </h2>
              <p className="text-lead mt-4 text-pretty text-muted-foreground">
                {content.board?.lead[locale]}
              </p>
            </div>
            <div className="relative aspect-16/9 overflow-hidden rounded-2xl bg-ink lg:aspect-21/9">
              <Image
                src={board.src}
                alt={altText(board, locale)}
                width={board.width}
                height={board.height}
                placeholder="blur"
                blurDataURL={board.blurDataURL}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="size-full object-cover"
              />
            </div>
          </div>

          <ul role="list" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(content.board?.towns ?? []).map((town) => {
              const wa = waForTown(town.name[locale]);

              return (
                <li
                  key={town.name.en}
                  className="flex flex-col rounded-2xl border border-border bg-card p-6"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-h4 text-ink">{town.name[locale]}</h3>
                    {!ar ? (
                      <span
                        lang="ar"
                        dir="rtl"
                        className="font-heading text-lg text-brass-deep"
                      >
                        {town.arabicName}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-palm">
                    <MapPinIcon aria-hidden className="size-3.5 shrink-0" />
                    {town.position[locale]}
                  </p>

                  <p className="mt-3 grow text-sm leading-relaxed text-muted-foreground">
                    {town.why[locale]}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/10 pt-4">
                    {town.routeKey ? (
                      <Link
                        href={href(locale, town.routeKey)}
                        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-palm-deep hover:text-palm"
                      >
                        {ar ? "صفحة المدينة" : "Its own page"}
                        <ArrowUpRightIcon
                          aria-hidden
                          className="size-3.5 transition-transform group-hover:-translate-y-0.5 rtl:-scale-x-100"
                        />
                      </Link>
                    ) : null}
                    {wa ? (
                      <a
                        href={wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-palm-deep hover:text-palm"
                      >
                        <MessageCircleIcon aria-hidden className="size-3.5" />
                        {ar ? "اسأل عن السعر" : "Ask the price"}
                      </a>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="mt-8 max-w-3xl border-t border-ink/10 pt-6 text-sm leading-relaxed text-muted-foreground">
            {content.board?.footnote[locale]}
          </p>
        </div>
      </section>

      {/* ---- How the journey is shaped: horizontal logbook rows ---------- */}
      <section className="section-y bg-background" aria-labelledby="qassim-shape">
        <div className="site-container">
          <div className="max-w-2xl">
            <h2 id="qassim-shape" className="text-h2 text-balance text-ink">
              {content.shape.heading[locale]}
            </h2>
            <p className="text-lead mt-4 text-pretty text-muted-foreground">
              {content.shape.lead[locale]}
            </p>
          </div>

          <div className="mt-10">
            {content.shape.rows.map((row) => (
              <div
                key={row.title.en}
                className="grid gap-x-10 gap-y-3 border-t border-ink/10 py-8 md:grid-cols-[minmax(0,0.3fr)_minmax(0,1fr)]"
              >
                <p className="text-eyebrow pt-1 text-brass-deep">
                  {row.marker[locale]}
                </p>
                <div>
                  <h3 className="text-h4 text-ink">{row.title[locale]}</h3>
                  <p className="mt-3 max-w-3xl text-body text-muted-foreground">
                    {row.body[locale]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- The regional calendar --------------------------------------- */}
      <section
        className="relative isolate overflow-hidden bg-ink"
        aria-labelledby="qassim-seasons"
      >
        <Image
          src={season.src}
          alt=""
          aria-hidden
          width={season.width}
          height={season.height}
          placeholder="blur"
          blurDataURL={season.blurDataURL}
          sizes="100vw"
          className="absolute inset-0 -z-10 size-full object-cover opacity-15"
        />
        {/* The minaret in this photograph is bright enough to pull the third
            column's contrast down, so the image sits under a scrim rather
            than relying on opacity alone. */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-br from-ink/85 via-ink/75 to-ink/90"
        />
        <div className="site-container py-16 lg:py-20">
          <div className="max-w-2xl">
            <h2 id="qassim-seasons" className="text-h2 text-balance text-white">
              {content.seasons?.heading[locale]}
            </h2>
            <p className="text-lead mt-4 text-pretty text-white/75">
              {content.seasons?.lead[locale]}
            </p>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0">
            {(content.seasons?.entries ?? []).map((entry, index) => (
              <div
                key={entry.title.en}
                className={
                  index > 0
                    ? "md:border-s md:border-white/15 md:ps-8 lg:ps-10"
                    : "md:pe-8 lg:pe-10"
                }
              >
                <p className="text-eyebrow text-brass">{entry.when[locale]}</p>
                <h3 className="text-h3 mt-3 text-balance text-white">
                  {entry.title[locale]}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/70">
                  {entry.body[locale]}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-12 max-w-3xl border-t border-white/15 pt-6 text-xs leading-relaxed text-white/60">
            {content.seasons?.footnote[locale]}
          </p>
        </div>
      </section>

      {/* ---- The guide, as a two-column ledger --------------------------- */}
      <section className="section-y bg-sand" aria-labelledby="qassim-guide">
        <div className="site-container">
          <div className="max-w-2xl">
            <h2 id="qassim-guide" className="text-h2 text-balance text-ink">
              {content.guide.heading[locale]}
            </h2>
            <p className="text-lead mt-4 text-pretty text-muted-foreground">
              {content.guide.lead[locale]}
            </p>
          </div>

          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
            {content.guide.columns.map((column, index) => (
              <div
                key={column.title.en}
                className={index > 0 ? "md:border-s md:border-ink/10 md:ps-14" : undefined}
              >
                <h3 className="text-eyebrow border-b border-palm/30 pb-3 text-palm">
                  {column.title[locale]}
                </h3>
                <dl>
                  {column.rows.map((row) => (
                    <div key={row.item.en} className="border-b border-ink/10 py-5">
                      <dt className="text-[0.95rem] font-semibold text-ink">
                        {row.item[locale]}
                      </dt>
                      <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {row.detail[locale]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-background" aria-labelledby="qassim-faq">
        <div className="site-container">
          <ClusterFaqList
            locale={locale}
            heading={content.faqHeading[locale]}
            headingId="qassim-faq"
            faqs={content.faqs}
            layout="split"
          />
        </div>
      </section>

      {/* ---- Closing CTA over the road north ----------------------------- */}
      <section
        className="relative isolate overflow-hidden bg-ink"
        aria-labelledby="qassim-cta"
      >
        <Image
          src={road.src}
          alt=""
          aria-hidden
          width={road.width}
          height={road.height}
          placeholder="blur"
          blurDataURL={road.blurDataURL}
          sizes="100vw"
          className="absolute inset-0 -z-10 size-full object-cover opacity-25"
        />
        <div className="site-container py-16 lg:py-20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-eyebrow text-brass">{content.cta.eyebrow[locale]}</p>
              <h2 id="qassim-cta" className="text-h2 mt-3 text-balance text-white">
                {content.cta.heading[locale]}
              </h2>
              <p className="text-lead mt-4 text-pretty text-white/75">
                {content.cta.body[locale]}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              {waGeneral ? (
                <a
                  href={waGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-13 items-center gap-2 rounded-lg bg-[#25D366] px-7 text-[0.95rem] font-semibold text-[#07351b] transition-opacity hover:opacity-90"
                >
                  <MessageCircleIcon aria-hidden className="size-4.5" />
                  {ar ? "احجز عبر واتساب" : "Book on WhatsApp"}
                </a>
              ) : null}
              <Link
                href={href(locale, "getQuote")}
                className="group inline-flex h-13 items-center gap-2 rounded-lg border border-white/25 px-7 text-[0.95rem] font-semibold text-white transition-colors hover:border-white/50"
              >
                {content.cta.button[locale]}
                <ArrowRightIcon
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-sand">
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
