import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRightIcon,
  CloudSunIcon,
  MessageCircleIcon,
  MoonStarIcon,
  MountainIcon,
  RouteIcon,
  ShieldAlertIcon,
} from "lucide-react";

import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { FarePanel } from "@/components/fares/fare-panel";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { PhotoBand } from "@/components/layout/photo-band";
import { RoadDivider } from "@/components/layout/road-divider";
import { ClimateContrastBand } from "@/components/makkah/climate-contrast";
import { ClimbProfile } from "@/components/motion/climb-profile";
import { Reveal, RevealGroup } from "@/components/motion/reveal";
import { TaifPrayerBoard } from "@/components/makkah/escarpment-bands";
import { HelplineBand } from "@/components/shared/helpline-band";
import { makkah as makkahHub } from "@/lib/content/makkah-region/makkah";
import { makkahToTaif as content } from "@/lib/content/makkah-region/taif-road";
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
}: PageProps<"/[locale]/makkah-to-taif">): Promise<Metadata> {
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
  { name: makkahHub.crumbLabel[locale], routeKey: "makkah" },
  { name: content.crumbLabel[locale], routeKey: content.routeKey },
];

const relatedHeading = { en: "Related journeys", ar: "رحلات ذات صلة" };

const helplineCopy = {
  heading: { en: "If something goes wrong on the mountain", ar: "إن حدث طارئ على الجبل" },
  lead: {
    en: "A mountain road with few places to stop is the one journey on this site where these numbers earn a section of their own. Save them before you set off; mobile coverage on the Aqabat al-Kurr is not something anybody should be relying on discovering.",
    ar: "طريق جبلي قليل المواضع التي يُتوقف فيها هو الرحلة الوحيدة في هذا الموقع التي تستحق فيها هذه الأرقام قسمًا مستقلًا. فاحفظها قبل الانطلاق، فتغطية الشبكة على عقبة الكر ليست مما ينبغي لأحد أن يراهن على اكتشافه.",
  },
};

/**
 * Makkah to Taif.
 *
 * Design concept — built around a fork in the road. The other short routes on
 * this site answer "how far"; this one answers "which way", because the two
 * roads up are not interchangeable: Al Hada bans trucks and large buses at
 * every time of year and closes to everything in fog, so the vehicle and the
 * weather decide the route before anyone expresses a preference. The
 * `routeChoice` block therefore sits directly under the overview, ahead of
 * the fare panel, because it is the thing that determines what is being
 * priced.
 *
 * The climate band is second, and is the commercial argument: a ten-degree
 * difference by day is why this journey exists at all.
 *
 * The hero is full-bleed, with the photograph behind the headline. That is
 * deliberately not the split hero on `/madinah-to-alula/` nor the dark text
 * block on the return page, so the three do not read as one template. The
 * photograph is the Al Hada road itself, which for once *is* the journey
 * rather than the destination — the one case on this site where a road
 * photograph is the honest hero image.
 *
 * `/taif-to-makkah/` carries no `routeChoice` and this page carries no
 * prayer-arrival table. The type in lib/content/riyadh/types.ts enforces one
 * signature element per page so the pair cannot quietly converge.
 */
