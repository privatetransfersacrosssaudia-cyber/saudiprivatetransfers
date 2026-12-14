import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRightIcon, CoinsIcon, UsersIcon } from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { FarePanel } from "@/components/fares/fare-panel";
import { riyadhToKuwait as content } from "@/lib/content/cross-border/riyadh-kuwait";
import { lowestFare, rates, vehicleCatalogue } from "@/lib/content/long-haul/fares";
import { href } from "@/lib/i18n/routes";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { ui } from "@/lib/i18n/dictionary";
import { altText } from "@/lib/images";
import { image } from "@/lib/site-images";
import { pageMetadata } from "@/lib/seo";
import { clusterPageJsonLd, jsonLdScript, type Crumb } from "@/lib/structured-data";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/riyadh-to-kuwait">): Promise<Metadata> {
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

const relatedHeading = { en: "Other ways across", ar: "طرق أخرى للعبور" };

/**
 * Riyadh to Kuwait.
 *
 * ## The design idea — the vehicle is the story
 *
 * Every other route page in this project treats the car as a footnote to the
 * road, and on every other route that is right. Here the rate card does
 * something it does almost nowhere else: it prices exactly one of the four
 * categories, and it annotates that figure in a second currency. Those two
 * oddities are what a reader actually needs explaining, so they get the top
 * of the page and the road gets less room than it usually would.
 *
 * The spine is therefore a **vehicle plate** — the priced category shown at
 * size, with the dinar note and the three "Ask us" categories given an
 * honest paragraph each — and nothing else on the site leads this way.
 *
 * Deliberately *not* reused from the neighbouring crossings: the scaled
 * two-leg bar on `/dammam-to-kuwait/` (this route has one leg and one price,
 * so there is no proportion to draw), the clock on `/dammam-to-bahrain/`,
 * and the travelling band on `/riyadh-to-bahrain/`, which belongs to a
 * journey that ends over water.
 *
 * ## The split with the country page
 *
 * `/saudi-arabia-to-kuwait/` owns "two gates, and which one you use follows
 * where you start" — that is its whole organising idea. This page must not
 * re-argue it, so `crossings` states both gates as public fact and sends the
 * question of which one a given journey uses to the written quotation, which
 * is the only honest answer anyway.
 *
 * ## Entity markup
 *
 * `areaServed` names both countries. The published floor is an `Offer` with
 * `minPrice` rather than a fixed `price`. `extraGraph` names both crossings
 * and both capitals so the markup matches the prose.
 */
