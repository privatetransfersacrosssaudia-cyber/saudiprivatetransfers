import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ClockIcon,
  MessageCircleIcon,
  PackageIcon,
} from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroQuote } from "@/components/layout/hero-quote";
import { HeroSentinel } from "@/components/layout/site-header";
import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { qassimToRiyadh as content } from "@/lib/content/qassim/qassim-riyadh";
import { riyadhHub } from "@/lib/content/riyadh/hub";
import {
  askLabel,
  fareBasis,
  rates,
  vehicleCatalogue,
  type VehicleKey,
} from "@/lib/content/long-haul/fares";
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
}: PageProps<"/[locale]/qassim-to-riyadh">): Promise<Metadata> {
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
  { name: riyadhHub.crumbLabel[locale], routeKey: "riyadh" },
  { name: content.crumbLabel[locale], routeKey: content.routeKey },
];

const relatedHeading = { en: "Where to go next", ar: "إلى أين بعد ذلك" };
const vehicleOrder: VehicleKey[] = ["sedan", "midSuv", "fullSuv", "van"];

/**
 * Qassim back to Riyadh.
 *
 * ## Why this is not the outbound page flipped
 *
 * It shares a visual language with its pair, which is correct for a
 * direction pair — but the two signature blocks invert rather than mirror.
 *
 * Going up, the open question is *which town*, so that page is a tile board
 * of six destinations. Coming back there is one destination and the open
 * questions move to the other end of the day. So the board becomes a
 * **numbered stack of arrivals** — a flight, a morning appointment, home, an
 * onward leg — because the deadline in Riyadh is what sets the departure,
 * and these are deadlines in sequence rather than places to choose between.
 *
 * The outbound page's regional calendar is replaced by **the load**, which is
 * the one thing that genuinely differs on the way home: people leave Qassim
 * carrying more than they arrived with, and it changes the vehicle more often
 * on this leg than on any other.
 *
 * The milestone road, the harvest calendar and the "which address" framing
 * all stay on the outbound page. The two share no FAQ.
  */
