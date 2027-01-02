import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  InfoIcon,
  MessageCircleIcon,
  PlaneLandingIcon,
  PlaneTakeoffIcon,
} from "lucide-react";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ClusterFaqList } from "@/components/cluster/cluster-faq";
import { RelatedLinks } from "@/components/cluster/related-links";
import { DisruptionBand } from "@/components/shared/disruption-band";
import { HeroQuote } from "@/components/layout/hero-quote";
import { HeroSentinel } from "@/components/layout/site-header";
import {
  fleet,
  flightNote,
  quotationNote,
  type AirportPage,
} from "@/lib/content/airports/airports";
import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import { ui } from "@/lib/i18n/dictionary";
import { altText } from "@/lib/images";
import { image } from "@/lib/site-images";
import { whatsappUrl } from "@/lib/site";
import { type Crumb } from "@/lib/structured-data";

/**
 * The regional airport pages.
 *
 * ## The design idea — a departure board
 *
 * These nine needed to read as their own family without leaving the site's
 * design system, so the motif is the one thing every airport has and no other
 * page on this site does: **the three-letter code**. It is set large in the
 * hero as the page's strongest typographic element, and the facts beside it
 * are laid out as a board strip — label above, value below, in the numeric
 * face the rest of the site reserves for distances and times.
 *
 * The body then splits the way an airport does: **Arriving** and
 * **Departing**, side by side, because what a visitor must send differs
 * between the two and the distinction is the most useful thing on the page.
 *
 * ## Deliberately short
 *
 * No section exists to carry keywords. Each page runs hero → board →
 * arriving/departing → fleet → why people fly here → FAQ → CTA, and the
 * longest piece of prose on it is three sentences. The owner asked for
 * meaningful rather than long, and a regional airport does not have more than
 * that to say honestly.
 *
 * ## WhatsApp
 *
 * Three entry points, because it is the channel the business actually answers
 * on: the button in the hero panel, a card in the arriving/departing row, and
 * the closing band. All three carry a prefilled message naming the airport,
 * so an enquiry arrives already saying which one it is about.
 *
 * ## No prices
 *
 * None are published, and that is a finding rather than an omission — see the
 * note at the top of lib/content/airports/airports.ts. `quotationNote` says
 * plainly that a price follows the enquiry, which is what the rest of the
 * site has always said.
 */
