import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, MessageCircleIcon, ShieldAlertIcon } from "lucide-react";

import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { DirectionPrice } from "@/components/cross-border/direction-price";
import { FarePanel } from "@/components/fares/fare-panel";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { HeroSentinel } from "@/components/layout/site-header";
import { RoadDivider } from "@/components/layout/road-divider";
import { Reveal, RevealGroup } from "@/components/motion/reveal";
import { DisruptionBand } from "@/components/shared/disruption-band";
import { HelplineBand } from "@/components/shared/helpline-band";
import type { DubaiRoadPage } from "@/lib/content/cross-border/dammam-dubai";
import type { Locale } from "@/lib/i18n/config";
import { ui } from "@/lib/i18n/dictionary";
import { href } from "@/lib/i18n/routes";
import { altText } from "@/lib/images";
import { image } from "@/lib/site-images";
import { whatsappUrl } from "@/lib/site";
import type { Crumb } from "@/lib/structured-data";

/**
 * The body both Dammam ⇄ Dubai pages render.
 *
 * ## Why one component for two pages
 *
 * These two pages describe the same 850 km of the same road and differ in
 * three things: which way you are facing, which figure is yours, and which
 * end is photographed. Everything structural is identical. Writing the
 * markup twice would guarantee that one of them eventually gained a section
 * the other lacked, and on a pair whose entire subject is "these two
 * directions are priced differently", an accidental structural difference
 * would read as a deliberate one.
 *
 * The content differs completely — two separate objects in
 * `lib/content/cross-border/dammam-dubai.ts`, with their own prose, stats,
 * stages and FAQs. This is a shared shape, not shared writing, exactly as
 * `airport-page.tsx` is for the regional airports.
 *
 * ## The signature element
 *
 * `DirectionPrice` sits above the fare panel rather than below it, because
 * on this road the first thing a reader needs is not what it costs but that
 * it costs two different things. The fare panel then does its ordinary job
 * for the direction they are actually on.
 *
 * ## The hero scrim
 *
 * Side-weighted and mirrored for Arabic, like the Hofuf pages — heavy where
 * the words sit, thin over the open half of the frame, so the photograph
 * still reads as a photograph. Both pages use a Saudi image because the
 * project holds no photograph of Dubai or the Emirates, and captioning a
 * generic skyline as a city it is not would be the single dishonest thing on
 * a pair of pages built around refusing to guess.
 */
const helplineCopy = {
  heading: {
    en: "Numbers that are not ours",
    ar: "أرقام ليست لنا",
  },
  lead: {
    en: "A long cross-border day is the kind of day on which you want the official number rather than ours. These are the Saudi ones, published by the bodies that run them, and our driver is not a substitute for any of them.",
    ar: "اليوم الطويل العابر للحدود هو اليوم الذي تريد فيه الرقم الرسمي لا رقمنا. وهذه هي الأرقام السعودية، تنشرها الجهات التي تديرها، وسائقنا ليس بديلًا عن أي منها.",
  },
};

const relatedHeading = {
  en: "Where to go next",
  ar: "إلى أين بعد ذلك",
};

