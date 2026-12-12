import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  FileTextIcon,
  MessageCircleIcon,
} from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { VehicleRateCards } from "@/components/fares/vehicle-rate-cards";
import { bahrainToDammam as content } from "@/lib/content/cross-border/bahrain-dammam";
import { lowestFare, rates } from "@/lib/content/long-haul/fares";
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
}: PageProps<"/[locale]/bahrain-to-dammam">): Promise<Metadata> {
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
 * Renders a paragraph whose first clause is wrapped in `**`.
 *
 * The three "what changes" paragraphs each open with the claim and then
 * argue it, so the claim is set in the ink colour and the rest drops back.
 * Done here rather than with a markdown dependency: it is one pattern, at
 * the start of a string, and pulling in a parser to find it would be the
 * larger cost.
 */
function LeadInParagraph({ text }: { text: string }) {
  // `[\s\S]` rather than the `s` flag: the project's TS target predates it.
  const m = /^\*\*(.+?)\*\*\s*([\s\S]*)$/.exec(text);
  if (!m) return <p className="leading-relaxed text-ink/75">{text}</p>;
  return (
    <p className="leading-relaxed text-ink/75">
      <strong className="font-semibold text-ink">{m[1]}</strong> {m[2]}
    </p>
  );
}

/**
 * Bahrain to Dammam.
 *
 * ## The design idea — an arrivals board
 *
 * The outbound page is organised around a clock, because on that leg the
 * only real variable is time. This one is organised around a **board**,
 * because on this leg the real variable is destination: the causeway is the
 * first fifth of the day and Dammam is frequently a waypoint, not the end.
 *
 * So the spine is a dark, ruled arrivals board listing where the car
 * actually ends up — Dammam, DMM, Al Khobar, Jubail, Al Ahsa, Riyadh — each
 * row linking to that place's own page. Nothing on the outbound page looks
 * like it, and the two cannot be mistaken for one template.
 *
 * Other deliberate inversions of the outbound page:
 *
 * - The hero is **light and split**, copy beside a framed photograph with
 *   the price on it, against the outbound page's dark full-bleed band.
 * - The vehicles get **photographs and per-category prices** here, where
 *   the outbound page uses the ruled `FarePanel` list.
 * - The border band is **ink**, not palm.
 *
 * ## Entity markup
 *
 * `areaServed` names both countries rather than defaulting to Saudi Arabia
 * alone, which is simply wrong on a page about leaving Bahrain. The
 * published starting fare is emitted as an `Offer` carrying `minPrice`
 * rather than `price`, because the card's figures are starting prices and
 * marking one as fixed would be a false claim in machine-readable form.
 * The places the page names are emitted as `Place` entities so prose,
 * markup and internal links all point at the same things.
 */
export default async function BahrainToDammamPage({
  params,
}: PageProps<"/[locale]/bahrain-to-dammam">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const ar = locale === "ar";
  const hero = image(content.heroImageKey);
  const band = image(content.bandImageKey);
  const rate = rates[content.rateKey];
  const cheapest = lowestFare(rate);

  const waGeneral = whatsappUrl(
    ar
      ? "السلام عليكم، أرغب في عرض سعر لرحلة خاصة من البحرين إلى الدمام."
      : "Hello, I would like a quote for a private transfer from Bahrain to Dammam.",
  );

  const quoteHref = `${href(locale, "getQuote")}?pickup=${encodeURIComponent(
    ar ? "المنامة، البحرين" : "Manama, Bahrain",
  )}&dropoff=${encodeURIComponent(ar ? "الدمام" : "Dammam")}`;

  const place = (name: string, country: string) => ({
    "@type": "Place",
    name,
    address: { "@type": "PostalAddress", addressCountry: country },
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
    areaServed: ["Bahrain", "Saudi Arabia"],
    ...(cheapest !== null ? { offers: { minPrice: cheapest, currency: "SAR" } } : {}),
    extraGraph: [
      {
        "@type": "Place",
        name: "King Fahd Causeway",
        description:
          "The only land link between Saudi Arabia and Bahrain, about 25 km of road across the Gulf.",
      },
      place("Manama", "BH"),
      place("Bahrain International Airport", "BH"),
      place("Dammam", "SA"),
      place("King Fahd International Airport", "SA"),
      place("Al Khobar", "SA"),
      place("Jubail", "SA"),
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />

      {/* ---- Hero: light and split, against the outbound page's dark band -

          No `HeroSentinel` and no negative top margin, deliberately. The
          sentinel is the opt-in for a *dark* hero: it makes the header
          transparent with white nav links, which on sand are unreadable.
          A light hero therefore starts below a solid header, exactly as the
          other light-hero pages do. */}
      <section className="bg-sand" aria-labelledby="bd-title">
        <div className="site-container pt-10 lg:pt-14">
          <Breadcrumbs locale={locale} crumbs={crumbs(locale)} />

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className="text-eyebrow text-brass-deep">
                {content.hero.eyebrow[locale]}
              </p>
              <h1 id="bd-title" className="text-display mt-4 text-balance text-ink">
                {content.hero.h1[locale]}
              </h1>
              <p className="text-lead mt-6 text-pretty text-ink/75">
                {content.hero.lead[locale]}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href={quoteHref}
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-palm px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90"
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

            {/* The photograph is a framed card beside the copy, not a
                full-bleed background, so the price can sit on it legibly. */}
            <div className="lg:col-span-5">
              <div className="relative aspect-4/5 overflow-hidden rounded-3xl sm:aspect-3/2 lg:aspect-4/5">
                <Image
                  src={hero.src}
                  alt={altText(hero, locale)}
                  fill
                  priority
                  sizes="(min-width: 1024px) 28rem, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent"
                />
                {cheapest !== null ? (
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="numeric font-heading text-3xl text-brass">
                      {ar
                        ? `من ${cheapest.toLocaleString("en-US")} ريال`
                        : `From ${cheapest.toLocaleString("en-US")} SAR`}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                      {content.hero.priceNote[locale]}
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          {/* Figures as a plain ruled strip, light — the outbound page puts
              the equivalent on dark. */}
          <dl className="mt-12 grid gap-x-10 gap-y-6 border-t border-ink/15 pt-8 sm:grid-cols-3">
            {content.hero.figures.map((figure) => (
              <div key={figure.label.en}>
                <dt className="text-xs uppercase tracking-wide text-ink/55">
                  {figure.label[locale]}
                </dt>
                <dd className="numeric mt-1.5 font-heading text-2xl text-palm-deep">
                  {figure.value[locale]}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <HeroQuote locale={locale} className="mt-14" />
      </section>

      {/* ---- What changes travelling this way ---------------------------- */}
      <section className="section-y bg-background">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="text-h2 text-balance text-ink">
                {content.direction.heading[locale]}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink/80">
                {content.direction.lead[locale]}
              </p>
            </div>
            <div className="space-y-6 lg:col-span-7">
              {content.direction.paragraphs.map((p) => (
                <LeadInParagraph key={p.en} text={p[locale]} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---- The arrivals board: this page's signature ------------------- */}
      <section className="section-y bg-ink text-white" aria-labelledby="onward">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 id="onward" className="text-h2 text-balance">
              {content.onward.heading[locale]}
            </h2>
            <p className="text-lead mt-5 text-pretty text-white/75">
              {content.onward.lead[locale]}
            </p>
          </div>

          <ol className="mt-12 border-t border-white/15">
            {content.onward.items.map((item, index) => {
              const row = (
                <>
                  <div className="flex items-baseline gap-4 md:col-span-4">
                    <span className="numeric font-heading text-sm text-brass/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-heading text-xl text-white">
                        {item.name[locale]}
                      </h3>
                      <p className="numeric mt-1 text-xs uppercase tracking-wide text-brass">
                        {item.meta[locale]}
                      </p>
                    </div>
                  </div>
                  <p className="leading-relaxed text-white/75 md:col-span-7">
                    {item.body[locale]}
                  </p>
                  <div className="md:col-span-1 md:text-end">
                    {item.routeKey ? (
                      <ArrowUpRightIcon
                        aria-hidden
                        className="inline size-5 text-brass transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                      />
                    ) : null}
                  </div>
                </>
              );

              return (
                <li key={item.name.en} className="border-b border-white/15">
                  {item.routeKey ? (
                    <Link
                      href={href(locale, item.routeKey)}
                      className="group grid gap-4 py-7 transition-colors hover:bg-white/5 md:grid-cols-12 md:items-start md:gap-8"
                    >
                      {row}
                    </Link>
                  ) : (
                    <div className="grid gap-4 py-7 md:grid-cols-12 md:items-start md:gap-8">
                      {row}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>

          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-white/65">
            {content.onward.footnote[locale]}
          </p>
        </div>
      </section>

      {/* ---- Vehicles, with photographs and this route's prices ---------- */}
      <section className="section-y bg-sand" aria-labelledby="route-vehicles">
        <div className="site-container">
          <VehicleRateCards
            locale={locale}
            rateKey={content.rateKey}
            headingId="route-vehicles"
            from={ar ? "البحرين" : "Bahrain"}
            to={ar ? "الدمام" : "Dammam"}
          />
        </div>
      </section>

      {/* ---- Pickup in Bahrain ------------------------------------------- */}
      <section className="section-y bg-background">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="text-h2 text-balance text-ink">
                {content.pickup.heading[locale]}
              </h2>
            </div>
            <div className="space-y-5 lg:col-span-7">
              {content.pickup.paragraphs.map((p) => (
                <p key={p.en} className="text-lg leading-relaxed text-ink/80">
                  {p[locale]}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---- The crossing ------------------------------------------------ */}
      <section className="relative isolate overflow-hidden bg-ink py-18 text-white lg:py-22">
        <Image
          src={band.src}
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          className="-z-20 object-cover opacity-20"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/70"
        />
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 className="text-h2 text-balance">
              {content.border.heading[locale]}
            </h2>
            <div className="mt-6 space-y-5">
              {content.border.paragraphs.map((p) => (
                <p key={p.en} className="leading-relaxed text-white/85">
                  {p[locale]}
                </p>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-white/10 p-6">
              <p className="flex items-start gap-3 text-sm leading-relaxed text-white/85">
                <FileTextIcon
                  aria-hidden
                  className="mt-0.5 size-5 shrink-0 text-brass"
                />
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
      <section className="section-y border-t border-border bg-sand">
        <div className="site-container">
          <div className="max-w-3xl">
            <p className="text-eyebrow text-brass-deep">
              {content.cta.eyebrow[locale]}
            </p>
            <h2 className="text-h2 mt-4 text-balance text-ink">
              {content.cta.heading[locale]}
            </h2>
            <p className="text-lead mt-5 text-pretty text-ink/75">
              {content.cta.body[locale]}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={quoteHref}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-palm px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90"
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
