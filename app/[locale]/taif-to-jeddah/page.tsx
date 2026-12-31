import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRightIcon,
  CloudSunIcon,
  InfoIcon,
  MessageCircleIcon,
  MountainIcon,
  ShieldAlertIcon,
  TimerResetIcon,
} from "lucide-react";

import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { FarePanel } from "@/components/fares/fare-panel";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { PhotoBand } from "@/components/layout/photo-band";
import { RoadDivider } from "@/components/layout/road-divider";
import { ClimateContrastBand } from "@/components/makkah/climate-contrast";
import { ReversePlanner } from "@/components/makkah/reverse-planner";
import { ClimbProfile } from "@/components/motion/climb-profile";
import { Reveal, RevealGroup } from "@/components/motion/reveal";
import { HelplineBand } from "@/components/shared/helpline-band";
import { taif as taifHub } from "@/lib/content/makkah-region/taif";
import { taifToJeddah as content } from "@/lib/content/makkah-region/jeddah-road";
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
}: PageProps<"/[locale]/taif-to-jeddah">): Promise<Metadata> {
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
    en: "If the morning goes wrong on the mountain",
    ar: "إن ساء الصباح على الجبل",
  },
  lead: {
    en: "The riskiest twenty minutes of this journey are also the first twenty, on a mountain road with few places to stop and a flight at the far end. Save these before you set off; the Aqabat al-Kurr is not where anybody should be finding out what the coverage is like.",
    ar: "أخطر عشرين دقيقة في هذه الرحلة هي أول عشرين، على طريق جبلي قليل المواضع التي يُتوقف فيها ورحلةٌ في الطرف البعيد. فاحفظ هذه قبل الانطلاق، فعقبة الكر ليست المكان الذي يكتشف فيه أحد حال التغطية.",
  },
};

/**
 * Taif to Jeddah.
 *
 * Design concept — the page is built backwards, because the journey is. The
 * other three pages on this escarpment are all planned forwards from a
 * pickup; nobody drives down to Jeddah for its own sake, so this one is
 * organised around the hour at the far end. The signature element is
 * therefore a tool rather than a statement: the reader types the hour they
 * have to be there and it names the hour the car leaves. The boundary — we
 * subtract the drive and refuse to guess at check-in — is rendered beside
 * the answer in brass, not in grey underneath it.
 *
 * The hero is light. Every other page on this escarpment opens on ink, and
 * by the fourth one that had stopped being a house style and started being
 * a rut. A sand ground with the photograph as a panel beside the copy is a
 * layout the site already supports — HeroQuote is built to survive either —
 * and the dark band arrives later, at the helpline, where it belongs.
 *
 * The figures strip under it inverts to ink for the same reason: on a light
 * hero the usual sand-deep strip would disappear into the section above it.
 *
 * The elevation profile is the uphill page's four points in reverse, which
 * is a genuinely different shape rather than the same chart twice: a small
 * climb, then everything falls away, then an hour and a half of flat. The
 * climate band is likewise the same component read the other way, with its
 * own advice, because descending into humidity with a flight to catch is
 * not the same problem as climbing out of it with a week ahead.
 */
