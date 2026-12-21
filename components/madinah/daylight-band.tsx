"use client";

import * as React from "react";
import { Coordinates, CalculationMethod, PrayerTimes } from "adhan";

import { madinahToAlUla } from "@/lib/content/madinah-region/alula-road";
import type { Locale } from "@/lib/i18n/config";

/**
 * Today's daylight at AlUla, and the hour it implies for leaving Madinah.
 *
 * ## Why this is computed and not written
 *
 * Sunset at AlUla moves by about an hour and three quarters across the year —
 * roughly 17:40 at the winter solstice against 19:25 at the summer one. A
 * sentence saying "leave by early afternoon" is therefore right for part of
 * the year and wrong for the rest, and a figure baked in at build time would
 * be stale within a fortnight. Working it out on the reader's device is the
 * only arrangement that is correct on the day they read it, with no scheduled
 * rebuild and no third-party request per visit.
 *
 * ## Why `useSyncExternalStore`
 *
 * Same reasoning as components/riyadh/prayer-times.tsx, and the same hook for
 * the same reason: a value the server cannot know and the client can.
 * `getServerSnapshot` returns null, the prerendered HTML carries the
 * placeholder, hydration matches, and the times appear on the client. The
 * snapshot is a date string rather than the computed times, because the
 * snapshot has to be stable between reads and a freshly built object is not.
 *
 * ## AlUla's day, and AlUla's clock
 *
 * The times describe AlUla, so both the date they are computed for and the
 * clock they are printed on go through `Asia/Riyadh` explicitly. A reader in
 * London at 23:00 is already on AlUla's tomorrow; their own `new Date()`
 * would otherwise yield yesterday's figures labelled as today's.
 *
 * ## Why sunrise and sunset come from a prayer-time library
 *
 * `adhan` is already a dependency, and sunrise and sunset are the astronomical
 * events every prayer-time calculation is built on — `sunrise` is sunrise, and
 * `maghrib` is sunset. No separate library earns its place here. The Umm
 * al-Qura method is passed because the constructor requires one; it sets the
 * twilight angles used for Fajr and Isha, which this component never reads,
 * so it has no bearing on the two figures shown.
 *
 * ## The departure time is arithmetic, and says so
 *
 * Sunset minus the upper bound of the published driving range. It is not a
 * promise about traffic or a guarantee of arrival, and the copy beneath it
 * says what it is rather than letting a precise-looking clock time imply
 * more than it knows.
 */

/** AlUla: 26.6089 N, 37.9236 E — English Wikipedia, "Al-Ula". */
const ALULA = { latitude: 26.6089, longitude: 37.9236 };
const TIME_ZONE = "Asia/Riyadh";

/** Nothing to subscribe to: the day turns far more slowly than a visit lasts. */
const subscribe = () => () => {};

/** AlUla's calendar date as `YYYY-MM-DD` — stable across reads within a day. */
const alulaToday = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

/** The server cannot know the reader's day, so it declares that it cannot. */
const noServerSnapshot = () => null;

export function AlUlaDaylightBand({ locale }: { locale: Locale }) {
  const copy = madinahToAlUla.daylight;
  const today = React.useSyncExternalStore(
    subscribe,
    alulaToday,
    noServerSnapshot
  );

  const computed = React.useMemo(() => {
    if (!today || !copy) return null;

    const [year, month, day] = today.split("-").map(Number);
    // Midday, so no offset applied to this local Date can push it onto a
    // neighbouring day before the calculation reads its date parts.
    const date = new Date(year, month - 1, day, 12);

    const times = new PrayerTimes(
      new Coordinates(ALULA.latitude, ALULA.longitude),
      date,
      CalculationMethod.UmmAlQura()
    );

    const leaveBy = new Date(
      times.maghrib.getTime() - copy.driveHours * 60 * 60 * 1000
    );

    // Latin digits in both locales, matching the rest of the site's figures.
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
                working. A pale tint read as the *less* important card against
                this section's sand background — the white ones looked
                brighter and therefore louder — so the emphasis is carried by
                a dark fill rather than by a tint.
              */
              /*
                `order-first` on narrow screens only. Stacked in source order
                the answer lands third, below two cards of working, and on a
                phone that is two scrolls before the reader reaches the one
                figure the section exists to give. Across the three columns
                there is no such cost, and sunrise → sunset → departure is
                then the argument in reading order.
              */
              className={
                row.lead
                  ? "order-first rounded-2xl bg-palm-deep p-5 ring-1 ring-palm-deep sm:order-none"
                  : "rounded-2xl border border-border bg-card p-5"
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
