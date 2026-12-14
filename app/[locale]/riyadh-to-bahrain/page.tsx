import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRightIcon, ArrowUpRightIcon, CarFrontIcon } from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { FarePanel } from "@/components/fares/fare-panel";
import { riyadhToBahrain as content } from "@/lib/content/cross-border/riyadh-bahrain";
import { lowestFare, rates } from "@/lib/content/long-haul/fares";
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
}: PageProps<"/[locale]/riyadh-to-bahrain">): Promise<Metadata> {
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

const relatedHeading = { en: "Where this road also goes", ar: "إلى أين يمضي هذا الطريق أيضًا" };

/**
 * Riyadh to Bahrain.
 *
 * ## The design idea — the land runs out
 *
 * Every other cross-border page here argues with a device borrowed from its
 * own road: a clock on the Dammam causeway run, a scaled two-leg bar on the
 * Dammam–Kuwait corridor, an arrivals board coming the other way. This one
 * has a fact none of them has — about twenty-five kilometres of the journey
 * are not on land — and the page is built to let a reader see it rather than
 * be told it.
 *
 * So the spine is a single proportional band, `approach`, with one segment
 * drawn as water, and a marker that travels it. Because the legs are sized
 * by their real kilometres, the car is on the Saudi road for nine tenths of
 * every pass and over the sea for a blink. Nobody has to read a number for
 * that to land.
 *
 * Two other things are deliberately unlike the neighbouring pages:
 *
 * - **A portrait hero.** The only one on the site. The photograph is taken
 *   from the car on the causeway, looking along the roadway, and it wants
 *   height rather than width — so the hero is a split, image beside copy,
 *   instead of the wide bands the other crossings use.
 * - **No milestone rail.** The Eastern Province leg is already documented at
 *   `/riyadh-to-al-khobar/` and repeating its towns here would be two pages
 *   competing for one query. The band links out instead.
 *
 * ## Entity markup
 *
 * `areaServed` names both countries, since a service that ends in Manama is
 * not served only in Saudi Arabia. The published floor is emitted as an
 * `Offer` with `minPrice` and never a fixed `price` — every figure on the
 * rate card is a starting price. `extraGraph` carries the places the prose
 * names, so copy, markup and links agree on the same entities.
 */
export default async function RiyadhToBahrainPage({
  params,
}: PageProps<"/[locale]/riyadh-to-bahrain">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const ar = locale === "ar";
  const hero = image(content.heroImageKey);
  const city = image(content.cityImageKey);
  const way = image(content.wayImageKey);

  const cheapest = lowestFare(rates[content.rateKey]);

  const quoteHref = `${href(locale, "getQuote")}?pickup=${encodeURIComponent(
    ar ? "الرياض" : "Riyadh",
  )}&dropoff=${encodeURIComponent(ar ? "المنامة، البحرين" : "Manama, Bahrain")}`;

  // The band is laid out from the real distances, so the drawing cannot
  // disagree with the figures printed under it.
  const totalKm = content.approach.legs.reduce((sum, leg) => sum + leg.km, 0);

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
    areaServed: ["Saudi Arabia", "Bahrain"],
    ...(cheapest !== null ? { offers: { minPrice: cheapest, currency: "SAR" } } : {}),
    extraGraph: [
      place("Riyadh", "SA"),
      place("Al Khobar", "SA"),
      place("Dammam", "SA"),
      place("King Khalid International Airport", "SA"),
      place(
        "King Fahd Causeway",
        "SA",
        "The road causeway across the Gulf between Saudi Arabia and Bahrain, and Bahrain's only land link.",
      ),
      place("Manama", "BH"),
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />

      {/* ---- Hero: a split, with the only portrait photograph on the site - */}
      <section className="bg-sand" aria-labelledby="rb-title">
        <div className="site-container pt-10 lg:pt-14">
          <Breadcrumbs locale={locale} crumbs={crumbs(locale)} />

          <div className="mt-8 grid items-center gap-10 pb-12 lg:grid-cols-12 lg:gap-16 lg:pb-20">
            <div className="lg:col-span-7">
              <p className="text-eyebrow text-palm">{content.hero.eyebrow[locale]}</p>
              <h1
                id="rb-title"
                className="text-display mt-4 text-balance text-ink"
              >
                {content.hero.h1[locale]}
              </h1>
              <p className="text-lead mt-6 max-w-xl text-pretty text-muted-foreground">
                {content.hero.lead[locale]}
              </p>

              <dl className="mt-10 grid max-w-xl grid-cols-3 gap-x-6 border-t border-ink/10 pt-6">
                {content.hero.figures.map((figure) => (
                  <div key={figure.label.en}>
                    <dt className="sr-only">{figure.label[locale]}</dt>
                    <dd className="numeric font-heading text-xl text-palm-deep sm:text-2xl">
                      {figure.value[locale]}
                    </dd>
                    <p className="mt-1.5 text-xs leading-snug text-muted-foreground">
                      {figure.label[locale]}
                    </p>
                  </div>
                ))}
              </dl>

              <Link
                href={quoteHref}
                className="group mt-9 inline-flex h-12 items-center gap-2 rounded-lg bg-palm px-6 text-sm font-semibold text-white transition-colors hover:bg-palm-deep"
              >
                {content.cta.button[locale]}
                <ArrowRightIcon
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                />
              </Link>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-4/5 w-full max-w-sm overflow-hidden rounded-3xl shadow-xl ring-1 ring-ink/10 lg:max-w-none">
                <Image
                  src={hero.src}
                  alt={altText(hero, locale)}
                  width={hero.width}
                  height={hero.height}
                  placeholder="blur"
                  blurDataURL={hero.blurDataURL}
                  priority
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="size-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
        <HeroQuote locale={locale} />
      </section>

      {/* ---- The signature band: the journey drawn to scale -------------- */}
      <section className="section-y bg-background" aria-labelledby="rb-approach">
        <div className="site-container">
          <h2 id="rb-approach" className="text-h2 max-w-2xl text-balance text-ink">
            {content.approach.heading[locale]}
          </h2>
          <p className="text-lead mt-5 max-w-2xl text-pretty text-muted-foreground">
            {content.approach.lead[locale]}
          </p>

          <div className="mt-12">
            {/* The track. Decorative: every value is written out in the list
                below, so nothing here is the only place a fact appears. */}
            <div aria-hidden className="relative">
              <div className="flex h-3 w-full overflow-hidden rounded-full">
                {content.approach.legs.map((leg) => (
                  <div
                    key={leg.name.en}
                    style={{ flexGrow: leg.km }}
                    className={
                      leg.surface === "sea"
                        ? "bg-brass"
                        : "bg-palm/35 odd:bg-palm/55"
                    }
                  />
                ))}
              </div>

              {/* The marker that walks the track. Parks at the start if the
                  browser will not interpolate a logical inset. */}
              <div className="journey-car absolute -top-2.5 size-8 -translate-x-1/2 rtl:translate-x-1/2">
                <span className="flex size-8 items-center justify-center rounded-full bg-ink text-white shadow-md">
                  <CarFrontIcon className="size-4" />
                </span>
              </div>
            </div>

            <ol
              role="list"
              className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-3"
            >
              {content.approach.legs.map((leg) => (
                <li key={leg.name.en}>
                  <p
                    className={`numeric text-xs font-semibold tracking-[0.14em] uppercase ${
                      leg.surface === "sea" ? "text-brass-deep" : "text-palm"
                    }`}
                  >
                    {leg.km} {ar ? "كم" : "km"}
                    <span className="ms-2 text-muted-foreground">
                      {Math.round((leg.km / totalKm) * 100)}%
                    </span>
                  </p>
                  <h3 className="text-h4 mt-2 text-ink">{leg.name[locale]}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {leg.detail[locale]}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-12 max-w-3xl rounded-2xl border border-brass/25 bg-brass/10 p-7">
              <p className="text-body text-ink">
                {content.approach.arithmetic[locale]}
              </p>
            </div>

            <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted-foreground">
              {content.approach.footnote[locale]}
            </p>
          </div>
        </div>
      </section>

      {/* ---- The published fare ----------------------------------------- */}
      <section className="section-y bg-sand" aria-labelledby="rb-fares">
        <div className="site-container">
          <FarePanel
            locale={locale}
            rateKey={content.rateKey}
            headingId="rb-fares"
            from={ar ? "الرياض" : "Riyadh"}
            to={ar ? "المنامة" : "Manama"}
            className="rounded-3xl border border-border bg-card p-7 lg:p-10"
          />

          <div className="mt-10 max-w-3xl">
            <h2 className="text-h3 text-ink">{content.vehicle.heading[locale]}</h2>
            {content.vehicle.paragraphs.map((paragraph) => (
              <p
                key={paragraph.en}
                className="mt-4 text-sm leading-relaxed text-muted-foreground"
              >
                {paragraph[locale]}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ---- What the drive is like, beside the Eastern Province --------- */}
      <section className="section-y bg-background" aria-labelledby="rb-drive">
        <div className="site-container">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2 id="rb-drive" className="text-h2 text-balance text-ink">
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
                  ? "الخبر، حيث ينتهي الجزء البري من الرحلة."
                  : "Al Khobar, where the land part of the journey ends."}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ---- Both ends --------------------------------------------------- */}
      <section className="section-y bg-sand" aria-labelledby="rb-addresses">
        <div className="site-container">
          <h2 id="rb-addresses" className="text-h2 max-w-2xl text-balance text-ink">
            {content.addresses.heading[locale]}
          </h2>
          <p className="text-lead mt-5 max-w-2xl text-pretty text-muted-foreground">
            {content.addresses.lead[locale]}
          </p>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {[content.addresses.pickup, content.addresses.dropoff].map((block) => (
              <div
                key={block.heading.en}
                className="rounded-2xl bg-card p-7 ring-1 ring-ink/8"
              >
                <h3 className="text-h3 text-ink">{block.heading[locale]}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {block.body[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- The crossing ------------------------------------------------ */}
      <section className="section-y bg-background" aria-labelledby="rb-border">
        <div className="site-container max-w-3xl">
          <h2 id="rb-border" className="text-h2 text-balance text-ink">
            {content.border.heading[locale]}
          </h2>
          <div className="mt-6 flex flex-col gap-5">
            {content.border.paragraphs.map((paragraph) => (
              <p key={paragraph.en} className="text-body text-muted-foreground">
                {paragraph[locale]}
              </p>
            ))}
          </div>

          <Link
            href={href(locale, content.border.guideRouteKey)}
            className="group mt-8 flex items-start gap-4 rounded-2xl border border-palm/25 bg-palm-soft/45 p-6 transition-colors hover:bg-palm-soft/70"
          >
            <span className="text-sm leading-relaxed text-palm-deep">
              {content.border.guideNote[locale]}
            </span>
            <ArrowUpRightIcon
              aria-hidden
              className="mt-0.5 size-5 shrink-0 text-palm transition-transform group-hover:-translate-y-0.5 rtl:-scale-x-100"
            />
          </Link>
        </div>
      </section>

      {/* ---- FAQs -------------------------------------------------------- */}
      <section className="section-y bg-sand" aria-labelledby="rb-faq">
        <div className="site-container">
          <ClusterFaqList
            locale={locale}
            heading={content.faqHeading[locale]}
            headingId="rb-faq"
            faqs={content.faqs}
            layout="split"
          />
        </div>
      </section>

      {/* ---- Arrival, and where else this road goes ---------------------- */}
      <section className="bg-background" aria-labelledby="rb-cta">
        <div className="site-container py-16 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <figure className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl ring-1 ring-ink/10">
                <Image
                  src={city.src}
                  alt={altText(city, locale)}
                  width={city.width}
                  height={city.height}
                  placeholder="blur"
                  blurDataURL={city.blurDataURL}
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="aspect-16/10 size-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-muted-foreground">
                {ar ? "المنامة، في آخر الجسر." : "Manama, at the far end of the causeway."}
              </figcaption>
            </figure>

            <div className="lg:col-span-7">
              <p className="text-eyebrow text-palm">{content.cta.eyebrow[locale]}</p>
              <h2 id="rb-cta" className="text-h2 mt-4 text-balance text-ink">
                {content.cta.heading[locale]}
              </h2>
              <p className="text-lead mt-5 text-pretty text-muted-foreground">
                {content.cta.body[locale]}
              </p>
              <Link
                href={quoteHref}
                className="group mt-8 inline-flex h-13 items-center justify-center gap-2 rounded-lg bg-palm px-8 text-[0.95rem] font-semibold text-white transition-colors hover:bg-palm-deep"
              >
                {content.cta.button[locale]}
                <ArrowRightIcon
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                />
              </Link>
            </div>
          </div>

          <RelatedLinks
            locale={locale}
            heading={relatedHeading[locale]}
            links={content.related}
            className="mt-16"
          />
        </div>
      </section>
    </>
  );
}