export default async function QassimToRiyadhPage({
  params,
}: PageProps<"/[locale]/qassim-to-riyadh">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const ar = locale === "ar";
  const hero = image(content.heroImageKey);
  const board = image(content.boardImageKey);
  const season = image(content.seasonImageKey);
  const road = image(content.roadImageKey);
  const rate = rates[content.rateKey];

  const waGeneral = whatsappUrl(
    ar
      ? "السلام عليكم، أرغب في عرض سعر لرحلة خاصة من القصيم إلى الرياض."
      : "Hello, I would like a quote for a private transfer from Qassim to Riyadh.",
  );
  const waForVehicle = (vehicle: string) =>
    whatsappUrl(
      ar
        ? `السلام عليكم، أرغب في عرض سعر من القصيم إلى الرياض بمركبة من فئة ${vehicle}.`
        : `Hello, I would like a quote from Qassim to Riyadh in the ${vehicle} category.`,
    );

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
              imageUrl: hero.src,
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

      {/* ---- Hero: light and asymmetric, photo carrying the price --------- */}
      <section className="bg-sand" aria-labelledby="return-title">
        <HeroSentinel />
        <div className="site-container pt-8">
          <Breadcrumbs locale={locale} crumbs={crumbs(locale)} />
        </div>

        <div className="site-container grid items-center gap-10 pt-8 pb-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pt-12 lg:pb-16">
          <div>
            <p className="text-eyebrow text-palm">{content.hero.eyebrow[locale]}</p>
            <h1 id="return-title" className="text-display mt-4 text-balance text-ink">
              {content.hero.h1[locale]}
            </h1>
            <p className="text-lead mt-6 max-w-xl text-pretty text-muted-foreground">
              {content.hero.lead[locale]}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              {waGeneral ? (
                <a
                  href={waGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-13 items-center gap-2 rounded-lg bg-[#25D366] px-6 text-[0.95rem] font-semibold text-[#07351b] transition-opacity hover:opacity-90"
                >
                  <MessageCircleIcon aria-hidden className="size-4.5" />
                  {ar ? "احجز عبر واتساب" : "Book on WhatsApp"}
                </a>
              ) : null}
              <Link
                href={href(locale, "getQuote")}
                className="group inline-flex h-13 items-center gap-2 rounded-lg border border-ink/15 bg-card px-6 text-[0.95rem] font-semibold text-ink transition-colors hover:border-palm/40"
              >
                {content.cta.button[locale]}
                <ArrowRightIcon
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                />
              </Link>
            </div>
          </div>

          {/* The photograph holds the price, so the number is seen before the
              fare section is reached without a second dark band to carry it. */}
          <figure className="relative isolate overflow-hidden rounded-3xl bg-ink">
            <Image
              src={hero.src}
              alt={altText(hero, locale)}
              width={hero.width}
              height={hero.height}
              placeholder="blur"
              blurDataURL={hero.blurDataURL}
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="aspect-4/5 size-full object-cover sm:aspect-16/10 lg:aspect-4/5"
            />
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/70 to-transparent"
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 lg:p-7">
              <p className="text-eyebrow text-brass">
                {content.hero.photoCaption[locale]}
              </p>
              <p className="numeric mt-2 font-heading text-4xl text-white lg:text-5xl">
                {ar ? "من 600 ريال" : "From 600 SAR"}
              </p>
              <p className="mt-1.5 text-xs text-white/70">
                {ar
                  ? "للمركبة، ذهابًا، من أي مكان في القصيم"
                  : "Per vehicle, one way, from anywhere in Qassim"}
              </p>
            </figcaption>
          </figure>
        </div>

        {/* Dark figures rail — the inversion of the cluster's usual order */}
        <div className="bg-ink">
          <div className="site-container">
            <dl className="grid grid-cols-2 divide-ink-foreground/10 py-7 sm:grid-cols-4 sm:divide-x sm:rtl:divide-x-reverse">
              {content.rail.map((figure) => (
                <div key={figure.label.en} className="px-2 py-3 text-center">
                  <dt className="text-eyebrow text-brass">{figure.label[locale]}</dt>
                  <dd className="numeric mt-1.5 font-heading text-2xl text-white">
                    {figure.value[locale]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <HeroQuote locale={locale} />
      </section>

      {/* ---- Fares as a ruled strip, not cards --------------------------- */}
      <section className="section-y bg-background" aria-labelledby="return-fares">
        <div className="site-container">
          <div className="max-w-2xl">
            <h2 id="return-fares" className="text-h2 text-balance text-ink">
              {content.fareHeading[locale]}
            </h2>
            <p className="text-lead mt-4 text-pretty text-muted-foreground">
              {content.fareLead[locale]}
            </p>
          </div>

          <ul role="list" className="mt-10 border-t border-ink/10">
            {vehicleOrder.map((key, index) => {
              const vehicle = vehicleCatalogue[key];
              const fare = rate.fares[key];
              const wa = waForVehicle(vehicle.name[locale]);

              return (
                <li
                  key={key}
                  className="grid gap-4 border-b border-ink/10 py-6 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1.6fr)_auto] sm:items-center sm:gap-8"
                >
                  <div>
                    <h3 className="text-h4 text-ink">{vehicle.name[locale]}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {vehicle.models[locale]} ·{" "}
                      {ar
                        ? `حتى ${vehicle.seats} ركاب`
                        : `up to ${vehicle.seats} passengers`}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {content.vehicleNotes[index][locale]}
                  </p>

                  <div className="flex items-center gap-5 sm:justify-end">
                    <p className="numeric shrink-0 font-heading text-2xl text-palm-deep">
                      {typeof fare === "number"
                        ? ar
                          ? `من ${fare.toLocaleString("en-US")} ريال`
                          : `From ${fare.toLocaleString("en-US")} SAR`
                        : askLabel[locale]}
                    </p>
                    {wa ? (
                      <a
                        href={wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#25D366] text-[#07351b] transition-opacity hover:opacity-90"
                        aria-label={
                          ar
                            ? `اسأل عبر واتساب عن ${vehicle.name.ar}`
                            : `Ask on WhatsApp about the ${vehicle.name.en}`
                        }
                      >
                        <MessageCircleIcon aria-hidden className="size-4.5" />
                      </a>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted-foreground">
            {fareBasis[locale]}
          </p>
        </div>
      </section>

      {/* ---- Arrivals: the inverse of the outbound board ---------------- */}
      <section className="section-y bg-sand" aria-labelledby="return-arrivals">
        <div className="site-container">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16">
            <div>
              <h2 id="return-arrivals" className="text-h2 text-balance text-ink">
                {content.arrivals?.heading[locale]}
              </h2>
              <p className="text-lead mt-4 text-pretty text-muted-foreground">
                {content.arrivals?.lead[locale]}
              </p>
            </div>
            <div className="relative aspect-16/9 overflow-hidden rounded-2xl bg-ink lg:aspect-21/9">
              <Image
                src={board.src}
                alt={altText(board, locale)}
                width={board.width}
                height={board.height}
                placeholder="blur"
                blurDataURL={board.blurDataURL}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="size-full object-cover"
              />
            </div>
          </div>

          {/* A numbered stack of wide rows, not the outbound page's tile
              grid — these are deadlines in sequence, not places to choose
              between. */}
          <ol role="list" className="mt-10 border-t border-ink/10">
            {(content.arrivals?.items ?? []).map((item, index) => (
              <li
                key={item.title.en}
                className="grid gap-x-8 gap-y-3 border-b border-ink/10 py-7 md:grid-cols-[auto_minmax(0,1fr)_minmax(0,0.5fr)] md:items-start"
              >
                <p
                  aria-hidden
                  className="numeric font-heading text-3xl leading-none text-brass-deep md:w-12"
                >
                  {String(index + 1).padStart(2, "0")}
                </p>

                <div>
                  <h3 className="text-h4 text-ink">{item.title[locale]}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {item.body[locale]}
                  </p>
                  {item.routeKey ? (
                    <Link
                      href={href(locale, item.routeKey)}
                      className="group mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-palm-deep hover:text-palm"
                    >
                      {ar ? "اعرف المزيد" : "More on this"}
                      <ArrowUpRightIcon
                        aria-hidden
                        className="size-3.5 transition-transform group-hover:-translate-y-0.5 rtl:-scale-x-100"
                      />
                    </Link>
                  ) : null}
                </div>

                <p className="inline-flex items-center gap-1.5 rounded-full bg-palm-soft px-3 py-1.5 text-xs font-semibold text-palm-deep md:justify-self-end">
                  <ClockIcon aria-hidden className="size-3.5 shrink-0" />
                  {item.tag[locale]}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {content.arrivals?.footnote[locale]}
          </p>
        </div>
      </section>

      {/* ---- How the journey is shaped: horizontal logbook rows ---------- */}
      <section className="section-y bg-background" aria-labelledby="return-shape">
        <div className="site-container">
          <div className="max-w-2xl">
            <h2 id="return-shape" className="text-h2 text-balance text-ink">
              {content.shape.heading[locale]}
            </h2>
            <p className="text-lead mt-4 text-pretty text-muted-foreground">
              {content.shape.lead[locale]}
            </p>
          </div>

          <div className="mt-10">
            {content.shape.rows.map((row) => (
              <div
                key={row.title.en}
                className="grid gap-x-10 gap-y-3 border-t border-ink/10 py-8 md:grid-cols-[minmax(0,0.3fr)_minmax(0,1fr)]"
              >
                <p className="text-eyebrow pt-1 text-brass-deep">
                  {row.marker[locale]}
                </p>
                <div>
                  <h3 className="text-h4 text-ink">{row.title[locale]}</h3>
                  <p className="mt-3 max-w-3xl text-body text-muted-foreground">
                    {row.body[locale]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- The load: the one real difference between the directions -- */}
      <section
        className="relative isolate overflow-hidden bg-ink"
        aria-labelledby="return-load"
      >
        <Image
          src={season.src}
          alt=""
          aria-hidden
          width={season.width}
          height={season.height}
          placeholder="blur"
          blurDataURL={season.blurDataURL}
          sizes="100vw"
          className="absolute inset-0 -z-10 size-full object-cover opacity-15"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-br from-ink/85 via-ink/75 to-ink/90"
        />
        <div className="site-container py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="inline-flex items-center gap-2 text-eyebrow text-brass">
                <PackageIcon aria-hidden className="size-4" />
                {ar ? "العودة فقط" : "Return leg only"}
              </p>
              <h2 id="return-load" className="text-h2 mt-3 text-balance text-white">
                {content.load?.heading[locale]}
              </h2>
              <p className="text-lead mt-4 text-pretty text-white/75">
                {content.load?.lead[locale]}
              </p>
            </div>

            <div className="flex flex-col gap-5">
              {(content.load?.paragraphs ?? []).map((paragraph) => (
                <p key={paragraph.en} className="text-body text-white/80">
                  {paragraph[locale]}
                </p>
              ))}
              <p className="mt-2 border-s-2 border-brass ps-5 text-sm leading-relaxed text-white/65">
                {content.load?.note[locale]}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- The guide, as a two-column ledger --------------------------- */}
      <section className="section-y bg-sand" aria-labelledby="return-guide">
        <div className="site-container">
          <div className="max-w-2xl">
            <h2 id="return-guide" className="text-h2 text-balance text-ink">
              {content.guide.heading[locale]}
            </h2>
            <p className="text-lead mt-4 text-pretty text-muted-foreground">
              {content.guide.lead[locale]}
            </p>
          </div>

          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
            {content.guide.columns.map((column, index) => (
              <div
                key={column.title.en}
                className={index > 0 ? "md:border-s md:border-ink/10 md:ps-14" : undefined}
              >
                <h3 className="text-eyebrow border-b border-palm/30 pb-3 text-palm">
                  {column.title[locale]}
                </h3>
                <dl>
                  {column.rows.map((row) => (
                    <div key={row.item.en} className="border-b border-ink/10 py-5">
                      <dt className="text-[0.95rem] font-semibold text-ink">
                        {row.item[locale]}
                      </dt>
                      <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {row.detail[locale]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-background" aria-labelledby="return-faq">
        <div className="site-container">
          <ClusterFaqList
            locale={locale}
            heading={content.faqHeading[locale]}
            headingId="return-faq"
            faqs={content.faqs}
            layout="split"
          />
        </div>
      </section>

      {/* ---- Closing CTA over the road north ----------------------------- */}
      <section
        className="relative isolate overflow-hidden bg-ink"
        aria-labelledby="return-cta"
      >
        <Image
          src={road.src}
          alt=""
          aria-hidden
          width={road.width}
          height={road.height}
          placeholder="blur"
          blurDataURL={road.blurDataURL}
          sizes="100vw"
          className="absolute inset-0 -z-10 size-full object-cover opacity-25"
        />
        <div className="site-container py-16 lg:py-20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-eyebrow text-brass">{content.cta.eyebrow[locale]}</p>
              <h2 id="return-cta" className="text-h2 mt-3 text-balance text-white">
                {content.cta.heading[locale]}
              </h2>
              <p className="text-lead mt-4 text-pretty text-white/75">
                {content.cta.body[locale]}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              {waGeneral ? (
                <a
                  href={waGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-13 items-center gap-2 rounded-lg bg-[#25D366] px-7 text-[0.95rem] font-semibold text-[#07351b] transition-opacity hover:opacity-90"
                >
                  <MessageCircleIcon aria-hidden className="size-4.5" />
                  {ar ? "احجز عبر واتساب" : "Book on WhatsApp"}
                </a>
              ) : null}
              <Link
                href={href(locale, "getQuote")}
                className="group inline-flex h-13 items-center gap-2 rounded-lg border border-white/25 px-7 text-[0.95rem] font-semibold text-white transition-colors hover:border-white/50"
              >
                {content.cta.button[locale]}
                <ArrowRightIcon
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-sand">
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
