import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRightIcon,
  MessageCircleIcon,
  MoonStarIcon,
  PlaneLandingIcon,
  XIcon,
} from "lucide-react";

import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { RoadHours } from "@/components/disruption/road-hours";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { RoadDivider } from "@/components/layout/road-divider";
import { HeroSentinel } from "@/components/layout/site-header";
import { Reveal, RevealGroup } from "@/components/motion/reveal";
import { HelplineBand } from "@/components/shared/helpline-band";
import { flightDisruption as content } from "@/lib/content/flight-disruption";
import { href } from "@/lib/i18n/routes";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { ui } from "@/lib/i18n/dictionary";
import { altText } from "@/lib/images";
import { image } from "@/lib/site-images";
import { pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/site";
import {
  clusterPageJsonLd,
  jsonLdScript,
  type Crumb,
} from "@/lib/structured-data";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/flight-cancellation-transfers">): Promise<Metadata> {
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
  {
    name: locale === "ar" ? "النقل من المطارات" : "Airport transfers",
    routeKey: "airportTransfers",
  },
  { name: content.crumbLabel[locale], routeKey: content.routeKey },
];

const relatedHeading = { en: "Related journeys", ar: "رحلات ذات صلة" };
const faqHeading = { en: "Questions travellers ask", ar: "أسئلة يسألها المسافرون" };

const helplineCopy = {
  heading: {
    en: "Numbers that matter more on a disrupted day",
    ar: "أرقام تزداد أهميةً في يوم مضطرب",
  },
  lead: {
    en: "A day that has already gone wrong is the wrong day to be looking things up. These are worth having on the phone before you set off, whoever ends up driving you.",
    ar: "اليوم الذي اختلّ أصلًا ليس يوم البحث عن الأرقام. وهذه يحسن أن تكون في هاتفك قبل الانطلاق، أيًّا كان من يقودك في النهاية.",
  },
};

/**
 * Flight cancellation transfers.
 *
 * Design concept — this is the only page on the site whose subject is a
 * number rather than a place, so it is the only one built around a chart.
 * `RoadHours` is the page: everything above it explains why hours are the
 * right question, and everything below it deals with what follows once the
 * reader has found their row.
 *
 * The section order is an argument, not a template. The scale comes before
 * the overnight section because the overnight question only exists for the
 * journeys past the threshold, and before the UAE section because a reader
 * coming in from Dubai needs to see their ten hours before reading that we
 * price the route. Price appears nowhere on this page at all — there is no
 * fare panel — because a traveller deciding whether to drive at 11pm is not
 * comparing figures yet, and a price block here would answer a question they
 * have not reached.
 *
 * Two sections invert the usual commercial instinct on purpose. The bands on
 * the scale tell readers when not to book, and "What we will not tell you"
 * is a list of four things this company does not know, set in ink so it
 * cannot be mistaken for small print. On a page written for people in a bad
 * hour, the only asset worth having is being believed.
 *
 * The hero follows the treatment the owner asked for in December 2026 — the
 * photograph behind the copy rather than beside or beneath it — with a
 * top-to-bottom wash rather than the side-weighted scrim on the Hofuf pages,
 * because this hero's copy runs wider and has no open half to spare.
 */