export function DubaiRoadPageBody({
  locale,
  content,
  crumbs,
  direction,
}: {
  locale: Locale;
  content: DubaiRoadPage;
  crumbs: Crumb[];
  /** Which of the two rate-card rows this page is. */
  direction: "outbound" | "inbound";
}) {
  const photo = image(content.imageKey);
  const whatsapp = whatsappUrl(ui.whatsappPrefill[locale]);
  const ends = content.crumbLabel[locale].split(locale === "ar" ? " إلى " : " to ");
  const from = ends[0] ?? content.crumbLabel[locale];
  const to = ends[1] ?? content.crumbLabel[locale];

  return (
    <>
      <section
        className="relative isolate -mt-16 overflow-hidden bg-ink md:-mt-18"
        aria-labelledby="route-title"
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
          className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/94 via-ink/78 to-ink/40 rtl:bg-gradient-to-l"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-ink to-transparent"
        />

        <div className="site-container pt-24 md:pt-28">
          <Breadcrumbs locale={locale} crumbs={crumbs} tone="invert" />
        </div>

        <div className="site-container pt-8 pb-12 lg:pb-16">
          <div className="max-w-3xl">
            <p className="text-eyebrow text-brass">
              {content.hero.eyebrow[locale]}
            </p>
            <h1
              id="route-title"
              className="text-display mt-5 text-balance text-white"
            >
              {content.hero.h1[locale]}
            </h1>
            <p className="text-lead mt-6 max-w-2xl text-pretty text-white/80">
              {content.hero.lead[locale]}
            </p>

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
        </div>

        <HeroQuote locale={locale} />
      </section>

      <section
        aria-label={content.hero.h1[locale]}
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
                <dd className="numeric mt-2 font-heading text-2xl text-ink">
                  {stat.value[locale]}
                </dd>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {stat.detail[locale]}
                </p>
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section-y bg-background" aria-labelledby="route-overview">
        <div className="site-container max-w-3xl">
          <Reveal>
            <h2 id="route-overview" className="sr-only">
              {locale === "ar" ? "عن هذه الرحلة" : "About this journey"}
            </h2>
            <div className="flex flex-col gap-5">
              {content.overview.map((paragraph) => (
                <p key={paragraph.en} className="text-body text-muted-foreground">
                  {paragraph[locale]}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <RoadDivider />

      {/*
        The signature element, and deliberately ahead of the fare panel: the
        reader's first question on this road is not "how much" but "why are
        there two answers".
      */}
      <section className="section-y bg-background">
        <div className="site-container">
          {/* DirectionPrice renders the section's own h2 from DIRECTIONS. */}
          <DirectionPrice locale={locale} current={direction} />
        </div>
      </section>

      <section
        className="dune-texture section-y bg-sand"
        aria-labelledby="route-fares"
      >
        <div className="site-container">
          <FarePanel
            locale={locale}
            rateKey={content.rateKey}
            headingId="route-fares"
            from={from}
            to={to}
            className="rounded-3xl border border-border bg-card p-7 lg:p-10"
          />
        </div>
      </section>

      <section className="section-y bg-background" aria-labelledby="route-stages">
        <div className="site-container">
          <Reveal>
            <h2 id="route-stages" className="text-h2 text-balance text-ink">
              {content.road.heading[locale]}
            </h2>
            <p className="text-lead mt-4 max-w-2xl text-pretty text-muted-foreground">
              {content.road.lead[locale]}
            </p>
          </Reveal>

          <RevealGroup
            as="ol"
            role="list"
            className="mt-10 flex flex-col gap-4 lg:gap-5"
          >
            {content.road.stages.map((stage, index) => (
              <li
                key={stage.name.en}
                className="lift grid gap-3 rounded-xl bg-card p-5 ring-1 ring-ink/8 sm:grid-cols-[auto_minmax(0,16rem)_minmax(0,1fr)] sm:items-baseline sm:gap-6"
              >
                <span
                  aria-hidden
                  className="numeric font-heading text-2xl text-brass-deep"
                >
                  {(index + 1).toLocaleString("en-US")}
                </span>
                <h3 className="text-h4 text-ink">
                  {stage.routeKey ? (
                    <Link
                      href={href(locale, stage.routeKey)}
                      className="underline decoration-brass/60 underline-offset-4 transition-colors hover:text-palm-deep"
                    >
                      {stage.name[locale]}
                    </Link>
                  ) : (
                    stage.name[locale]
                  )}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {stage.detail[locale]}
                </p>
              </li>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section
        className="dune-texture section-y bg-sand"
        aria-labelledby="route-practical"
      >
        <div className="site-container">
          <Reveal>
            <h2 id="route-practical" className="text-h2 text-balance text-ink">
              {content.practical.heading[locale]}
            </h2>
          </Reveal>

          <RevealGroup className="mt-8 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {content.practical.items.map((item, index) => (
              <div
                key={item.heading.en}
                /*
                  Entry leads and keeps its own emphasis. It is the one thing
                  on the page we cannot arrange and the one thing a reader
                  most often assumes we can.
                */
                className={
                  index === 0
                    ? "rounded-2xl border border-brass/40 bg-brass/8 p-6 sm:col-span-2"
                    : ""
                }
              >
                <h3 className="text-h4 text-ink">{item.heading[locale]}</h3>
                <p
                  className={
                    index === 0
                      ? "mt-3 text-sm leading-relaxed text-ink/80"
                      : "mt-3 text-sm leading-relaxed text-muted-foreground"
                  }
                >
                  {item.body[locale]}
                </p>
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/*
        The disrupted traveller. On a Gulf road page this is not a bolt-on:
        a cancelled seat is one of the three reasons anyone drives eight
        hours, and the inbound page says so in its first paragraph.
      */}
      <section className="section-y bg-background" aria-label={disruptionLabel[locale]}>
        <div className="site-container">
          <DisruptionBand locale={locale} />
        </div>
      </section>

      <section className="dune-texture section-y bg-ink" aria-labelledby="route-helpline">
        <div className="site-container">
          <span
            aria-hidden
            className="mb-5 grid size-11 place-items-center rounded-xl bg-white/10 text-brass"
          >
            <ShieldAlertIcon className="size-5" />
          </span>
          <div id="route-helpline">
            <HelplineBand
              locale={locale}
              heading={helplineCopy.heading}
              lead={helplineCopy.lead}
              tone="dark"
            />
          </div>
        </div>
      </section>

      <section className="section-y bg-background" aria-labelledby="route-faq">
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
              <h2 id="route-cta" className="text-h2 text-balance text-ink">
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

const disruptionLabel = {
  en: "If your flight has been cancelled",
  ar: "إن أُلغيت رحلتك",
};
