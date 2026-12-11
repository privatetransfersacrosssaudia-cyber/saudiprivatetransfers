import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckIcon,
  InfoIcon,
  MessageCircleIcon,
  PlaneIcon,
  RouteIcon,
  ShieldAlertIcon,
  SquareCheckBigIcon,
} from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { HeroQuote } from "@/components/layout/hero-quote";
import { HeroSentinel } from "@/components/layout/site-header";
import {
  askLabel,
  fareBasis,
  lowestFare,
  rates,
  vehicleCatalogue,
  type RouteRate,
  type VehicleKey,
} from "@/lib/content/long-haul/fares";
import type { LongHaulPage } from "@/lib/content/long-haul/types";
import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import { altText } from "@/lib/images";
import { image } from "@/lib/site-images";
import { whatsappUrl } from "@/lib/site";
import { type Crumb } from "@/lib/structured-data";

/**
 * The long-distance route pages.
 *
 * ## The design idea — the road itself
 *
 * The airport pages are built around the three-letter code. These are built
 * around the thing a 950 km drive actually is: **a line with markers on it.**
 * The hero sets the two cities either side of a ruled line carrying the
 * distance and the hours, so the shape of the page says "A to B" before a
 * word is read. The route section then draws that same line vertically, with
 * each milestone pinned to its kilometre mark, because on a nine-hour drive
 * the question is not "how long" but "what happens in between".
 *
 * ## Price comes early, and only when it is real
 *
 * Somebody who opens a Riyadh–Jeddah page wants the number. So the fare table
 * sits directly under the hero rather than at the foot of the page, and each
 * row carries its own WhatsApp button prefilled with that vehicle's name — a
 * visitor who has decided on the Yukon can ask about the Yukon in one tap.
 *
 * Where `content.fare` is absent the whole section is replaced by the
 * quotation block. That is the load-bearing rule in this file: no component
 * here can render an estimated, interpolated or "from about" fare, because
 * the only safe failure mode on a long-haul price is silence.
 *
 * ## Both directions, genuinely
 *
 * Riyadh→Jeddah and Jeddah→Riyadh are separate pages that share this shell
 * and share nothing else — different leads, different milestones (the plateau
 * is a descent one way and a climb the other), and no FAQ in common. They
 * cross-link as a pair so the reader who wants the return leg finds it
 * without a search engine having to pick a winner between them.
 */