export default async function RiyadhToKuwaitPage({
  params,
}: PageProps<"/[locale]/riyadh-to-kuwait">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const ar = locale === "ar";
  const hero = image(content.heroImageKey);
  const way = image(content.wayImageKey);

  const priced = vehicleCatalogue[content.vehicles.priced];
  const pricedPhoto = image(priced.image);
  const cheapest = lowestFare(rates[content.rateKey]);

  const quoteHref = `${href(locale, "getQuote")}?pickup=${encodeURIComponent(
    ar ? "الرياض" : "Riyadh",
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
      place("Riyadh", "SA"),
      place("King Khalid International Airport", "SA"),
      place(
        "Al Khafji",
        "SA",
        "The coastal road crossing between Saudi Arabia and Kuwait, facing Nuwaiseeb on the Kuwaiti side.",
      ),
      place(
        "Ar-Ruqi",
        "SA",
        "The inland road crossing between Saudi Arabia and Kuwait, facing Salmi on the Kuwaiti side.",
      ),
      place("Kuwait City", "KW"),
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />

      {/* ---- Hero: one wide photographic band ---------------------------- */}
      <section className="relative isolate" aria-labelledby="rk-title">
        <div className="absolute inset-0 -z-10">
          <Image
            src={hero.src}
            alt={altText(hero, locale)}
            width={hero.width}
            height={hero.height}
            placeholder="blur"
            blurDataURL={hero.blurDataURL}
            priority
            sizes="100vw"
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/65 to-ink/80" />
        </div>

        <div className="site-container pt-10 pb-14 lg:pt-14 lg:pb-20">
          <Breadcrumbs locale={locale} crumbs={crumbs(locale)} tone="invert" />

          <div className="mt-10 max-w-2xl">
            <p className="text-eyebrow text-brass">{content.hero.eyebrow[locale]}</p>
            <h1 id="rk-title" className="text-display mt-4 text-balance text-white">
              {content.hero.h1[locale]}
            </h1>
            <p className="text-lead mt-6 text-pretty text-white/80">
              {content.hero.lead[locale]}
            </p>

            <Link
              href={quoteHref}
              className="group mt-9 inline-flex h-12 items-center gap-2 rounded-lg bg-brass px-6 text-sm font-semibold text-ink transition-colors hover:bg-brass-deep hover:text-white"
            >
              {content.cta.button[locale]}
              <ArrowRightIcon
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
              />
            </Link>
          </div>

          <dl className="mt-14 grid gap-x-8 gap-y-7 border-t border-white/20 pt-8 sm:grid-cols-3">
            {content.hero.figures.map((figure) => (
              <div key={figure.label.en}>
                <dt className="sr-only">{figure.label[locale]}</dt>
                <dd className="numeric font-heading text-2xl text-white">
                  {figure.value[locale]}
                </dd>
                <p className="mt-1.5 text-xs leading-snug text-white/70">
                  {figure.label[locale]}
                </p>
              </div>
            ))}
          </dl>
        </div>
        <HeroQuote locale={locale} />
      </section>

      {/* ---- The signature plate: one priced car ------------------------- */}
      <section className="section-y bg-background" aria-labelledby="rk-vehicles">
        <div className="site-container">
          <h2 id="rk-vehicles" className="text-h2 max-w-2xl text-balance text-ink">
            {content.vehicles.heading[locale]}
          </h2>
          <p className="text-lead mt-5 max-w-2xl text-pretty text-muted-foreground">
            {content.vehicles.lead[locale]}
          </p>

          <div className="mt-12 overflow-hidden rounded-3xl border border-brass/25 bg-sand">
            <div className="grid lg:grid-cols-12">
              <div className="lg:col-span-6">
                <Image
                  src={pricedPhoto.src}
                  alt={altText(pricedPhoto, locale)}
                  width={pricedPhoto.width}
                  height={pricedPhoto.height}
                  placeholder="blur"
                  blurDataURL={pricedPhoto.blurDataURL}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="aspect-16/10 size-full object-cover"
                />
              </div>

              <div className="p-7 lg:col-span-6 lg:p-10">
                <p className="text-eyebrow text-brass-deep">
                  {ar ? "الفئة المسعّرة" : "The priced category"}
                </p>
                <h3 className="text-h3 mt-3 text-ink">{priced.name[locale]}</h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <UsersIcon aria-hidden className="size-4 text-brass-deep" />
                  <span className="numeric">
                    {ar ? "حتى" : "up to"} {priced.seats}{" "}
                    {ar ? "ركاب" : "passengers"}
                  </span>
                  <span aria-hidden className="text-ink/20">
                    ·
                  </span>
                  <span>{priced.models[locale]}</span>
                </p>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  {content.vehicles.pricedNote[locale]}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-brass/25 bg-brass/10 p-7">
              <h3 className="text-h4 flex items-center gap-2 text-ink">
                <CoinsIcon aria-hidden className="size-5 shrink-0 text-brass-deep" />
                {content.vehicles.currency.heading[locale]}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {content.vehicles.currency.body[locale]}
              </p>
            </div>

            <div className="rounded-2xl bg-card p-7 ring-1 ring-ink/8">
              <h3 className="text-h4 text-ink">
                {content.vehicles.others.heading[locale]}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {content.vehicles.others.body[locale]}
              </p>
            </div>
          </div>

          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted-foreground">
            {content.vehicles.footnote[locale]}
          </p>
        </div>
      </section>

      {/* ---- The published fare ----------------------------------------- */}
      <section className="section-y bg-sand" aria-labelledby="rk-fares">
        <div className="site-container">
          <FarePanel
            locale={locale}
            rateKey={content.rateKey}
            headingId="rk-fares"
            from={ar ? "الرياض" : "Riyadh"}
            to={ar ? "مدينة الكويت" : "Kuwait City"}
            className="rounded-3xl border border-border bg-card p-7 lg:p-10"
          />
        </div>
      </section>

      {/* ---- The day this takes ------------------------------------------ */}
      <section className="section-y bg-background" aria-labelledby="rk-drive">
        <div className="site-container">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <figure className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl ring-1 ring-ink/10">
                <Image
                  src={way.src}
                  alt={altText(way, locale)}
                  width={way.width}
                  height={way.height}
                  placeholder="blur"
                  blurDataURL={way.blurDataURL}
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="aspect-4/3 size-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-muted-foreground">
                {ar
                  ? "الطريق المفتوح شمال الرياض."
                  : "The open road north of Riyadh."}
              </figcaption>
            </figure>

            <div className="lg:col-span-7">
              <h2 id="rk-drive" className="text-h2 text-balance text-ink">
                {content.drive.heading[locale]}
              </h2>
              <div className="mt-6 flex flex-col gap-5">
                {content.drive.paragraphs.map((paragraph) => (
                  <p key={paragraph.en} className="text-body text-muted-foreground">
                    {paragraph[locale]}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---- The two crossings, named and nothing more ------------------- */}
      <section className="section-y bg-sand" aria-labelledby="rk-crossings">
        <div className="site-container">
          <h2 id="rk-crossings" className="text-h2 max-w-2xl text-balance text-ink">
            {content.crossings.heading[locale]}
          </h2>
          <p className="text-lead mt-5 max-w-2xl text-pretty text-muted-foreground">
            {content.crossings.lead[locale]}
          </p>

          <ul role="list" className="mt-10 grid gap-6 md:grid-cols-2">
            {content.crossings.gates.map((gate) => (
              <li
                key={gate.saudiSide.en}
                className="rounded-2xl bg-card p-7 ring-1 ring-ink/8"
              >
                <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-heading text-xl text-ink">
                    {gate.saudiSide[locale]}
                  </span>
                  <span aria-hidden className="text-brass-deep">
                    ↔
                  </span>
                  <span className="font-heading text-xl text-ink">
                    {gate.otherSide[locale]}
                  </span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {gate.note[locale]}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex max-w-3xl flex-col gap-5">
            {content.crossings.paragraphs.map((paragraph) => (
              <p key={paragraph.en} className="text-body text-muted-foreground">
                {paragraph[locale]}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Both ends --------------------------------------------------- */}
      <section className="section-y bg-background" aria-labelledby="rk-addresses">
        <div className="site-container">
          <h2 id="rk-addresses" className="text-h2 max-w-2xl text-balance text-ink">
            {content.addresses.heading[locale]}
          </h2>
          <p className="text-lead mt-5 max-w-2xl text-pretty text-muted-foreground">
            {content.addresses.lead[locale]}
          </p>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {[content.addresses.pickup, content.addresses.dropoff].map((block) => (
              <div key={block.heading.en} className="border-s-2 border-brass/40 ps-6">
                <h3 className="text-h3 text-ink">{block.heading[locale]}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {block.body[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- FAQs -------------------------------------------------------- */}
      <section className="section-y bg-sand" aria-labelledby="rk-faq">
        <div className="site-container">
          <ClusterFaqList
            locale={locale}
            heading={content.faqHeading[locale]}
            headingId="rk-faq"
            faqs={content.faqs}
            layout="split"
          />
        </div>
      </section>

      {/* ---- Close ------------------------------------------------------- */}
      <section className="bg-ink" aria-labelledby="rk-cta">
        <div className="site-container py-16 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-eyebrow text-brass">{content.cta.eyebrow[locale]}</p>
            <h2 id="rk-cta" className="text-h2 mt-4 text-balance text-white">
              {content.cta.heading[locale]}
            </h2>
            <p className="text-lead mt-5 text-pretty text-white/75">
              {content.cta.body[locale]}
            </p>
            <Link
              href={quoteHref}
              className="group mt-8 inline-flex h-13 items-center justify-center gap-2 rounded-lg bg-brass px-8 text-[0.95rem] font-semibold text-ink transition-colors hover:bg-white"
            >
              {content.cta.button[locale]}
              <ArrowRightIcon
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
              />
            </Link>
          </div>

          <RelatedLinks
            locale={locale}
            heading={relatedHeading[locale]}
            links={content.related}
            className="mt-16"
            tone="invert"
          />
        </div>
      </section>
    </>
  );
}
