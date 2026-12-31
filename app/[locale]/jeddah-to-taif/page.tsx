import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRightIcon,
  CloudSunIcon,
  MapPinnedIcon,
  MessageCircleIcon,
  MountainIcon,
  ShieldAlertIcon,
  SunsetIcon,
} from "lucide-react";

import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { FarePanel } from "@/components/fares/fare-panel";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { PhotoBand } from "@/components/layout/photo-band";
import { RoadDivider } from "@/components/layout/road-divider";
import { DepartureBoard } from "@/components/jeddah/departure-board";
import { ClimateContrastBand } from "@/components/makkah/climate-contrast";
import { TaifDaylightBand } from "@/components/makkah/taif-daylight";
import { ClimbProfile } from "@/components/motion/climb-profile";
import { Reveal, RevealGroup } from "@/components/motion/reveal";
import { HelplineBand } from "@/components/shared/helpline-band";
import { jeddahHub } from "@/lib/content/jeddah/hub";
import { jeddahToTaif as content } from "@/lib/content/jeddah/taif-road";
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
}: PageProps<"/[locale]/jeddah-to-taif">): Promise<Metadata> {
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
  { name: jeddahHub.crumbLabel[locale], routeKey: "jeddah" },
  { name: content.crumbLabel[locale], routeKey: content.routeKey },
];

const relatedHeading = { en: "Related journeys", ar: "رحلات ذات صلة" };

const helplineCopy = {
  heading: {
    en: "Numbers worth having before the climb",
    ar: "أرقام يحسُن أن تكون معك قبل الصعود",
  },
  lead: {
    en: "An hour and a half of this journey is open plain and the last twenty minutes are a mountain road with few places to stop. Save these before you set off rather than looking for them on the Aqabat al-Kurr, where nobody should be relying on discovering what the coverage is like.",
    ar: "ساعة ونصف من هذه الرحلة سهل مفتوح، وآخر عشرين دقيقة طريق جبلي قليل المواضع التي يُتوقف فيها. فاحفظ هذه قبل الانطلاق لا أن تبحث عنها على عقبة الكر، حيث لا ينبغي لأحد أن يراهن على اكتشاف حال التغطية.",
  },
};

/**
 * Jeddah to Taif.
 *
 * Design concept — built around a question the other route pages never have
 * to ask. Every one of them starts somewhere singular: a Makkah hotel, a
 * Taif address, a Riyadh district. This one starts in a city people reach
 * four genuinely different ways, and the `departures` board therefore sits
 * directly under the overview, ahead of the fare panel, because what we need
 * from the reader is different in each case and the price is not.
 *
 * The elevation profile here carries four points rather than the escarpment
 * pair's three, and the extra one is the whole difference: this journey
 * begins at twelve metres. The chart is mostly a long flat run, which is
 * exactly what an hour and a half of coastal plain feels like before the
 * road stands up.
 *
 * The climate band is deliberately *not* the sibling pages' argument. From
 * Makkah the escarpment is worth ten degrees; from the coast it is worth
 * about four, and the thing people actually arrive talking about is the
 * humidity halving. Same component, third reading in each card, different
 * claim.
 *
 * The live band is daylight rather than prayer times. Both escarpment pages
 * already carry a prayer band and a third would be templating; the question
 * a reader leaving the coast has instead is whether they will be on the
 * mountain in the dark. See components/makkah/taif-daylight.tsx.
 *
 * The hero scrim runs along the reading direction rather than top to bottom,
 * so the sea stays visible beside the headline instead of being washed out
 * behind it. That is not the full-bleed wash on `/makkah-to-taif/` nor the
 * dark block and banner on `/taif-to-makkah/`, which is the point: three
 * pages about one escarpment should not open the same way three times.
 */