export default async function TaifToJeddahPage({
  params,
}: PageProps<"/[locale]/taif-to-jeddah">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const photo = image(content.imageKey);
  const highlandPhoto = image("taif-al-shafa");
  const cityPhoto = image("jeddah-albalad");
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
        A light hero, and the only one on this escarpment. The photograph is
        a panel beside the copy rather than a wash behind it, so it can be a
        photograph of somewhere rather than a texture.
      */}
      <section
        className="dune-texture bg-sand-deep"
        aria-labelledby="route-title"
      >
        <div className="site-container pt-6">
          <Breadcrumbs locale={locale} crumbs={crumbs(locale)} />
        </div>

        <div className="site-container py-12 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
            <div>
              <p className="text-eyebrow text-palm-deep">
                {content.hero.eyebrow[locale]}
              </p>
              <h1
                id="route-title"
                className="text-display mt-5 text-balance text-ink"
              >
                {content.hero.h1[locale]}
              </h1>
              <p className="text-lead mt-6 text-pretty text-muted-foreground">
                {content.hero.lead[locale]}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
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

            <figure className="overflow-hidden rounded-3xl">
              <Image
                src={photo.src}
                alt={altText(photo, locale)}
                width={photo.width}
                height={photo.height}
                placeholder="blur"
                blurDataURL={photo.blurDataURL}
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="ken-burns aspect-4/3 w-full object-cover lg:aspect-5/4"
              />
            </figure>
          </div>
        </div>

        <HeroQuote locale={locale} />
      </section>

      {/*
        Figures, inverted. On a light hero the usual sand-deep strip would
        read as more of the same section rather than as the end of it.
      */}
      <section
        aria-label={content.hero.h1[locale]}
        className="dune-texture bg-ink"
      >
        <div className="site-container">
          <RevealGroup
            as="dl"
            className="grid gap-x-8 gap-y-7 py-10 sm:grid-cols-2 lg:grid-cols-4"
          >
            {content.stats.map((stat) => (
              <div key={stat.label.en}>
                <dt className="text-eyebrow text-brass">
                  {stat.label[locale]}
                </dt>
                <dd className="numeric mt-2 font-heading text-2xl text-white">
                  {stat.value[locale]}
                </dd>
                {stat.note ? (
                  <p className="mt-2 text-xs leading-relaxed text-white/65">
                    {stat.note[locale]}
                  </p>
                ) : null}
              </div>
            ))}
          </RevealGroup>
          <p className="-mt-3 pb-10 text-xs text-white/55">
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
        The signature element, and the page's whole argument: the sum the
        reader came to do. Placed before the fare panel because the hour
        decides whether the journey works at all; the price does not.
      */}
      {content.reversePlan ? (
        <section
          className="section-y bg-background"
          aria-labelledby="route-plan"
        >
          <div className="site-container">
            <Reveal className="max-w-2xl">
              <span
                aria-hidden
                className="grid size-11 place-items-center rounded-xl bg-palm-soft text-palm-deep"
              >
                <TimerResetIcon className="size-5 rtl:-scale-x-100" />
              </span>
              <h2 id="route-plan" className="text-h2 mt-5 text-balance text-ink">
                {content.reversePlan.heading[locale]}
              </h2>
              <p className="text-lead mt-4 text-pretty text-muted-foreground">
                {content.reversePlan.lead[locale]}
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <ReversePlanner locale={locale} />
            </Reveal>

            {/*
              The boundary sits beside the answer, in brass, not in grey
              underneath it. It is the most important sentence in this
              section: the tool stops where our knowledge stops.
            */}
            <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-brass/40 bg-brass/8 p-6 sm:flex-row sm:items-start">
              <InfoIcon
                aria-hidden
                className="mt-0.5 size-5 shrink-0 text-brass-deep"
              />
              <p className="max-w-3xl text-sm leading-relaxed text-ink/85">
                {content.reversePlan.boundary[locale]}
              </p>
            </div>

            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {content.reversePlan.footnote[locale]}
            </p>

            <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-palm/25 bg-palm-soft/50 p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-3xl text-sm leading-relaxed text-palm-deep/90">
                {locale === "ar"
                  ? "أرسل رقم الرحلة بدل الساعة، ونحسب وقت الانطلاق معك ونصارحك إن بدا الهامش ضيقًا."
                  : "Send the flight number instead of an hour and we will work the departure out with you — and say so if the margin looks thin."}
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
            from={locale === "ar" ? "الطائف" : "Taif"}
            to={locale === "ar" ? "جدة" : "Jeddah"}
            className="rounded-3xl border border-border bg-card p-7 lg:p-10"
          />
        </div>
      </section>

      {/* The descent, with a vehicle driving it */}
      {content.elevation ? (
        <section
          className="section-y bg-background"
          aria-labelledby="route-descent"
        >
          <div className="site-container">
            <Reveal className="max-w-2xl">
              <span
                aria-hidden
                className="grid size-11 place-items-center rounded-xl bg-palm-soft text-palm-deep"
              >
                <MountainIcon className="size-5" />
              </span>
              <h2
                id="route-descent"
                className="text-h2 mt-5 text-balance text-ink"
              >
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

      {/* The twenty minutes everything hinges on, full width */}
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

      {/* What the descent does to the air */}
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

      <RoadDivider />

      {/*
        Both ends, with a photograph of each. The uphill page puts one image
        beside this block; here there are two, because the whole point of
        the section is that the two ends of this road are not alike.
      */}
      <section className="section-y bg-background" aria-labelledby="route-ends">
        <div className="site-container">
          <h2 id="route-ends" className="sr-only">
            {locale === "ar" ? "طرفا الرحلة" : "Both ends of the journey"}
          </h2>

          <RevealGroup className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            {[
              { block: content.pickup, photo: highlandPhoto },
              { block: content.dropoff, photo: cityPhoto },
            ].map(({ block, photo: endPhoto }) => (
              <div key={block.heading.en}>
                <figure className="overflow-hidden rounded-3xl">
                  <Image
                    src={endPhoto.src}
                    alt={altText(endPhoto, locale)}
                    width={endPhoto.width}
                    height={endPhoto.height}
                    placeholder="blur"
                    blurDataURL={endPhoto.blurDataURL}
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="aspect-16/10 w-full object-cover"
                  />
                </figure>
                <h3 className="text-h3 mt-7 text-ink">
                  {block.heading[locale]}
                </h3>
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
                  The entry restriction leads again, as it does on the uphill
                  page, but here it carries a timing consequence as well as a
                  routing one — which is why it keeps its own emphasis rather
                  than sitting as one of four.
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

          <div className="mt-14 flex flex-col gap-5 rounded-2xl border border-palm/20 bg-palm-soft/60 p-7 lg:flex-row lg:items-end lg:justify-between">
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
