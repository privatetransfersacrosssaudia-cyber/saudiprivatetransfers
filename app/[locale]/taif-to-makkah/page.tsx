import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRightIcon,
  CloudSunIcon,
  MessageCircleIcon,
  MountainIcon,
  ShieldAlertIcon,
  TimerIcon,
} from "lucide-react";

import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { FarePanel } from "@/components/fares/fare-panel";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { PhotoBand } from "@/components/layout/photo-band";
import { RoadDivider } from "@/components/layout/road-divider";
import { ClimateContrastBand } from "@/components/makkah/climate-contrast";
import { MakkahArrivalTable } from "@/components/makkah/escarpment-bands";
import { ClimbProfile } from "@/components/motion/climb-profile";
import { Reveal, RevealGroup } from "@/components/motion/reveal";
import { HelplineBand } from "@/components/shared/helpline-band";
import { taifToMakkah as content } from "@/lib/content/makkah-region/makkah-road";
import { taif as taifHub } from "@/lib/content/makkah-region/taif";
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
}: PageProps<"/[locale]/taif-to-makkah">): Promise<Metadata> {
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
  { name: taifHub.crumbLabel[locale], routeKey: "taif" },
  { name: content.crumbLabel[locale], routeKey: content.routeKey },
];

const relatedHeading = { en: "Related journeys", ar: "رحلات ذات صلة" };

const helplineCopy = {
  heading: {
    en: "The numbers to have before you set off",
    ar: "الأرقام التي تحفظها قبل الانطلاق",
  },
  lead: {
    en: "Most of this journey is a mountain descent, often begun before dawn, with long stretches where stopping is not sensible and nobody is nearby. Two minutes saving these costs nothing and is the only preparation this road really asks for.",
    ar: "جلّ هذه الرحلة نزول جبلي يبدأ قبل الفجر غالبًا، وفيه امتدادات طويلة لا يحسن الوقوف فيها ولا أحد قريب. وحفظها في دقيقتين لا يكلف شيئًا، وهو الاستعداد الوحيد الذي يطلبه هذا الطريق حقًّا.",
  },
};

/**
 * Taif to Makkah.
 *
 * Design concept — built around a departure time. See the header of
 * lib/content/makkah-region/makkah-road.ts for why this direction is a
 * different page rather than the same one reversed.
 *
 * The live arrival table sits directly under the overview and above the fare
 * panel, on the darkest background on the page, because it is the page's
 * argument: a reader who comes here wanting to pray Fajr at the Haram should
 * get the hour to leave before they get anything else.
 *
 * The hero is a dark text block with a wide photograph banded beneath it —
 * not the full-bleed hero on `/makkah-to-taif/` and not the split hero on
 * `/madinah-to-alula/`. The photograph is the same road from the opposite
 * aspect, looking down the switchbacks toward the plain, which is what this
 * direction actually looks like.
 *
 * The Makkah entry restriction is stated in the stat band, in a named
 * section, and in an FAQ, and in each place it is attributed to the
 * authorities rather than presented as a policy of ours. Madinah's rule is
 * named as separate every time, because generalising one to the other is the
 * single most likely way a reader of this page could be misled.
 */
export default async function TaifToMakkahPage({
  params,
}: PageProps<"/[locale]/taif-to-makkah">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const photo = image(content.imageKey);
  const haramPhoto = image("dest-makkah");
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

      {/* Hero — dark text block, then the road banded beneath it */}
      <section className="bg-ink" aria-labelledby="route-title">
        <div className="site-container pt-6">
          <Breadcrumbs locale={locale} crumbs={crumbs(locale)} tone="invert" />
        </div>

        <div className="site-container py-14 lg:py-18">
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

        <figure className="relative overflow-hidden">
          <Image
            src={photo.src}
            alt={altText(photo, locale)}
            width={photo.width}
            height={photo.height}
            placeholder="blur"
            blurDataURL={photo.blurDataURL}
            priority
            sizes="100vw"
            className="drift aspect-21/9 w-full object-cover sm:aspect-3/1"
          />
        </figure>

        <HeroQuote locale={locale} className="pt-12 lg:pt-16" />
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
        The same profile as the uphill page, driven the other way. It belongs
        here rather than lower down because the arrival-time argument that
        follows only makes sense once the reader has seen that the first part
        of a drive "down" to Makkah is a climb.
      */}
      {content.elevation ? (
        <section className="section-y bg-background" aria-labelledby="route-descent">
          <div className="site-container">
            <Reveal className="max-w-2xl">
              <span
                aria-hidden
                className="grid size-11 place-items-center rounded-xl bg-palm-soft text-palm-deep"
              >
                <MountainIcon className="size-5" />
              </span>
              <h2 id="route-descent" className="text-h2 mt-5 text-balance text-ink">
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
        The signature element, placed high and on the page's strongest
        background because it is the page's argument. Computed on the
        reader's device — see components/makkah/escarpment-bands.
      */}
      {content.prayerArrival ? (
        <section
          className="section-y bg-palm-soft/60"
          aria-labelledby="route-arrival"
        >
          <div className="site-container">
            <Reveal className="max-w-2xl">
              <span
                aria-hidden
                className="grid size-11 place-items-center rounded-xl bg-palm text-white"
              >
                <TimerIcon className="size-5" />
              </span>
              <h2
                id="route-arrival"
                className="text-h2 mt-5 text-balance text-ink"
              >
                {content.prayerArrival.heading[locale]}
              </h2>
              <p className="text-lead mt-4 text-pretty text-ink/75">
                {content.prayerArrival.lead[locale]}
              </p>
            </Reveal>

            <Reveal className="mt-10 rounded-3xl bg-card p-6 ring-1 ring-ink/8 lg:p-9">
              <MakkahArrivalTable locale={locale} />
            </Reveal>

            <p className="mt-7 max-w-3xl text-sm leading-relaxed text-ink/70">
              {content.prayerArrival.footnote[locale]}
            </p>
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
            from={locale === "ar" ? "الطائف" : "Taif"}
            to={locale === "ar" ? "مكة المكرمة" : "Makkah"}
            className="rounded-3xl border border-border bg-card p-7 lg:p-10"
          />
        </div>
      </section>

      {/* What the descent does to the air */}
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

      <section
        className="section-y bg-background"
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
                className="lift grid gap-3 rounded-xl bg-sand p-5 ring-1 ring-ink/8 sm:grid-cols-[auto_minmax(0,16rem)_minmax(0,1fr)] sm:items-baseline sm:gap-6"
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

      {/*
        The orbital photograph, full width rather than boxed: it is the only
        image on the site that contains the whole journey, and a rounded
        rectangle was the wrong frame for it. Its orientation note moved into
        the band's supporting line — see the content file.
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

      {/* Pickup and drop-off, with the Haram photograph beside them */}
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
                src={haramPhoto.src}
                alt={altText(haramPhoto, locale)}
                width={haramPhoto.width}
                height={haramPhoto.height}
                placeholder="blur"
                blurDataURL={haramPhoto.blurDataURL}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-4/3 w-full object-cover"
              />
              <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
                {locale === "ar"
                  ? "المسجد الحرام. وحركة السير في محيطه تتبع جدول الصلاة، وهي أقل أجزاء هذه الرحلة قابلية للتنبؤ."
                  : "The Great Mosque. Traffic in the streets around it follows the prayer timetable, and it is the least predictable part of this journey."}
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
            {content.practical.items.map((item, index) => (
              <div
                key={item.heading.en}
                /*
                  The entry restriction is the first item and is given its
                  own emphasis: on this page it is not one consideration
                  among four, it is the one that decides whether the journey
                  can be made at all.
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
