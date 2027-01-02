import Link from "next/link";
import { ArrowRightIcon, InfoIcon } from "lucide-react";

import { flightDisruption as content } from "@/lib/content/flight-disruption";
import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import { Reveal, RevealGroup } from "@/components/motion/reveal";

/**
 * The hours on the road.
 *
 * ## What it is
 *
 * Every journey this site prices, drawn on one shared scale of driving time,
 * grouped into four bands and ordered shortest first. It is the signature
 * element of `/flight-cancellation-transfers/` and the argument the page is
 * built on: a stranded traveller's real question is not "can I get a car",
 * it is "is the road worth it for my journey", and that is a question about
 * hours.
 *
 * ## Three decisions worth keeping
 *
 * **The bars share one scale across all four bands.** Grouping is for
 * reading; comparison is the point. A Dammam–Bahrain bar and a Jeddah–Dubai
 * bar are drawn against the same maximum, so the fourteen-hour journey looks
 * like what it is next to the one-hour one. Resetting the scale per band
 * would flatter the long routes, which is exactly the flattery this page
 * exists to refuse.
 *
 * **A cross-border journey ends in a dashed tail, and the tail is a fixed
 * width.** It represents the border, which is real time the traveller will
 * spend and which this project has never had a source for. Drawing it to any
 * length would be inventing a number; drawing it as a fixed open-ended stub
 * says "more time, amount unknown" honestly. The legend says so too, because
 * a visual convention nobody explains is just a decoration.
 *
 * **The bar is not the truth; the text beside it is.** `hours` is the upper
 * bound of a published range and exists only to set a width. The duration
 * string is what the rate card says, ranges and all, and it is rendered in
 * full on every row. No row ever shows `hours` as a number.
 *
 * ## RTL
 *
 * Nothing here needs mirroring logic. The track is a flex row and the bar a
 * block inside it, so both fill from the inline start — right in Arabic,
 * left in English — and the dashed tail follows the bar because it is the
 * next flex child, not an absolutely positioned one. The only direction-
 * specific utility on the page is the arrow on a row's link.
 */

const MIN_BAR_PERCENT = 7;
/**
 * The longest journey draws at 90%, not 100%, so the border stub and a sliver
 * of unfilled track still fit on the row. Every bar is scaled by the same
 * factor, so the comparison between them is untouched.
 */
const MAX_BAR_PERCENT = 90;

export function RoadHours({ locale }: { locale: Locale }) {
  const { scale, journeys, bands } = content;
  const max = Math.max(...journeys.map((j) => j.hours));

  return (
    <div>
      <div className="max-w-3xl">
        <h2 className="text-h2 text-balance text-ink">
          {scale.heading[locale]}
        </h2>
        <p className="text-lead mt-5 text-pretty text-muted-foreground">
          {scale.lead[locale]}
        </p>
      </div>

      {/* The legend. A convention nobody explains is a decoration. */}
      <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-2.5">
          <span aria-hidden className="h-2.5 w-10 rounded-full bg-palm" />
          {locale === "ar" ? "زمن القيادة" : "Driving time"}
        </span>
        <span className="inline-flex items-center gap-2.5">
          <span
            aria-hidden
            className="h-2.5 w-10 rounded-full border-2 border-dashed border-brass-deep/70"
          />
          {locale === "ar"
            ? "المعبر — وقت حقيقي، لا نقدّره"
            : "The border — real time, not estimated by us"}
        </span>
      </div>

      <div className="mt-12 space-y-12">
        {bands.map((band, bandIndex) => {
          const lower = bandIndex === 0 ? 0 : bands[bandIndex - 1].upTo;
          const rows = journeys.filter(
            (j) => j.hours > lower && j.hours <= band.upTo
          );
          if (rows.length === 0) return null;

          const isLongest = band.upTo > scale.thresholdAt;

          return (
            <section key={band.label.en} aria-label={band.label[locale]}>
              {/*
                The threshold is drawn as the seam between the last two bands
                rather than as a line floating over the bars. A vertical rule
                at a fixed percentage would have to be mirrored for Arabic and
                would sit on top of a bar at some widths; a band boundary
                carries the same meaning and survives both directions.
              */}
              {isLongest ? (
                <Reveal>
                  <p className="mb-6 flex items-start gap-3 rounded-xl bg-brass/12 p-4 text-sm font-semibold text-ink">
                    <InfoIcon
                      aria-hidden
                      className="mt-0.5 size-4 shrink-0 text-brass-deep"
                    />
                    {scale.thresholdLabel[locale]}
                  </p>
                </Reveal>
              ) : null}

              <Reveal>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-s-2 border-palm/30 ps-4">
                  <h3 className="text-base font-semibold text-ink">
                    {band.label[locale]}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {band.verdict[locale]}
                  </p>
                </div>
              </Reveal>

              <RevealGroup as="ul" className="mt-6 space-y-3.5">
                {rows.map((journey) => {
                  const percent = Math.max(
                    MIN_BAR_PERCENT,
                    (journey.hours / max) * MAX_BAR_PERCENT
                  );
                  const name = `${journey.from[locale]} — ${journey.to[locale]}`;

                  return (
                    <li
                      key={name + journey.duration.en}
                      className="lift rounded-xl bg-card p-4 ring-1 ring-ink/8 sm:p-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
                        {journey.routeKey ? (
                          <Link
                            href={href(locale, journey.routeKey)}
                            className="group inline-flex items-center gap-1.5 text-base font-semibold text-ink hover:text-palm-deep"
                          >
                            {name}
                            <ArrowRightIcon
                              aria-hidden
                              className="size-3.5 shrink-0 text-brass-deep transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                            />
                          </Link>
                        ) : (
                          <span className="text-base font-semibold text-ink">
                            {name}
                          </span>
                        )}
                        <span className="numeric text-sm text-muted-foreground">
                          {journey.distance[locale]}
                        </span>
                      </div>

                      {/*
                        One flex row: the filled bar, then the border stub
                        where there is one, then the unfilled remainder. The
                        stub has to sit immediately after the bar to read as
                        a continuation of the journey — parked at the far end
                        of a full-width track it looked like a separate mark
                        floating in the margin.
                      */}
                      <div aria-hidden className="mt-3 flex h-2.5 items-center gap-1">
                        <div
                          className="h-full rounded-full bg-palm"
                          style={{ width: `${percent}%` }}
                        />
                        {journey.border ? (
                          <span className="h-full w-9 shrink-0 rounded-full border-2 border-dashed border-brass-deep/70" />
                        ) : null}
                        <div className="h-full flex-1 rounded-full bg-ink/8" />
                      </div>

                      <p className="numeric mt-2.5 text-sm text-ink/75">
                        {journey.duration[locale]}
                      </p>
                    </li>
                  );
                })}
              </RevealGroup>
            </section>
          );
        })}
      </div>

      <p className="mt-10 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        {scale.footnote[locale]}
      </p>
    </div>
  );
}
