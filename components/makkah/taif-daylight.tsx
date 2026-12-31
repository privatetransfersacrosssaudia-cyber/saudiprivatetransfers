"use client";

import * as React from "react";
import { Coordinates, CalculationMethod, PrayerTimes } from "adhan";

import { jeddahToTaif } from "@/lib/content/jeddah/taif-road";
import type { Locale } from "@/lib/i18n/config";

/**
 * Today's daylight at Taif, and the hour it implies for leaving Jeddah.
 *
 * ## Why this page gets daylight rather than a prayer table
 *
 * Both escarpment pages already carry a live band built on prayer times —
 * `/makkah-to-taif/` states Taif's times, `/taif-to-makkah/` subtracts the
 * drive from Makkah's. A third would be the templating the route pages are
 * written to avoid, and it would also be answering a question this page's
 * reader did not ask. From the coast the thing that decides the departure
 * hour is light: the last twenty minutes of the drive are the Aqabat
 * al-Kurr, and the published advice on this site is that a driver who does
 * not know that road should not be meeting it for the first time in the
 * dark. Sunset at Taif moves by well over an hour across the year, so the
 * hour to leave Jeddah moves with it.
 *
 * ## Why it is computed rather than written
 *
 * The same reason as components/madinah/daylight-band.tsx, whose structure
 * this follows. Every page here is prerendered, so a figure baked in at
 * build time is the build day's figure, served confidently and wrongly
 * within a fortnight. Working it out on the reader's device is the only
 * arrangement that is right on the day they read it, with no scheduled
 * rebuild and no third-party request per visit.
 *
 * ## Why `useSyncExternalStore`
 *
 * A value the server cannot know and the client can. `getServerSnapshot`
 * returns null, so the prerendered HTML carries the placeholder and
 * hydration matches; the client snapshot is then read and the times appear.
 * The snapshot is a date string rather than the computed times, because a
 * snapshot has to be stable between reads and a freshly built object is not.
 *
 * ## Taif's day, and Taif's clock
 *
 * The times describe Taif, so both the date they are computed for and the
 * clock they are printed on go through `Asia/Riyadh` explicitly. A reader in
 * London at 23:00 is already on Taif's tomorrow; their own `new Date()`
 * would otherwise yield yesterday's figures labelled as today's.
 *
 * ## Why sunrise and sunset come from a prayer-time library
 *
 * `adhan` is already a dependency, and sunrise and sunset are the
 * astronomical events every prayer-time calculation is built on — `sunrise`
 * is sunrise and `maghrib` is sunset. The Umm al-Qura method is passed
 * because the constructor requires one; it sets the twilight angles used for
 * Fajr and Isha, which this component never reads.
 *
 * ## The departure time is arithmetic, and says so
 *
 * Sunset less the upper bound of the published driving range. It makes no
 * allowance for traffic leaving Jeddah, for a stop, or for a journey planned
 * around Makkah, and the copy beneath it says so rather than letting a
 * precise-looking clock time imply more than it knows.
 */

/** Taif: 21.2751 N, 40.4062 E — English Wikipedia, "Ta'if". */
const TAIF = { latitude: 21.27509, longitude: 40.40616 };
const TIME_ZONE = "Asia/Riyadh";

/** Nothing to subscribe to: the day turns far more slowly than a visit lasts. */
const subscribe = () => () => {};

/** Taif's calendar date as `YYYY-MM-DD` — stable across reads within a day. */
const taifToday = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

/** The server cannot know the reader's day, so it declares that it cannot. */
const noServerSnapshot = () => null;

export function TaifDaylightBand({ locale }: { locale: Locale }) {
  const copy = jeddahToTaif.daylight;
  const today = React.useSyncExternalStore(
    subscribe,
    taifToday,
    noServerSnapshot,
  );

  const computed = React.useMemo(() => {
    if (!today || !copy) return null;

    const [year, month, day] = today.split("-").map(Number);
    // Midday, so no offset applied to this local Date can push it onto a
    // neighbouring day before the calculation reads its date parts.
    const date = new Date(year, month - 1, day, 12);

    const times = new PrayerTimes(
      new Coordinates(TAIF.latitude, TAIF.longitude),
      date,
      CalculationMethod.UmmAlQura(),
    );

    const leaveBy = new Date(
      times.maghrib.getTime() - copy.driveHours * 60 * 60 * 1000,
    );

    // Latin digits in both locales, matching the rest of the site's figures.
    const clock = new Intl.DateTimeFormat(
      locale === "ar" ? "ar-SA-u-nu-latn" : "en-GB",
      { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: TIME_ZONE },
    );

    return {
      label: new Intl.DateTimeFormat(locale === "ar" ? "ar" : "en-GB", {
        timeZone: TIME_ZONE,
        weekday: "long",
        day: "numeric",
        month: "long",
      }).format(date),
      sunrise: clock.format(times.sunrise),
      sunset: clock.format(times.maghrib),
      leaveBy: clock.format(leaveBy),
    };
  }, [today, locale, copy]);

  if (!copy) return null;

  const rows = [
    { key: "sunrise" as const, value: computed?.sunrise, lead: false },
    { key: "sunset" as const, value: computed?.sunset, lead: false },
    { key: "leaveBy" as const, value: computed?.leaveBy, lead: true },
  ];

  return (
    <div>
      {/*
        `aria-live` so a screen reader is told when the times arrive rather
        than being left on the placeholder it read a moment ago.
      */}
      <div aria-live="polite">
        <p className="text-eyebrow text-brass-deep">
          {computed ? computed.label : copy.loading[locale]}
        </p>

        <dl className="mt-6 grid gap-5 sm:grid-cols-3">
          {rows.map((row) => (
            <div
              key={row.key}
              /*
                The departure card is the answer; the other two are the
                working. `order-first` on narrow screens only: stacked in
                source order the answer lands third, below two cards of
                working, which on a phone is two scrolls before the reader
                reaches the one figure the section exists to give. Across
                three columns there is no such cost, and sunrise → sunset →
                departure is then the argument in reading order.
              */
              className={
                row.lead
                  ? "lift order-first rounded-2xl bg-palm-deep p-5 ring-1 ring-palm-deep sm:order-none"
                  : "lift rounded-2xl border border-border bg-card p-5"
              }
            >
              <dt
                className={
                  row.lead
                    ? "text-xs font-semibold tracking-[0.08em] text-white/70 uppercase"
                    : "text-xs font-semibold tracking-[0.08em] text-muted-foreground uppercase"
                }
              >
                {copy.labels[row.key][locale]}
              </dt>
              <dd
                className={
                  row.lead
                    ? "numeric mt-2 text-4xl font-semibold text-white tabular-nums"
                    : "numeric mt-2 text-3xl font-semibold text-ink tabular-nums"
                }
              >
                {row.value ?? "—"}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
        {copy.method[locale]}
      </p>
    </div>
  );
}