export default async function MakkahToTaifPage({
  params,
}: PageProps<"/[locale]/makkah-to-taif">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const photo = image(content.imageKey);
  const roadPhoto = image("taif-al-hada-climb");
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

      {/* Full-bleed hero — the road itself behind the headline */}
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
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/92 via-ink/78 to-ink/95"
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
        The climb, with a vehicle driving it. Placed between the overview and
        the choice of road because it is the fact both of them rest on: a
        reader who has seen 277 metres become 2,177 understands without being
        told why one of the two roads shuts in cloud.
      */}
      {content.elevation ? (
        <section className="section-y bg-background" aria-labelledby="route-climb">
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

      {/*
        The signature element, above the fare panel: which road a journey
        takes is what the quotation is priced and timed on, so the reader
        should meet it before they meet a number.
      */}
      {content.routeChoice ? (
        <section
          className="dune-texture section-y bg-sand"
          aria-labelledby="route-choice"
        >
          <div className="site-container">
            <Reveal className="max-w-2xl">
              <span
                aria-hidden
                className="grid size-11 place-items-center rounded-xl bg-palm-soft text-palm-deep"
              >
                <RouteIcon className="size-5" />
              </span>
              <h2
                id="route-choice"
                className="text-h2 mt-5 text-balance text-ink"
              >
                {content.routeChoice.heading[locale]}
              </h2>
              <p className="text-lead mt-4 text-pretty text-muted-foreground">
                {content.routeChoice.lead[locale]}
              </p>
            </Reveal>

            <RevealGroup className="mt-10 grid gap-5 lg:grid-cols-2">
              {content.routeChoice.options.map((option, index) => (
                <div
                  key={option.name.en}
                  className={
                    index === 0
                      ? "lift flex flex-col overflow-hidden rounded-2xl border-2 border-palm/35 bg-card"
                      : "lift flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
                  }
                >
                  {/*
                    Only the first card carries a photograph, and only
                    because one exists of that road. There is no honest
                    photograph of Al Sail in the library, and an unrelated
                    mountain picture captioned as it would be a lie told in
                    the one place a reader cannot check.
                  */}
                  {index === 0 ? (
                    <div className="relative aspect-21/9 w-full">
                      <Image
                        src={roadPhoto.src}
                        alt={altText(roadPhoto, locale)}
                        width={roadPhoto.width}
                        height={roadPhoto.height}
                        placeholder="blur"
                        blurDataURL={roadPhoto.blurDataURL}
                        sizes="(min-width: 1024px) 45vw, 100vw"
                        className="size-full object-cover"
                      />
                    </div>
                  ) : null}

                  {/*
                    The second card has no photograph, so on a wide screen
                    it would otherwise sit at the top of a stretched cell
                    with a hand's width of nothing beneath it. Centring its
                    content in the space the first card's image creates
                    reads as a deliberate pair rather than as a card that
                    failed to load something.
                  */}
                  <div
                    className={
                      index === 0
                        ? "flex flex-1 flex-col p-7"
                        : "flex flex-1 flex-col justify-center p-7"
                    }
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-h4 text-ink">{option.name[locale]}</h3>
                      {index === 0 ? (
                        <span className="shrink-0 rounded-full bg-palm px-2.5 py-1 text-[0.6875rem] font-semibold text-white">
                          {locale === "ar" ? "الافتراضي" : "Our default"}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {option.via[locale]}
                    </p>

                    <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-4 border-y border-ink/10 py-4">
                      <div>
                        <dt className="text-eyebrow text-palm">
                          {locale === "ar" ? "المسافة" : "Distance"}
                        </dt>
                        <dd className="numeric mt-1 font-heading text-lg text-ink">
                          {option.distance[locale]}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-eyebrow text-palm">
                          {locale === "ar" ? "الزمن" : "Driving time"}
                        </dt>
                        <dd className="numeric mt-1 font-heading text-lg text-ink">
                          {option.duration[locale]}
                        </dd>
                      </div>
                    </dl>

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {option.note[locale]}
                    </p>
                  </div>
                </div>
              ))}
            </RevealGroup>

            <div className="mt-7 flex flex-col gap-5 rounded-2xl border border-brass/35 bg-brass/8 p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-3xl text-sm leading-relaxed text-ink/80">
                {content.routeChoice.footnote[locale]}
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
        className="section-y bg-background"
        aria-labelledby="route-fares"
      >
        <div className="site-container">
          <FarePanel
            locale={locale}
            rateKey="makkahTaif"
            headingId="route-fares"
            from={locale === "ar" ? "مكة المكرمة" : "Makkah"}
            to={locale === "ar" ? "الطائف" : "Taif"}
            className="rounded-3xl border border-border bg-card p-7 lg:p-10"
          />
        </div>
      </section>

      {/* The reason for the journey, as numbers */}
      {content.climate ? (
        <section
          className="dune-texture section-y bg-sand"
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

      {/*
        A breath between the numbers and the stage-by-stage account: the road
        itself, full width, with the one line that the photograph needs.
      */}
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

      <section className="section-y bg-background" aria-labelledby="route-stages">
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
            className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3"
          >
            {content.stages.items.map((stage, index) => (
              <li
                key={stage.name.en}
                className="lift rounded-xl bg-sand p-5 ring-1 ring-ink/8"
              >
                <p className="numeric text-xs font-semibold tracking-[0.14em] text-palm uppercase">
                  {locale === "ar" ? "المرحلة" : "Stage"}{" "}
                  {(index + 1).toLocaleString("en-US")}
                </p>
                <h3 className="text-h4 mt-2 text-ink">{stage.name[locale]}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {stage.detail[locale]}
                </p>
              </li>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Pickup and drop-off, with the highlands photograph beside them */}
      <section
        className="dune-texture section-y bg-sand"
        aria-labelledby="route-ends"
      >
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
                  ? "مرتفعات الشفا فوق الطائف — كثير من الإقامات الصيفية هناك لا في المدينة نفسها."
                  : "The Al Shafa highlands above Taif — many summer stays are up there rather than in the city itself."}
              </figcaption>
            </Reveal>
          </div>
        </div>
      </section>

      <section
        className="section-y bg-background"
        aria-labelledby="route-practical"
      >
        <div className="site-container">
          <h2 id="route-practical" className="text-h2 text-balance text-ink">
            {content.practical.heading[locale]}
          </h2>
          <RevealGroup className="mt-8 grid gap-x-10 gap-y-9 sm:grid-cols-2">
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
          </RevealGroup>

          <RoadDivider className="mt-14 px-0" />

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

      {/* Today's times at the top of the road */}
      {content.prayerBoard ? (
        <section
          className="dune-texture section-y bg-sand"
          aria-labelledby="route-prayer"
        >
          <div className="site-container">
            <Reveal className="max-w-2xl">
              <span
                aria-hidden
                className="grid size-11 place-items-center rounded-xl bg-palm-soft text-palm-deep"
              >
                <MoonStarIcon className="size-5" />
              </span>
              <h2
                id="route-prayer"
                className="text-h2 mt-5 text-balance text-ink"
              >
                {content.prayerBoard.heading[locale]}
              </h2>
              <p className="text-lead mt-4 text-pretty text-muted-foreground">
                {content.prayerBoard.lead[locale]}
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <TaifPrayerBoard locale={locale} />
            </Reveal>

            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {content.prayerBoard.footnote[locale]}
            </p>
          </div>
        </section>
      ) : null}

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