export default async function FlightCancellationPage({
  params,
}: PageProps<"/[locale]/flight-cancellation-transfers">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const photo = image(content.imageKey);
  const whatsapp = whatsappUrl(ui.whatsappPrefill[locale]);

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
              serviceName: content.title[locale],
              serviceDescription: content.seo.description[locale],
              faqEntries: content.faqs.map((faq) => ({
                question: faq.question[locale],
                answer: faq.answer[locale],
              })),
              // The service genuinely reaches into all six, and the inbound
              // UAE direction is the reason this page exists in the shape it
              // does. Saying "Saudi Arabia" alone would understate it.
              areaServed: ["SA", "AE", "BH", "QA", "KW", "JO"],
              // The scale, as data. Every row carries its own published
              // distance and driving time, so anything reading the graph —
              // an answer engine, a model, a rich result — gets the same
              // figures a reader sees rather than a paraphrase of them.
              extraGraph: [
                {
                  "@type": "ItemList",
                  name: content.scale.heading[locale],
                  description: content.scale.lead[locale],
                  numberOfItems: content.journeys.length,
                  itemListOrder: "https://schema.org/ItemListOrderAscending",
                  itemListElement: content.journeys.map((journey, index) => ({
                    "@type": "ListItem",
                    position: index + 1,
                    item: {
                      "@type": "Trip",
                      name: `${journey.from[locale]} — ${journey.to[locale]}`,
                      description: `${journey.distance[locale]} · ${journey.duration[locale]}`,
                      itinerary: [
                        { "@type": "Place", name: journey.from[locale] },
                        { "@type": "Place", name: journey.to[locale] },
                      ],
                    },
                  })),
                },
              ],
            }),
          ),
        }}
      />

      {/*
        The photograph as the ground, with a top-to-bottom wash rather than
        the side-weighted scrim used on the Hofuf pages: this hero's copy
        runs the full measure and leaves no open half to show through.
      */}
      <section
        className="relative isolate -mt-16 overflow-hidden bg-ink md:-mt-18"
        aria-labelledby="page-title"
      >
        <HeroSentinel />

        <Image
          src={photo.src}
          alt={altText(photo, locale)}
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          blurDataURL={photo.blurDataURL}
          className="ken-burns -z-20 object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/88 via-ink/82 to-ink"
        />

        <div className="site-container pt-24 md:pt-28">
          <Breadcrumbs locale={locale} crumbs={crumbs(locale)} tone="invert" />
        </div>

        <div className="site-container pt-8 pb-12 lg:pb-16">
          <p className="text-eyebrow text-brass">{content.eyebrow[locale]}</p>
          <h1
            id="page-title"
            className="text-display mt-5 max-w-4xl text-balance text-white"
          >
            {content.title[locale]}
          </h1>
          <p className="text-lead mt-6 max-w-3xl text-pretty text-white/80">
            {content.standfirst[locale]}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href={href(locale, "getQuote")}
              className="group inline-flex h-12 items-center gap-2 rounded-lg bg-brass px-6 text-sm font-semibold text-ink transition-colors hover:bg-brass-deep"
            >
              {content.primaryCta[locale]}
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

        <HeroQuote locale={locale} />
      </section>

      {/* ---- The four facts ------------------------------------------------ */}
      <section
        aria-label={content.title[locale]}
        className="dune-texture bg-sand-deep"
      >
        <div className="site-container">
          <RevealGroup
            as="dl"
            className="grid gap-x-8 gap-y-7 py-10 sm:grid-cols-2 lg:grid-cols-4"
          >
            {content.stats.map((stat) => (
              <div key={stat.label.en}>
                <dt className="text-eyebrow text-palm-deep">
                  {stat.label[locale]}
                </dt>
                <dd>
                  <p className="numeric text-h3 mt-2 text-ink">
                    {stat.value[locale]}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/70">
                    {stat.detail[locale]}
                  </p>
                </dd>
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ---- Why hours are the question ------------------------------------ */}
      <section className="section-y bg-background">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="text-h2 text-balance text-ink">
                {locale === "ar"
                  ? "ثلاث مشكلات، لا واحدة"
                  : "Three problems, not one"}
              </h2>
            </div>
            <div className="space-y-5 lg:col-span-7">
              {content.overview.map((paragraph) => (
                <Reveal key={paragraph.en.slice(0, 40)}>
                  <p className="leading-relaxed text-ink/80">
                    {paragraph[locale]}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <RoadDivider />

      {/* ---- The signature: the hours on the road -------------------------- */}
      <section className="section-y bg-sand/40">
        <div className="site-container">
          <RoadHours locale={locale} />
        </div>
      </section>

      {/* ---- Breaking the journey overnight -------------------------------- */}
      <section className="section-y bg-background">
        <div className="site-container">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2.5 text-eyebrow text-palm-deep">
              <MoonStarIcon aria-hidden className="size-4 shrink-0" />
              {locale === "ar" ? "الرحلات الطويلة" : "The long ones"}
            </p>
            <h2 className="text-h2 mt-4 text-balance text-ink">
              {content.overnight.heading[locale]}
            </h2>
            <p className="text-lead mt-5 text-pretty text-muted-foreground">
              {content.overnight.lead[locale]}
            </p>
          </div>

          <RevealGroup
            as="ol"
            className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-ink/10 md:grid-cols-3"
          >
            {content.overnight.points.map((point, index) => (
              <li key={point.heading.en} className="bg-card p-7">
                <p
                  aria-hidden
                  className="numeric text-sm font-semibold text-brass-deep"
                >
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-base font-semibold text-ink">
                  {point.heading[locale]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/75">
                  {point.body[locale]}
                </p>
              </li>
            ))}
          </RevealGroup>

          <Reveal>
            <p className="mt-8 max-w-3xl rounded-xl bg-palm-soft/50 p-6 text-sm leading-relaxed text-ink">
              {content.overnight.boundary[locale]}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---- Inbound from the UAE ------------------------------------------ */}
      <section className="section-y dune-texture bg-sand-deep">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2.5 text-eyebrow text-palm-deep">
                <PlaneLandingIcon aria-hidden className="size-4 shrink-0" />
                {locale === "ar" ? "الاتجاه الداخل" : "The inbound direction"}
              </p>
              <h2 className="text-h2 mt-4 text-balance text-ink">
                {content.inbound.heading[locale]}
              </h2>
              <p className="mt-5 leading-relaxed text-ink/80">
                {content.inbound.lead[locale]}
              </p>

              {whatsapp ? (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex h-12 items-center gap-2 rounded-lg bg-[#25D366] px-6 text-sm font-semibold text-[#0b3d25] transition-colors hover:bg-[#1eb855]"
                >
                  <MessageCircleIcon aria-hidden className="size-4 shrink-0" />
                  {ui.bookOnWhatsapp[locale]}
                </a>
              ) : null}
            </div>

            <div className="lg:col-span-7">
              <RevealGroup as="ul" className="space-y-4">
                {content.inbound.legs.map((leg) => (
                  <li
                    key={leg.label.en}
                    className="lift rounded-2xl bg-card p-6 ring-1 ring-ink/8"
                  >
                    <h3 className="text-base font-semibold text-ink">
                      {leg.routeKey ? (
                        <Link
                          href={href(locale, leg.routeKey)}
                          className="underline decoration-brass/60 underline-offset-4 transition-colors hover:text-palm-deep"
                        >
                          {leg.label[locale]}
                        </Link>
                      ) : (
                        leg.label[locale]
                      )}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/75">
                      {leg.detail[locale]}
                    </p>
                  </li>
                ))}
              </RevealGroup>

              <Reveal>
                <p className="mt-6 rounded-xl bg-brass/12 p-6 text-sm leading-relaxed text-ink">
                  {content.inbound.boundary[locale]}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ---- What to put in the enquiry ------------------------------------ */}
      <section className="section-y bg-background">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 className="text-h2 text-balance text-ink">
              {content.enquiry.heading[locale]}
            </h2>
            <p className="text-lead mt-5 text-pretty text-muted-foreground">
              {content.enquiry.lead[locale]}
            </p>
          </div>

          <RevealGroup
            as="dl"
            className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2"
          >
            {content.enquiry.items.map((item) => (
              <div key={item.heading.en} className="border-s-2 border-palm/30 ps-5">
                <dt className="text-base font-semibold text-ink">
                  {item.heading[locale]}
                </dt>
                <dd className="mt-2.5 text-sm leading-relaxed text-ink/75">
                  {item.body[locale]}
                </dd>
              </div>
            ))}
          </RevealGroup>

          <Reveal>
            <div className="mt-11 flex flex-col gap-5 rounded-2xl bg-sand-deep p-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-2xl text-sm leading-relaxed text-ink/80">
                {content.enquiry.note[locale]}
              </p>
              <Link
                href={href(locale, "getQuote")}
                className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-palm px-6 text-sm font-semibold text-white transition-colors hover:bg-palm-deep"
              >
                {content.primaryCta[locale]}
                <ArrowRightIcon
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- What we will not tell you -------------------------------------
        Set in ink so it cannot be read as small print. A page written for
        people in a bad hour is believed or it is nothing, and the fastest
        way to be believed is to publish the four things you do not know.
      */}
      <section className="section-y bg-ink text-white">
        <div className="site-container">
          <h2 className="text-h2 max-w-3xl text-balance text-white">
            {content.limits.heading[locale]}
          </h2>

          <RevealGroup
            as="ul"
            className="mt-11 grid gap-x-12 gap-y-9 sm:grid-cols-2"
          >
            {content.limits.items.map((item) => (
              <li key={item.heading.en} className="flex items-start gap-4">
                <XIcon
                  aria-hidden
                  className="mt-1 size-4 shrink-0 text-brass"
                />
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {item.heading[locale]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {item.body[locale]}
                  </p>
                </div>
              </li>
            ))}
          </RevealGroup>

          <div className="mt-14">
            <HelplineBand
              locale={locale}
              heading={helplineCopy.heading}
              lead={helplineCopy.lead}
              tone="dark"
            />
          </div>
        </div>
      </section>

      {/* ---- FAQ ------------------------------------------------------------ */}
      <section className="section-y bg-sand/40">
        <div className="site-container">
          <ClusterFaqList
            locale={locale}
            heading={faqHeading[locale]}
            headingId="page-faq"
            faqs={content.faqs}
            layout="split"
          />
        </div>
      </section>

      {/* ---- Close ---------------------------------------------------------- */}
      <section className="section-y bg-brass/15">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-h2 text-balance text-ink">
              {content.cta.heading[locale]}
            </h2>
            <p className="mt-5 text-pretty leading-relaxed text-ink/75">
              {content.cta.body[locale]}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={href(locale, "getQuote")}
                className="group inline-flex h-12 items-center gap-2 rounded-lg bg-palm px-6 text-sm font-semibold text-white transition-colors hover:bg-palm-deep"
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
        </div>
      </section>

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
