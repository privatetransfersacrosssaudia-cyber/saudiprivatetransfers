import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRightIcon,
  MessageCircleIcon,
  ShieldAlertIcon,
  SunriseIcon,
} from "lucide-react";

import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { DayReturnShape } from "@/components/eastern/day-return";
import { FarePanel } from "@/components/fares/fare-panel";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { HeroSentinel } from "@/components/layout/site-header";
import { PhotoBand } from "@/components/layout/photo-band";
import { RoadDivider } from "@/components/layout/road-divider";
import { Reveal, RevealGroup } from "@/components/motion/reveal";
import { HelplineBand } from "@/components/shared/helpline-band";
import { dammam as dammamHub } from "@/lib/content/eastern-province/dammam";
import { dammamToHofuf as content } from "@/lib/content/eastern-province/hofuf-road";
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
}: PageProps<"/[locale]/dammam-to-hofuf">): Promise<Metadata> {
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
  { name: dammamHub.crumbLabel[locale], routeKey: "dammam" },
  { name: content.crumbLabel[locale], routeKey: content.routeKey },
];

const relatedHeading = { en: "Related journeys", ar: "رحلات ذات صلة" };

const helplineCopy = {
  heading: {
    en: "Worth saving before you set off",
    ar: "ما يحسُن حفظه قبل الانطلاق",
  },
  lead: {
    en: "A short drive is still a drive, and the middle of this one is open country away from the coast. These are the numbers to have on the phone rather than to look for when you need them.",
    ar: "الرحلة القصيرة رحلة على كل حال، ووسط هذه أرض مفتوحة بعيدة عن الساحل. وهذه أرقام تكون في هاتفك لا أرقام تبحث عنها حين تحتاجها.",
  },
};

/**
 * Dammam to Hofuf.
 *
 * Design concept — the unit of this page is a day, not a drive. An hour and
 * three quarters each way makes the out-and-back the normal booking, so the
 * signature element is that shape: two fixed drives with identical figures
 * stated twice, and a wider middle panel carrying no figure at all. The gap
 * in the centre is the argument. This site publishes no waiting-time
 * allowance, and a tidy diagram with a number in the middle would imply a
 * free wait that does not exist — so the boundary sits directly under the
 * shape rather than in small print.
 *
 * Section order puts the shape before the fare panel for the same reason
 * /riyadh-to-hofuf/ puts its naming panel there: on this route the price of
 * one leg is not what the reader is buying.
 *
 * The hero carries the photograph as its ground. It first shipped as a quiet
 * sand hero with the picture as a separate full-width band underneath, on the
 * argument that a sixth photographic hero in a row would be a mannerism. The
 * owner read that band as a slab of image spanning the page rather than as
 * restraint, which is fair: a band with nothing over it has no job to do but
 * take up width. So the picture moved behind the copy, where it frames the
 * words instead of competing with them.
 *
 * The scrim is lighter than the dark-hero pages elsewhere on the site, which
 * run close to opaque and keep the photograph as texture. Here it is a
 * side-weighted gradient, heavy where the text sits and thin on the open
 * side, so the street itself is still legible. It is mirrored for Arabic:
 * the dense end has to follow the text, not the viewport.
 *
 * No elevation profile, no climate band, no naming panel: the first two have
 * nothing to describe on a flat 160 km inside one province, and the third
 * belongs to the Riyadh page, which this one links to instead of
 * paraphrasing.
 */
export default async function DammamToHofufPage({
  params,
}: PageProps<"/[locale]/dammam-to-hofuf">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const photo = image(content.imageKey);
  const arrivalPhoto = image("alahsa-qaysariyah");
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
        The photograph is the ground the copy sits on, pulled up under the
        header. Two scrims: a side-weighted one that is dense behind the words
        and thin over the open half of the frame, and a short bottom fade so
        the quote card has something to sit against.
      */}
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
          <Breadcrumbs locale={locale} crumbs={crumbs(locale)} tone="invert" />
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
        The signature element. Before the fare panel, because on this route
        one leg's price is not what the reader is buying.
      */}
      {content.dayReturn ? (
        <section className="section-y bg-background" aria-labelledby="route-day">
          <div className="site-container">
            <Reveal className="max-w-2xl">
              <span
                aria-hidden
                className="grid size-11 place-items-center rounded-xl bg-palm-soft text-palm-deep"
              >
                <SunriseIcon className="size-5" />
              </span>
              <h2 id="route-day" className="text-h2 mt-5 text-balance text-ink">
                {content.dayReturn.heading[locale]}
              </h2>
              <p className="text-lead mt-4 text-pretty text-muted-foreground">
                {content.dayReturn.lead[locale]}
              </p>
            </Reveal>

            <div className="mt-10">
              <DayReturnShape locale={locale} content={content.dayReturn} />
            </div>

            <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
                {locale === "ar"
                  ? "أخبرنا بساعة الذهاب وكم تحتاج أن تبقى، ويصلك سعر اليوم كله مكتوبًا."
                  : "Send the hour out and roughly how long you need there, and a written price for the whole day comes back."}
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
            rateKey="dammamHofuf"
            headingId="route-fares"
            from={locale === "ar" ? "الدمام" : "Dammam"}
            to={locale === "ar" ? "الهفوف" : "Hofuf"}
            className="rounded-3xl border border-border bg-card p-7 lg:p-10"
          />
        </div>
      </section>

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
            className="mt-10 flex flex-col gap-4 lg:gap-5"
          >
            {content.stages.items.map((stage, index) => (
              <li
                key={stage.name.en}
                className="lift grid gap-3 rounded-xl bg-card p-5 ring-1 ring-ink/8 sm:grid-cols-[auto_minmax(0,18rem)_minmax(0,1fr)] sm:items-baseline sm:gap-6"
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

      {/* Both ends, sharing one figure of the destination */}
      <section className="section-y bg-background" aria-labelledby="route-ends">
        <div className="site-container">
          <h2 id="route-ends" className="sr-only">
            {locale === "ar" ? "طرفا الرحلة" : "Both ends of the journey"}
          </h2>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
            <RevealGroup className="flex flex-col gap-10">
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
            </RevealGroup>

            <Reveal as="figure" className="overflow-hidden rounded-3xl lg:self-start">
              <Image
                src={arrivalPhoto.src}
                alt={altText(arrivalPhoto, locale)}
                width={arrivalPhoto.width}
                height={arrivalPhoto.height}
                placeholder="blur"
                blurDataURL={arrivalPhoto.blurDataURL}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="aspect-4/5 w-full object-cover"
              />
            </Reveal>
          </div>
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
                  The price-shape item leads and keeps its own emphasis: a
                  reader who takes 700 SAR for a sedan price has been misled
                  by the one figure this page publishes.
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