export default async function JeddahToTaifPage({
  params,
}: PageProps<"/[locale]/jeddah-to-taif">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const photo = image(content.imageKey);
  const highlandPhoto = image("taif-al-shafa");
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

      {/*
        The hero. The scrim runs along the reading direction, so the sea is
        still a sea on the far side of the headline rather than a dark
        texture behind it — this is the one page whose first fact is that the
        journey starts at the water.
      */}
      <section
        className="relative isolate overflow-hidden bg-ink"
        aria-labelledby="route-title"
      >
        <Image
          src={photo.src}
          alt={altText(photo, locale)}
          width={photo.width}
          height={photo.height}
          placeholder="blur"
          blurDataURL={photo.blurDataURL}
          priority
          sizes="100vw"
          className="ken-burns absolute inset-0 -z-20 size-full object-cover object-center"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-ink/45" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/80 to-ink/35 rtl:bg-gradient-to-l"
        />

        <div className="site-container pt-6">
          <Breadcrumbs locale={locale} crumbs={crumbs(locale)} tone="invert" />
        </div>

        <div className="site-container py-14 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-eyebrow text-brass">
              {content.hero.eyebrow[locale]}
            </p>
            <h1
              id="route-title"
              className="text-display mt-5 text-balance text-white"
            >
              {content.hero.h1[locale]}
            </h1>
            <p className="text-lead mt-6 text-pretty text-white/85">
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

      {/* Figures */}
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
                {stat.note ? (
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {stat.note[locale]}
                  </p>
                ) : null}
              </div>
            ))}
          </RevealGroup>
          <p className="-mt-3 pb-10 text-xs text-muted-foreground">
            {content.statsChecked[locale]}
          </p>
        </div>
      </section>

      <section
        className="section-y bg-background"
        aria-labelledby="route-overview"
      >
        <div className="site-container max-w-3xl">
          <Reveal>
            <h2 id="route-overview" className="text-h2 text-balance text-ink">
              {content.overview.heading[locale]}
            </h2>
            <div className="mt-6 flex flex-col gap-5">
              {content.overview.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.en}
                  className="text-body text-muted-foreground"
                >
                  {paragraph[locale]}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <RoadDivider />

      {/*
        The signature element, placed before the fare panel on purpose: the
        price is the same from all four starts, so the only thing a reader
        has to settle first is which of the four they are standing in.
      */}
      {content.departures ? (
        <section
          className="section-y bg-background"
          aria-labelledby="route-departures"
        >
          <div className="site-container">
            <Reveal className="max-w-2xl">
              <span
                aria-hidden
                className="grid size-11 place-items-center rounded-xl bg-palm-soft text-palm-deep"
              >
                <MapPinnedIcon className="size-5" />
              </span>
              <h2
                id="route-departures"
                className="text-h2 mt-5 text-balance text-ink"
              >
                {content.departures.heading[locale]}
              </h2>
              <p className="text-lead mt-4 text-pretty text-muted-foreground">
                {content.departures.lead[locale]}
              </p>
            </Reveal>

            <div className="mt-10">
              <DepartureBoard locale={locale} content={content.departures} />
            </div>

            <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-palm/25 bg-palm-soft/50 p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-3xl text-sm leading-relaxed text-palm-deep/90">
                {locale === "ar"
                  ? "أرسل نقطة الاستقبال ووجهتك في الطائف، ويعود إليك عرض سعر مكتوب للمركبة كاملة."
                  : "Send the pickup and the Taif address and a written price for the whole vehicle comes back."}
              </p>
              {whatsapp ? (
                <a
                  href={whatsapp}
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
      ) : null}

      {/* Published fare, straight from the owner's rate card */}
      <section
        className="dune-texture section-y bg-sand"
        aria-labelledby="route-fares"
      >
        <div className="site-container">
          <FarePanel
            locale={locale}
            rateKey="jeddahTaif"
            headingId="route-fares"
            from={locale === "ar" ? "جدة" : "Jeddah"}
            to={locale === "ar" ? "الطائف" : "Taif"}
            className="rounded-3xl border border-border bg-card p-7 lg:p-10"
          />
        </div>
      </section>

      {/* The climb, with a vehicle driving it */}
      {content.elevation ? (
        <section
          className="section-y bg-background"
          aria-labelledby="route-climb"
        >
          <div className="site-container">
            <Reveal className="max-w-2xl">
              <span
                aria-hidden
                className="grid size-11 place-items-center rounded-xl bg-palm-soft text-palm-deep"
              >
                <MountainIcon className="size-5" />
              </span>
              <h2 id="route-climb" className="text-h2 mt-5 text-balance text-ink">
                {content.elevation.heading[locale]}
              </h2>
              <p className="text-lead mt-4 text-pretty text-muted-foreground">
                {content.elevation.lead[locale]}
              </p>
            </Reveal>

            <ClimbProfile
              locale={locale}
              profile={content.elevation}
              className="mt-12"
            />
          </div>
        </section>
      ) : null}

      <RoadDivider />

      {/* Why anybody does this in July */}
      {content.climate ? (
        <section
          className="section-y bg-background"
          aria-labelledby="route-climate"
        >
          <div className="site-container">
            <Reveal className="max-w-2xl">
              <span
                aria-hidden
                className="grid size-11 place-items-center rounded-xl bg-palm-soft text-palm-deep"
              >
                <CloudSunIcon className="size-5" />
              </span>
              <h2
                id="route-climate"
                className="text-h2 mt-5 text-balance text-ink"
              >
                {content.climate.heading[locale]}
              </h2>
              <p className="text-lead mt-4 text-pretty text-muted-foreground">
                {content.climate.lead[locale]}
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <ClimateContrastBand locale={locale} content={content.climate} />
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* A breath: the destination, seen from the mountains it sits under */}
      {content.interlude ? (
        <PhotoBand
          locale={locale}
          imageKey={content.interlude.imageKey}
          align="center"
          height="short"
        >
          <p className="text-h2 text-balance text-white">
            {content.interlude.quote[locale]}
          </p>
          {content.interlude.support ? (
            <p className="mt-5 text-pretty text-sm leading-relaxed text-white/80">
              {content.interlude.support[locale]}
            </p>
          ) : null}
          {whatsapp ? (
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 text-sm font-semibold text-[#0b3d25] transition-colors hover:bg-[#1eb855]"
            >
              <MessageCircleIcon aria-hidden className="size-4 shrink-0" />
              {ui.bookOnWhatsapp[locale]}
            </a>
          ) : null}
        </PhotoBand>
      ) : null}

      <section
        className="dune-texture section-y bg-sand"
        aria-labelledby="route-stages"
      >
        <div className="site-container">
          <Reveal>
            <h2 id="route-stages" className="text-h2 text-balance text-ink">
              {content.stages.heading[locale]}
            </h2>
            <p className="text-lead mt-4 max-w-2xl text-pretty text-muted-foreground">
              {content.stages.lead[locale]}
            </p>
          </Reveal>

          <RevealGroup
            as="ol"
            role="list"
            className="mt-10 flex flex-col gap-4 lg:gap-5"
          >
            {content.stages.items.map((stage, index) => (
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
                <h3 className="text-h4 text-ink">{stage.name[locale]}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {stage.detail[locale]}
                </p>
              </li>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Today's light, worked out on the reader's own device */}
      {content.daylight ? (
        <section
          className="section-y bg-palm-soft/55"
          aria-labelledby="route-daylight"
        >
          <div className="site-container">
            <Reveal className="max-w-2xl">
              <span
                aria-hidden
                className="grid size-11 place-items-center rounded-xl bg-palm text-white"
              >
                <SunsetIcon className="size-5" />
              </span>
              <h2
                id="route-daylight"
                className="text-h2 mt-5 text-balance text-ink"
              >
                {content.daylight.heading[locale]}
              </h2>
              <p className="text-lead mt-4 text-pretty text-ink/75">
                {content.daylight.lead[locale]}
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <TaifDaylightBand locale={locale} />
            </Reveal>

            <p className="mt-7 max-w-3xl text-sm leading-relaxed text-ink/70">
              {content.daylight.footnote[locale]}
            </p>
          </div>
        </section>
      ) : null}

      {/* Both ends of the journey, with the highlands beside them */}
      <section className="section-y bg-background" aria-labelledby="route-ends">
        <div className="site-container">
          <h2 id="route-ends" className="sr-only">
            {locale === "ar" ? "طرفا الرحلة" : "Both ends of the journey"}
          </h2>
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
            <div className="flex flex-col gap-10">
              {[content.pickup, content.dropoff].map((block) => (
                <div key={block.heading.en}>
                  <h3 className="text-h3 text-ink">{block.heading[locale]}</h3>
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

            <Reveal as="figure" className="overflow-hidden rounded-3xl">
              <Image
                src={highlandPhoto.src}
                alt={altText(highlandPhoto, locale)}
                width={highlandPhoto.width}
                height={highlandPhoto.height}
                placeholder="blur"
                blurDataURL={highlandPhoto.blurDataURL}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-4/3 w-full object-cover"
              />
              <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
                {locale === "ar"
                  ? "مرتفعات الشفا فوق الطائف. وكثير من الإقامات الصيفية هناك لا في المدينة، ولها طرقها الجبلية الخاصة."
                  : "The Al Shafa highlands above Taif. Many summer stays are up there rather than in the city, and they have mountain roads of their own."}
              </figcaption>
            </Reveal>
          </div>
        </div>
      </section>

      <RoadDivider />

      <section
        className="section-y bg-background"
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
                  The entry restriction is the first item and is given its own
                  emphasis: on this page it is not one consideration among
                  four, it is the one that decides which road the journey is
                  planned on before anything else can be settled.
                */
                className={
                  index === 0
                    ? "rounded-2xl border border-brass/40 bg-brass/8 p-6 sm:col-span-2"
                    : ""
                }
              >
                <h3 className="text-h4 text-ink">{item.heading[locale]}</h3>
                {item.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.en}
                    className={
                      index === 0
                        ? "mt-3 text-sm leading-relaxed text-ink/80"
                        : "mt-3 text-sm leading-relaxed text-muted-foreground"
                    }
                  >
                    {paragraph[locale]}
                  </p>
                ))}
              </div>
            ))}
          </RevealGroup>

          <div className="mt-14 flex flex-col gap-5 rounded-2xl border border-palm/20 bg-palm-soft/50 p-7 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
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

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                href={href(locale, "getQuote")}
                className="group inline-flex h-11 items-center gap-2 rounded-lg bg-palm px-5 text-sm font-semibold text-white transition-colors hover:bg-palm-deep"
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
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#25D366] px-5 text-sm font-semibold text-[#0b3d25] transition-colors hover:bg-[#1eb855]"
                >
                  <MessageCircleIcon aria-hidden className="size-4 shrink-0" />
                  {ui.bookOnWhatsapp[locale]}
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* The numbers that are not ours */}
      <section
        className="dune-texture section-y bg-ink"
        aria-labelledby="route-helpline"
      >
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

      <section
        className="section-y bg-background"
        aria-label={relatedHeading[locale]}
      >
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