export function AirportPageBody({
  content,
  locale,
  crumbs,
}: {
  content: AirportPage;
  locale: Locale;
  crumbs: Crumb[];
}) {
  const photo = image(content.imageKey);
  const second = content.secondImageKey ? image(content.secondImageKey) : null;
  const quotePath = href(locale, "getQuote");
  const quoteHref = `${quotePath}?pickup=${encodeURIComponent(
    `${content.airportName[locale]} (${content.iata})`
  )}`;

  // Names the airport, so an enquiry arrives already identified.
  const whatsapp = whatsappUrl(
    locale === "ar"
      ? `السلام عليكم، أرغب في عرض سعر للنقل من مطار ${content.cityLabel.ar} (${content.iata}).`
      : `Hello, I would like a quote for an airport transfer at ${content.cityLabel.en} (${content.iata}).`
  );

  return (
    <>
      {/* ---- Hero ------------------------------------------------------- */}
      <section className="relative isolate -mt-16 overflow-hidden bg-ink md:-mt-18">
        <HeroSentinel />
        <Image
          src={photo.src}
          alt={altText(photo, locale)}
          width={photo.width}
          height={photo.height}
          placeholder="blur"
          blurDataURL={photo.blurDataURL}
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 size-full object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/92 via-ink/88 to-ink/97"
        />

        <div className="site-container pt-28 pb-10 md:pt-30 lg:pt-36">
          <Breadcrumbs locale={locale} crumbs={crumbs} tone="invert" />

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-eyebrow text-brass">{content.eyebrow[locale]}</p>
              <h1 className="text-display mt-4 text-balance text-white">
                {content.title[locale]}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-white/85">
                {content.standfirst[locale]}
              </p>
            </div>

            {/* The board: code, airport name, and the facts that are published. */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
                <p
                  dir="ltr"
                  className="numeric text-5xl leading-none font-semibold tracking-[0.12em] text-brass sm:text-6xl"
                >
                  {content.iata}
                </p>
                <p className="mt-3 text-sm leading-relaxed font-semibold text-white">
                  {content.airportName[locale]}
                </p>
                <dl className="mt-5 grid gap-x-6 gap-y-4 border-t border-white/15 pt-5 sm:grid-cols-2">
                  {content.facts.map((fact) => (
                    <div key={fact.label.en}>
                      <dt className="text-eyebrow text-white/50">
                        {fact.label[locale]}
                      </dt>
                      <dd className="numeric mt-1 text-sm text-white/90">
                        {fact.value[locale]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {content.note ? (
            <p className="mt-8 flex max-w-3xl items-start gap-3 rounded-xl bg-white/10 p-4 text-sm leading-relaxed text-white/80">
              <InfoIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-brass" />
              {content.note[locale]}
            </p>
          ) : null}
        </div>

        <HeroQuote locale={locale} />
      </section>

      {/* ---- Arriving / departing / WhatsApp ----------------------------- */}
      <section className="section-y bg-background">
        <div className="site-container">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl bg-card p-7 ring-1 ring-ink/8">
              <p className="flex items-center gap-2.5 text-eyebrow text-brass-deep">
                <PlaneLandingIcon aria-hidden className="size-4 shrink-0" />
                {locale === "ar" ? "عند الوصول" : "Arriving"}
              </p>
              <p className="mt-4 leading-relaxed text-ink/80">
                {content.arriving[locale]}
              </p>
            </div>

            <div className="rounded-2xl bg-card p-7 ring-1 ring-ink/8">
              <p className="flex items-center gap-2.5 text-eyebrow text-brass-deep">
                <PlaneTakeoffIcon aria-hidden className="size-4 shrink-0" />
                {locale === "ar" ? "عند المغادرة" : "Departing"}
              </p>
              <p className="mt-4 leading-relaxed text-ink/80">
                {content.departing[locale]}
              </p>
            </div>

            {/* The quick route, given the same weight as the other two. */}
            <div className="flex flex-col rounded-2xl bg-palm p-7 text-white">
              <p className="flex items-center gap-2.5 text-eyebrow text-brass">
                <MessageCircleIcon aria-hidden className="size-4 shrink-0" />
                {locale === "ar" ? "الطريق الأسرع" : "The quick way"}
              </p>
              <p className="mt-4 grow leading-relaxed text-white/85">
                {locale === "ar"
                  ? "أرسل رقم رحلتك وعنوانك على واتساب ويصلك السعر مكتوبًا. لا نموذج، ولا حساب، ولا حجز حتى توافق."
                  : "Send your flight number and address on WhatsApp and the price comes back in writing. No form, no account, and nothing booked until you accept it."}
              </p>
              {whatsapp ? (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex h-12 items-center justify-center gap-2.5 rounded-lg bg-[#25D366] px-5 text-sm font-semibold text-[#0b3d25] transition-colors hover:bg-[#1eb855]"
                >
                  <MessageCircleIcon aria-hidden className="size-4" />
                  {ui.bookOnWhatsapp[locale]}
                </a>
              ) : null}
            </div>
          </div>

          <p className="mt-8 flex max-w-3xl items-start gap-3 text-sm leading-relaxed text-ink/70">
            <PlaneLandingIcon
              aria-hidden
              className="mt-0.5 size-4 shrink-0 text-brass-deep"
            />
            {flightNote[locale]}
          </p>

          {/*
            The road answer to a flight that did not happen. It sits under
            the arrivals block rather than at the top of the page: a reader
            whose flight is fine should meet the ordinary service first, and
            a reader whose flight is not is already scanning for exactly this.
          */}
          <DisruptionBand locale={locale} className="mt-10" />
        </div>
      </section>

      {/* ---- Fleet -------------------------------------------------------- */}
      <section className="section-y bg-sand/40">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <h2 className="text-h2 text-balance text-ink">
                {locale === "ar" ? "المركبات" : "The vehicles"}
              </h2>
              <p className="mt-5 leading-relaxed text-ink/80">
                {locale === "ar"
                  ? "تُختار الفئة بعدد الركاب والأمتعة. والطرازات أمثلة على ما قد تصل به الفئة، لا ضمانًا لطراز بعينه في رحلة بعينها."
                  : "The category follows the passenger count and the luggage. The models are examples of what a category may arrive as, not a guarantee of a particular car for a particular journey."}
              </p>
              <p className="mt-5 rounded-xl bg-brass/12 p-5 text-sm leading-relaxed text-ink">
                {quotationNote[locale]}
              </p>
            </div>

            <div className="lg:col-span-8">
              <dl className="grid gap-px overflow-hidden rounded-2xl bg-ink/10 sm:grid-cols-2">
                {fleet.map((v) => (
                  <div key={v.name.en} className="bg-card p-6">
                    <dt className="text-base font-semibold text-ink">
                      {v.name[locale]}
                    </dt>
                    <dd>
                      <p className="numeric mt-1.5 text-sm text-brass-deep">
                        {v.examples[locale]}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink/75">
                        {v.suits[locale]}
                      </p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Why people fly here ------------------------------------------ */}
      <section className="section-y bg-background">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h2 className="text-h2 text-balance text-ink">
                {locale === "ar"
                  ? `لماذا يقصد الناس ${content.cityLabel.ar}`
                  : `Why people land at ${content.cityLabel.en}`}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink/80">
                {content.context[locale]}
              </p>
            </div>

            {second ? (
              <figure className="lg:col-span-6">
                <Image
                  src={second.src}
                  alt={altText(second, locale)}
                  width={second.width}
                  height={second.height}
                  placeholder="blur"
                  blurDataURL={second.blurDataURL}
                  loading="lazy"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="aspect-4/3 w-full rounded-2xl object-cover"
                />
                <figcaption className="mt-2 text-xs text-muted-foreground">
                  {altText(second, locale)}
                </figcaption>
              </figure>
            ) : null}
          </div>
        </div>
      </section>

      {/* ---- FAQs ---------------------------------------------------------- */}
      <section className="section-y bg-sand/40">
        <div className="site-container">
          <ClusterFaqList
            locale={locale}
            heading={locale === "ar" ? "أسئلة متكررة" : "Common questions"}
            headingId="airport-faqs"
            faqs={content.faqs}
            layout="split"
          />
        </div>
      </section>

      {/* ---- CTA ------------------------------------------------------------ */}
      <section className="section-y bg-ink text-white">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="numeric text-eyebrow text-brass">
              {content.iata} · {content.cityLabel[locale]}
            </p>
            <h2 className="text-h2 mt-4 text-balance text-white">
              {locale === "ar"
                ? "أرسل رقم رحلتك"
                : "Send us your flight number"}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              {locale === "ar"
                ? "رقم الرحلة والعنوان وعددكم — ويصلك سعر مكتوب لتلك الرحلة. ولا يُحجز شيء حتى تقبله."
                : "The flight number, the address and how many of you there are — and a written price for that journey comes back. Nothing is booked until you accept it."}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              {whatsapp ? (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-lg bg-[#25D366] px-6 text-sm font-semibold text-[#0b3d25] transition-colors hover:bg-[#1eb855]"
                >
                  <MessageCircleIcon aria-hidden className="size-4" />
                  {ui.bookOnWhatsapp[locale]}
                </a>
              ) : null}
              <Link
                href={quoteHref}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {locale === "ar" ? "اطلب عرض سعر" : "Request a quote"}
                <ArrowRightIcon
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Related --------------------------------------------------------- */}
      <section className="section-y bg-background">
        <div className="site-container">
          <RelatedLinks
            locale={locale}
            heading={locale === "ar" ? "صفحات ذات صلة" : "Related pages"}
            links={content.related}
          />
        </div>
      </section>
    </>
  );
}
