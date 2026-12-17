"use client";

import * as React from "react";
import { Coordinates, CalculationMethod, PrayerTimes } from "adhan";

import { riyadhHub } from "@/lib/content/riyadh/hub";
import type { Locale } from "@/lib/i18n/config";

/**
 * Today's prayer times for Riyadh, worked out on the visitor's own device.
 *
 * ## Why this is not computed on the server
 *
 * Every page here is prerendered at build time. A time calculated during the
 * build is the build day's time, and it would then be served, confidently and
 * wrongly, until the next deploy. Prayer times move by a minute or two a day,
 * so within a fortnight the page would be plainly incorrect about something
 * people time their day around.
 *
 * Calculating in the browser is the only arrangement that is right every day
 * without a scheduled rebuild or a third-party request on every visit.
 *
 * ## Why `useSyncExternalStore` rather than an effect
 *
 * This is exactly the divergence that hook exists for: a value the server
 * cannot know and the client can. `getServerSnapshot` returns null, so the
 * prerendered HTML carries a placeholder and hydration matches it; the client
 * snapshot is then read and the times appear. Setting state from an effect
 * would do the same job by way of a second render React has to be told to
 * forgive, and the lint rule that forbids it is right.
 *
 * The snapshot is Riyadh's date as a string, not the computed times. It has
 * to be a value that is stable between reads or React will re-render without
 * end; a string is, and a freshly built array of times would not be. The
 * times are derived from it below.
 *
 * ## Riyadh's day, not the reader's
 *
 * The times are for Riyadh, so the date they are computed for has to be
 * Riyadh's date and the clock they are printed on has to be Riyadh's clock.
 * A visitor reading this in London at 23:00 is already on Riyadh's tomorrow,
 * and their own `new Date()` would otherwise produce yesterday's times
 * labelled as today's. Both go through `Asia/Riyadh` explicitly.
 *
 * ## Method
 *
 * Umm al-Qura, the convention Saudi Arabia itself uses, with the standard
 * (Shafi) Asr that method implies. The calculation is astronomical rather
 * than a published timetable, so a result can differ from a given mosque's
 * board by a minute or two — which is why the copy beside it calls these
 * indicative and tells the reader to confirm locally.
 */

const RIYADH = { latitude: 24.7136, longitude: 46.6753 };
const TIME_ZONE = "Asia/Riyadh";
const ORDER = ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"] as const;

/** Nothing to subscribe to: the day changes far more slowly than a visit. */
const subscribe = () => () => {};

/** Riyadh's calendar date as `YYYY-MM-DD` — stable across reads within a day. */
const riyadhToday = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

/** The server cannot know the reader's day, so it declares that it cannot. */
const noServerSnapshot = () => null;

export function RiyadhPrayerTimes({
  locale,
  tone = "default",
}: {
  locale: Locale;
  /** `invert` for the dark band on the Riyadh hub, where it sits on a photograph. */
  tone?: "default" | "invert";
}) {
  const copy = riyadhHub.visitorInfo.prayer;
  const invert = tone === "invert";
  const today = React.useSyncExternalStore(
    subscribe,
    riyadhToday,
    noServerSnapshot
  );

  const computed = React.useMemo(() => {
    if (!today) return null;

    const [year, month, day] = today.split("-").map(Number);
    // Midday, so no timezone offset applied to this local Date can push it
    // onto a neighbouring day before the calculation reads its date parts.
    const date = new Date(year, month - 1, day, 12);

    const times = new PrayerTimes(
      new Coordinates(RIYADH.latitude, RIYADH.longitude),
      date,
      CalculationMethod.UmmAlQura()
    );

    // Latin digits in both locales: the rest of the site sets numerals with
    // a `numeric` class and keeps figures legible to either reader.
    const clock = new Intl.DateTimeFormat(
      locale === "ar" ? "ar-SA-u-nu-latn" : "en-GB",
      { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: TIME_ZONE }
    );

    return {
      label: new Intl.DateTimeFormat(locale === "ar" ? "ar" : "en-GB", {
        timeZone: TIME_ZONE,
        weekday: "long",
        day: "numeric",
        month: "long",
      }).format(date),
      rows: ORDER.map((key) => ({ key, time: clock.format(times[key]) })),
    };
  }, [today, locale]);

  return (
    <div>
      {/*
        `aria-live` so a screen reader is told when the times arrive rather
        than being left on the placeholder it read a moment ago.
      */}
      <div aria-live="polite">
        {computed ? (
          <p className={invert ? "text-eyebrow text-brass" : "text-eyebrow text-brass-deep"}>
            {computed.label}
          </p>
        ) : (
          <p
            className={
              invert
                ? "text-eyebrow text-white/60"
                : "text-eyebrow text-muted-foreground"
            }
          >
            {copy.loading[locale]}
          </p>
        )}

        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
          {ORDER.map((key, index) => (
            <div
              key={key}
              className={
                invert
                  ? "border-s-2 border-brass/50 ps-3 leading-tight"
                  : "border-s-2 border-palm/30 ps-4 leading-tight"
              }
            >
              <dt
                className={
                  invert
                    ? "text-xs font-semibold tracking-[0.08em] text-white/60 uppercase"
                    : "text-xs font-semibold tracking-[0.08em] text-muted-foreground uppercase"
                }
              >
                {copy.labels[key][locale]}
              </dt>
              <dd
                className={
                  invert
                    ? "numeric mt-1.5 text-xl font-semibold text-white tabular-nums"
                    : "numeric mt-1.5 text-2xl font-semibold text-ink tabular-nums"
                }
              >
                {computed ? computed.rows[index].time : "—"}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <p
        className={
          invert
            ? "mt-6 text-xs leading-relaxed text-white/55"
            : "mt-6 text-xs leading-relaxed text-muted-foreground"
        }
      >
        {copy.method[locale]}
      </p>
    </div>
  );
}