export function LongHaulPageBody({
  locale,
  content,
  crumbs,
}: {
  locale: Locale;
  content: LongHaulPage;
  crumbs: Crumb[];
}) {
  const ar = locale === "ar";
  const photo = image(content.imageKey);
  const midPhoto = content.midImageKey ? image(content.midImageKey) : null;
  const roadPhoto = content.roadImageKey ? image(content.roadImageKey) : null;

  const waGeneral = whatsappUrl(
    ar
      ? `السلام عليكم، أرغب في عرض سعر لرحلة خاصة من ${content.from.ar} إلى ${content.to.ar}.`
      : `Hello, I would like a quote for a private transfer from ${content.from.en} to ${content.to.en}.`,
  );

  const waForVehicle = (vehicle: string) =>
    whatsappUrl(
      ar
        ? `السلام عليكم، أرغب في عرض سعر لرحلة من ${content.from.ar} إلى ${content.to.ar} بمركبة من فئة ${vehicle}.`
        : `Hello, I would like a quote from ${content.from.en} to ${content.to.en} in the ${vehicle} category.`,
    );

  const rate: RouteRate | null = content.rateKey ? rates[content.rateKey] : null;
  const cheapest = rate ? lowestFare(rate) : null;
  const vehicleOrder: VehicleKey[] = ["sedan", "midSuv", "fullSuv", "van"];

  return (
    <>
      {/* ---- Hero: the route as a ruled line ------------------------------ */}
      <section className="relative isolate overflow-hidden bg-ink">
        <HeroSentinel />
        <Image
          src={photo.src}
          alt={altText(photo, locale)}
          width={photo.width}
          height={photo.height}
          priority
          sizes="100vw"
          className="absolute inset-0 -z-10 size-full object-cover opacity-25"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/80 via-ink/70 to-ink"
        />

        <div className="site-container pt-8 pb-14 sm:pb-16">
          <Breadcrumbs locale={locale} crumbs={crumbs} tone="invert" />

          <p className="text-eyebrow mt-8 text-brass">{content.hero.eyebrow[locale]}</p>

          {/* The route line. Two cities either side of a rule carrying the
              distance and the hours. */}
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <span className="numeric text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {content.from[locale]}
            </span>
            <span className="relative flex flex-1 items-center" aria-hidden>
              <span className="h-px flex-1 bg-brass/50" />
              <span className="numeric mx-3 shrink-0 text-xs tracking-[0.18em] text-brass uppercase">
                {content.distanceLabel[locale]} · {content.durationLabel[locale]}
              </span>
              <span className="h-px flex-1 bg-brass/50" />
              <ArrowRightIcon className="size-4 shrink-0 text-brass rtl:-scale-x-100" />
            </span>
            <span className="numeric text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {content.to[locale]}
            </span>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="text-display text-balance text-white">
                {content.hero.h1[locale]}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-white/80 sm:text-xl">
                {content.hero.lead[locale]}
              </p>

              {cheapest !== null ? (
                <p className="numeric mt-6 text-white/90">
                  <span className="text-sm tracking-[0.14em] text-brass uppercase">
                    {ar ? "تبدأ من" : "From"}
                  </span>{" "}
                  <span className="text-3xl font-semibold text-white">
                    {cheapest.toLocaleString("en-US")}
                  </span>{" "}
                  <span className="text-lg">{ar ? "ريال" : "SAR"}</span>{" "}
                  <span className="text-sm text-white/65">
                    {ar ? "للمركبة، اتجاه واحد" : "per vehicle, one way"}
                  </span>
                </p>
              ) : null}

              {waGeneral ? (
                <a
                  href={waGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-ink transition-opacity hover:opacity-90"
                >
                  <MessageCircleIcon aria-hidden className="size-5" />
                  {ar ? "احجز عبر واتساب" : "Book on WhatsApp"}
                </a>
              ) : null}
            </div>

            {/* The four facts, as a board strip. */}
            <dl className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/15 backdrop-blur-sm lg:col-span-5">
              {content.stats.map((stat, i) => (
                <div
                  key={stat.label.en}
                  className={i > 0 ? "mt-5 border-t border-white/10 pt-5" : undefined}
                >
                  <dt className="text-eyebrow text-brass">{stat.label[locale]}</dt>
                  <dd className="numeric mt-1 text-xl font-semibold text-white">
                    {stat.value[locale]}
                  </dd>
                  {stat.note ? (
                    <dd className="mt-1.5 text-sm leading-relaxed text-white/65">
                      {stat.note[locale]}
                    </dd>
                  ) : null}
                </div>
              ))}
            </dl>
          </div>

          <HeroQuote locale={locale} />
        </div>
      </section>

      {/* ---- Fares, or the honest absence of them ------------------------- */}
      <section className="section-y border-t border-border bg-background">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 className="text-h2 text-balance text-ink">
              {rate
                ? ar
                  ? "الأسعار والمركبات"
                  : "What it costs, and in what"
                : ar
                  ? "المركبات"
                  : "The vehicles"}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/80">
              {content.fareLead[locale]}
            </p>
          </div>

          {rate ? (
            <>
              <div className="mt-10 grid gap-5 lg:grid-cols-2">
                {vehicleOrder.map((key) => {
                  const v = vehicleCatalogue[key];
                  const fare = rate.fares[key];
                  const wa = waForVehicle(v.name[locale]);
                  return (
                    <div
                      key={key}
                      className="flex flex-col rounded-2xl border border-border bg-card p-6 transition-shadow hover:ring-2 hover:ring-brass/40 sm:p-7"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <div>
                          <h3 className="text-h4 text-ink">{v.name[locale]}</h3>
                          <p className="numeric mt-1 text-sm text-brass-deep">
                            {v.models[locale]}
                          </p>
                        </div>
                        <p className="numeric text-end">
                          {typeof fare === "number" ? (
                            <>
                              <span className="text-xs text-ink/55">
                                {ar ? "من" : "from"}
                              </span>{" "}
                              <span className="text-2xl font-semibold text-ink">
                                {fare.toLocaleString("en-US")}
                              </span>
                              <span className="ms-1 text-sm text-ink/70">
                                {ar ? "ريال" : "SAR"}
                              </span>
                              <span className="block text-xs text-ink/55">
                                {ar ? "للمركبة، اتجاه واحد" : "per vehicle, one way"}
                              </span>
                            </>
                          ) : (
                            <span className="text-base font-semibold text-brass-deep">
                              {askLabel[locale]}
                            </span>
                          )}
                        </p>
                      </div>

                      <dl className="numeric mt-5 flex gap-6 border-y border-ink/8 py-3 text-sm">
                        <div className="flex gap-2">
                          <dt className="text-ink/55">
                            {ar ? "حتى" : "Seats up to"}
                          </dt>
                          <dd className="font-semibold text-ink">{v.seats}</dd>
                        </div>
                      </dl>

                      <p className="mt-4 flex-1 leading-relaxed text-ink/75">
                        {content.vehicleNotes[key][locale]}
                      </p>

                      {wa ? (
                        <a
                          href={wa}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
                        >
                          <MessageCircleIcon aria-hidden className="size-4" />
                          {ar
                            ? `اسأل عن ${v.name.ar}`
                            : `Ask about the ${v.name.en}`}
                        </a>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              <p className="mt-8 flex max-w-3xl gap-3 rounded-2xl border border-palm/30 bg-palm/8 p-6 leading-relaxed text-ink/80">
                <InfoIcon aria-hidden className="mt-0.5 size-5 shrink-0 text-palm" />
                <span>
                  {fareBasis[locale]}
                  {rate.note ? ` ${rate.note[locale]}` : ""}
                </span>
              </p>
            </>
          ) : (
            <p className="mt-8 max-w-3xl rounded-2xl border border-palm/30 bg-palm/8 p-6 leading-relaxed text-ink/80 sm:p-7">
              {content.noFareNote[locale]}
            </p>
          )}
        </div>
      </section>

      {/* ---- Why this drive at all --------------------------------------- */}
      <section className="section-y border-t border-border bg-sand">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h2 className="text-h2 text-balance text-ink">
                {content.overview.heading[locale]}
              </h2>
              {content.overview.paragraphs.map((p) => (
                <p key={p.en} className="mt-5 leading-relaxed text-ink/80">
                  {p[locale]}
                </p>
              ))}
            </div>

            {midPhoto ? (
              <figure className="lg:col-span-6">
                <Image
                  src={midPhoto.src}
                  alt={altText(midPhoto, locale)}
                  width={midPhoto.width}
                  height={midPhoto.height}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-4/3 w-full rounded-2xl object-cover"
                />
                <figcaption className="mt-3 text-sm text-ink/60">
                  {altText(midPhoto, locale)}
                </figcaption>
              </figure>
            ) : null}
          </div>

          {/* Fly or drive — stated plainly, because the honest answer sells
              better here than a pitch does. */}
          {content.flyOrDrive ? (
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:gap-6">
              <div className="rounded-2xl border border-border bg-card p-6 sm:p-7">
                <PlaneIcon aria-hidden className="size-5 text-ink/50" />
                <h3 className="text-h4 mt-3 text-ink">
                  {content.flyOrDrive.fly.heading[locale]}
                </h3>
                <p className="mt-3 leading-relaxed text-ink/75">
                  {content.flyOrDrive.fly.body[locale]}
                </p>
              </div>
              <div className="rounded-2xl border-2 border-brass/40 bg-card p-6 sm:p-7">
                <RouteIcon aria-hidden className="size-5 text-brass-deep" />
                <h3 className="text-h4 mt-3 text-ink">
                  {content.flyOrDrive.drive.heading[locale]}
                </h3>
                <p className="mt-3 leading-relaxed text-ink/75">
                  {content.flyOrDrive.drive.body[locale]}
                </p>
                <ul className="mt-4 space-y-2">
                  {content.flyOrDrive.drive.points.map((pt) => (
                    <li key={pt.en} className="flex gap-2.5 text-ink/80">
                      <CheckIcon
                        aria-hidden
                        className="mt-1 size-4 shrink-0 text-palm"
                      />
                      <span className="leading-relaxed">{pt[locale]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* ---- The road, drawn as a road ----------------------------------- */}
      <section className="section-y border-t border-border bg-background">
        <div className="site-container">
          <div className="max-w-3xl">
            <h2 className="text-h2 text-balance text-ink">
              {content.stages.heading[locale]}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/80">
              {content.stages.lead[locale]}
            </p>
          </div>

          <ol className="mt-10 max-w-4xl">
            {content.stages.items.map((stage, i) => {
              const last = i === content.stages.items.length - 1;
              return (
                <li key={stage.name.en} className="relative flex gap-5 sm:gap-7">
                  {/* The line and its marker. */}
                  <div
                    aria-hidden
                    className="relative flex w-16 shrink-0 flex-col items-center sm:w-24"
                  >
                    <span className="numeric w-full text-end text-sm font-semibold text-brass-deep sm:text-base">
                      {stage.km !== undefined
                        ? `${stage.km.toLocaleString("en-US")} ${ar ? "كم" : "km"}`
                        : ""}
                    </span>
                  </div>
                  <div className="relative flex flex-col items-center">
                    <span className="mt-1.5 size-3 shrink-0 rounded-full bg-brass ring-4 ring-brass/20" />
                    {!last ? <span className="w-px flex-1 bg-brass/30" /> : null}
                  </div>
                  <div className={last ? "pb-0" : "pb-10"}>
                    <h3 className="text-h4 -mt-1 text-ink">{stage.name[locale]}</h3>
                    <p className="mt-2 leading-relaxed text-ink/75">
                      {stage.detail[locale]}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          {roadPhoto ? (
            <figure className="mt-12">
              <Image
                src={roadPhoto.src}
                alt={altText(roadPhoto, locale)}
                width={roadPhoto.width}
                height={roadPhoto.height}
                sizes="100vw"
                className="aspect-21/9 w-full rounded-2xl object-cover"
              />
              <figcaption className="mt-3 text-sm text-ink/60">
                {altText(roadPhoto, locale)}
              </figcaption>
            </figure>
          ) : null}
        </div>
      </section>

      {/* ---- The crossing, where there is one ---------------------------- */}
      {content.border ? (
        <section className="section-y border-t border-border bg-ink">
          <div className="site-container">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <h2 className="text-h2 text-balance text-white">
                  {content.border.heading[locale]}
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-white/80">
                  {content.border.lead[locale]}
                </p>
                {content.border.paragraphs.map((p) => (
                  <p key={p.en} className="mt-5 leading-relaxed text-white/70">
                    {p[locale]}
                  </p>
                ))}
              </div>

              {/* The crossing as a two-sided gate. */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/15 backdrop-blur-sm sm:p-7">
                  <p className="text-eyebrow text-brass">
                    {ar ? "المعبر" : "The crossing"}
                  </p>
                  <div className="mt-4 flex items-center gap-4">
                    <div className="flex-1">
                      <p className="text-xs tracking-[0.14em] text-white/50 uppercase">
                        {ar ? "الجانب السعودي" : "Saudi side"}
                      </p>
                      <p className="mt-1 text-xl font-semibold text-white">
                        {content.border.crossing.saudiSide[locale]}
                      </p>
                    </div>
                    <ArrowRightIcon
                      aria-hidden
                      className="size-5 shrink-0 text-brass rtl:-scale-x-100"
                    />
                    <div className="flex-1">
                      <p className="text-xs tracking-[0.14em] text-white/50 uppercase">
                        {ar ? "الجانب الآخر" : "Other side"}
                      </p>
                      <p className="mt-1 text-xl font-semibold text-white">
                        {content.border.crossing.otherSide[locale]}
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 flex gap-3 border-t border-white/10 pt-5 text-sm leading-relaxed text-white/70">
                    <ShieldAlertIcon
                      aria-hidden
                      className="mt-0.5 size-5 shrink-0 text-brass"
                    />
                    <span>{content.border.note[locale]}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* ---- Pickup / drop-off / practical ------------------------------- */}
      <section className="section-y border-t border-border bg-sand">
        <div className="site-container">
          <div className="grid gap-6 lg:grid-cols-2">
            {[content.pickup, content.dropoff].map((block) => (
              <div
                key={block.heading.en}
                className="rounded-2xl border border-border bg-card p-6 sm:p-8"
              >
                <h2 className="text-h3 text-balance text-ink">
                  {block.heading[locale]}
                </h2>
                {block.paragraphs.map((p) => (
                  <p key={p.en} className="mt-4 leading-relaxed text-ink/75">
                    {p[locale]}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {content.practical.items.map((item) => (
              <div key={item.heading.en} className="rounded-2xl bg-card p-6 ring-1 ring-ink/8">
                <h3 className="text-h4 text-ink">{item.heading[locale]}</h3>
                {item.paragraphs.map((p) => (
                  <p key={p.en} className="mt-3 leading-relaxed text-ink/75">
                    {p[locale]}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Before you travel: the checklist ---------------------------- */}
      {content.checklist ? (
        <section className="section-y border-t border-border bg-background">
          <div className="site-container">
            <div className="max-w-3xl">
              <p className="text-eyebrow text-brass-deep">
                {ar ? "قائمة تحقق" : "Checklist"}
              </p>
              <h2 className="text-h2 mt-3 text-balance text-ink">
                {content.checklist.heading[locale]}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink/80">
                {content.checklist.lead[locale]}
              </p>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {content.checklist.groups.map((group, gi) => (
                <div
                  key={group.title.en}
                  className="flex flex-col rounded-2xl border border-border bg-card p-6 sm:p-7"
                >
                  <p className="numeric text-sm font-semibold text-brass-deep">
                    {String(gi + 1).padStart(2, "0")}
                  </p>
                  <h3 className="text-h4 mt-2 text-balance text-ink">
                    {group.title[locale]}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink/60">
                    {group.caption[locale]}
                  </p>
                  <ul className="mt-5 space-y-3 border-t border-ink/8 pt-5">
                    {group.items.map((item) => (
                      <li key={item.en} className="flex gap-3">
                        <SquareCheckBigIcon
                          aria-hidden
                          className="mt-0.5 size-4 shrink-0 text-palm"
                        />
                        <span className="leading-relaxed text-ink/80">
                          {item[locale]}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="mt-8 flex max-w-3xl gap-3 rounded-2xl border border-palm/30 bg-palm/8 p-6 leading-relaxed text-ink/80">
              <InfoIcon aria-hidden className="mt-0.5 size-5 shrink-0 text-palm" />
              <span>{content.checklist.footnote[locale]}</span>
            </p>
          </div>
        </section>
      ) : null}

      {/* ---- FAQs --------------------------------------------------------- */}
      <section className="section-y border-t border-border bg-background">
        <div className="site-container">
          <ClusterFaqList
            locale={locale}
            heading={content.faqHeading[locale]}
            headingId="long-haul-faqs"
            faqs={content.faqs}
            layout="split"
          />
        </div>
      </section>

      {/* ---- Closing CTA with WhatsApp ------------------------------------ */}
      <section className="section-y bg-ink">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-eyebrow text-brass">{content.cta.eyebrow[locale]}</p>
              <h2 className="text-h2 mt-4 text-balance text-white">
                {content.cta.heading[locale]}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-white/75">
                {content.cta.body[locale]}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              {waGeneral ? (
                <a
                  href={waGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-ink transition-opacity hover:opacity-90"
                >
                  <MessageCircleIcon aria-hidden className="size-5" />
                  {ar ? "احجز عبر واتساب" : "Book on WhatsApp"}
                </a>
              ) : null}
              <Link
                href={href(locale, "getQuote")}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
              >
                {content.cta.button[locale]}
                <ArrowRightIcon aria-hidden className="size-4 rtl:-scale-x-100" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Related ------------------------------------------------------ */}
      <section className="section-y border-t border-border bg-background">
        <div className="site-container">
          <RelatedLinks
            locale={locale}
            heading={ar ? "صفحات ذات صلة" : "Related pages"}
            links={content.related}
          />
        </div>
      </section>
    </>
  );
}
