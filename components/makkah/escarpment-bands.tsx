"use client";

import * as React from "react";
import { Coordinates, CalculationMethod, PrayerTimes } from "adhan";

import { taifToMakkah } from "@/lib/content/makkah-region/makkah-road";
import { makkahToTaif } from "@/lib/content/makkah-region/taif-road";
import type { Locale } from "@/lib/i18n/config";

/**
 * The two live bands on the escarpment pages, sharing one calculation.
 *
 * ## Why these are computed and not written
 *
 * Prayer times move by a minute or two every day. Every page on this site is
 * prerendered, so a time baked in at build is the build day's time, served
 * confidently and wrongly until the next deploy — plainly incorrect within a
 * fortnight about something people time their travel around. Working it out
 * on the reader's device is the only arrangement that is right on the day
 * they read it, with no scheduled rebuild and no third-party request a visit.
 *
 * ## Why `useSyncExternalStore` rather than an effect
 *
 * The divergence that hook exists for: a value the server cannot know and
 * the client can. `getServerSnapshot` returns null, so the prerendered HTML
 * carries the placeholder and hydration matches; the client snapshot is then
 * read and the times appear. Setting state from an effect would do the same
 * job by way of a render React has to be told to forgive, and the lint rule
 * forbidding it is right.
 *
 * The snapshot is a date string, not the computed times — it has to be
 * stable between reads, and a freshly built object never is.
 *
 * ## Saudi Arabia's day, not the reader's
 *
 * The times describe places in Saudi Arabia, so both the date they are
 * computed for and the clock they are printed on go through `Asia/Riyadh`
 * explicitly. A reader in London at 23:00 is already on Makkah's tomorrow;
 * their own `new Date()` would yield yesterday's figures labelled as today's.
 *
 * ## Why two components rather than one with a flag
 *
 * They answer different questions and are not interchangeable. The board
 * states Taif's times; the table subtracts the drive from Makkah's and gives
 * a departure hour. A single component with a mode switch would make it
 * tempting to put both on both pages, which is exactly the templating the
 * route pages are written to avoid.
 */

/** Makkah: 21.4225 N, 39.8233 E — English Wikipedia, "Mecca". */
const MAKKAH = { latitude: 21.4225, longitude: 39.82333 };
/** Taif: 21.2751 N, 40.4062 E — English Wikipedia, "Ta'if". */
const TAIF = { latitude: 21.27509, longitude: 40.40616 };

const TIME_ZONE = "Asia/Riyadh";

/** Nothing to subscribe to: the day turns far more slowly than a visit lasts. */
const subscribe = () => () => {};

/** The local calendar date as `YYYY-MM-DD` — stable across reads within a day. */
const localToday = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

/** The server cannot know the reader's day, so it declares that it cannot. */
const noServerSnapshot = () => null;

/**
 * The current minute, as an integer, for deciding which departure times have
 * already passed.
 *
 * It goes through a store rather than a bare `Date.now()` inside the memo for
 * two reasons. The lint rule is right that calling an impure function during
 * render produces results that change on any re-render React happens to do;
 * and a snapshot has to be stable between reads, which a millisecond
 * timestamp is not and a minute number is. The happy side effect is that the
 * table now actually updates: sit on this page through a departure time and
 * the row dims itself.
 */
const subscribeMinute = (onStoreChange: () => void) => {
  const id = setInterval(onStoreChange, 30_000);
  return () => clearInterval(id);
};

const currentMinute = () => Math.floor(Date.now() / 60_000);

/** Latin digits in both locales, matching the rest of the site's figures. */
function clockFor(locale: Locale) {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-SA-u-nu-latn" : "en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: TIME_ZONE,
  });
}

function dateLabelFor(locale: Locale, date: Date) {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar" : "en-GB", {
    timeZone: TIME_ZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
}

/**
 * Builds the `PrayerTimes` for a place on the reader's current Saudi day.
 *
 * Midday is used as the Date's hour so that no offset applied to this local
 * `Date` can push it onto a neighbouring day before the library reads its
 * date parts. The Umm al-Qura method sets the twilight angles used for Fajr
 * and Isha; it is the convention in use in the Kingdom.
 */
function timesFor(today: string, place: { latitude: number; longitude: number }) {
  const [year, month, day] = today.split("-").map(Number);
  const date = new Date(year, month - 1, day, 12);
  return {
    date,
    times: new PrayerTimes(
      new Coordinates(place.latitude, place.longitude),
      date,
      CalculationMethod.UmmAlQura(),
    ),
  };
}

// ---------------------------------------------------------------------------

/**
 * Today's six times at Taif, stated and nothing more.
 *
 * Carried by `/makkah-to-taif/`, where the useful fact is what hour it will
 * be at the top when you arrive.
 */
export function TaifPrayerBoard({ locale }: { locale: Locale }) {
  const copy = makkahToTaif.prayerBoard;
  const today = React.useSyncExternalStore(subscribe, localToday, noServerSnapshot);

  const computed = React.useMemo(() => {
    if (!today || !copy) return null;
    const { date, times } = timesFor(today, TAIF);
    const clock = clockFor(locale);
    return {
      label: dateLabelFor(locale, date),
      fajr: clock.format(times.fajr),
      sunrise: clock.format(times.sunrise),
      dhuhr: clock.format(times.dhuhr),
      asr: clock.format(times.asr),
      maghrib: clock.format(times.maghrib),
      isha: clock.format(times.isha),
    };
  }, [today, locale, copy]);

  if (!copy) return null;

  const order = ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"] as const;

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

        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {order.map((key) => (
            <div
              key={key}
              className="rounded-xl border border-border bg-card px-4 py-4 text-center"
            >
              <dt className="text-xs font-semibold tracking-[0.08em] text-muted-foreground uppercase">
                {copy.labels[key][locale]}
              </dt>
              <dd className="numeric mt-2 text-2xl font-semibold text-ink tabular-nums">
                {computed ? computed[key] : "—"}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
        {copy.method[locale]}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------

/**
 * Today's five prayers at Makkah, each with the latest hour to leave Taif.
 *
 * Carried by `/taif-to-makkah/`, where the departure hour is the page's whole
 * argument. A row whose departure time has already passed where the reader is
 * standing is dimmed and labelled rather than removed: a reader at 14:00 who
 * sees Fajr struck through has learned something about tomorrow morning,
 * where a reader shown three rows has only learned that the table is short.
 */
export function MakkahArrivalTable({ locale }: { locale: Locale }) {
  const copy = taifToMakkah.prayerArrival;
  const today = React.useSyncExternalStore(subscribe, localToday, noServerSnapshot);
  const minute = React.useSyncExternalStore(
    subscribeMinute,
    currentMinute,
    noServerSnapshot,
  );

  const computed = React.useMemo(() => {
    if (!today || minute === null || !copy) return null;

    const { date, times } = timesFor(today, MAKKAH);
    const clock = clockFor(locale);
    const driveMs = copy.driveHours * 60 * 60 * 1000;
    const now = minute * 60_000;

    /*
      Tomorrow's figures too, for the rows whose departure today has gone.
      Derived from the same date string rather than from `Date.now()`, so
      the whole calculation stays pure and stable between reads.
    */
    const tomorrowKey = new Intl.DateTimeFormat("en-CA", {
      timeZone: TIME_ZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date(date.getTime() + 24 * 60 * 60 * 1000));
    const { times: tomorrow } = timesFor(tomorrowKey, MAKKAH);

    const order = ["fajr", "dhuhr", "asr", "maghrib", "isha"] as const;

    const rows = order.map((key) => {
      const todayAt = times[key];
      const gone = todayAt.getTime() - driveMs < now;
      const at = gone ? tomorrow[key] : todayAt;
      return {
        key,
        at: clock.format(at),
        leaveBy: clock.format(new Date(at.getTime() - driveMs)),
        nextDay: gone,
      };
    });

    /*
      By the evening every departure has gone and the whole table is on
      tomorrow. Dating the band today and then marking all five rows
      "tomorrow" says the same thing twice and contradicts itself once, so
      in that case the band simply carries tomorrow's date and the chips
      come off. They reappear the moment the table is mixed, which is the
      only time they carry information.
    */
    const allNextDay = rows.every((row) => row.nextDay);

    return {
      label: dateLabelFor(
        locale,
        allNextDay ? new Date(date.getTime() + 24 * 60 * 60 * 1000) : date,
      ),
      rows: allNextDay
        ? rows.map((row) => ({ ...row, nextDay: false }))
        : rows,
    };
  }, [today, minute, locale, copy]);

  if (!copy) return null;

  const order = ["fajr", "dhuhr", "asr", "maghrib", "isha"] as const;
  const rows =
    computed?.rows ??
    order.map((key) => ({ key, at: "—", leaveBy: "—", nextDay: false }));

  return (
    <div>
      <div aria-live="polite">
        <p className="text-eyebrow text-brass-deep">
          {computed ? computed.label : copy.loading[locale]}
        </p>

        {/*
          A real table, because this is tabular data with two headers that
          mean different things, and a grid of cards would lose the pairing
          between a prayer and the hour it implies.
        */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[18rem] border-collapse text-start">
            <thead>
              <tr className="border-b border-border">
                <th
                  scope="col"
                  className="py-3 pe-3 text-start text-[0.65rem] font-semibold tracking-[0.08em] text-muted-foreground uppercase sm:pe-4 sm:text-xs"
                >
                  {copy.columns.prayer[locale]}
                </th>
                <th
                  scope="col"
                  className="py-3 pe-4 text-start text-xs font-semibold tracking-[0.08em] text-muted-foreground uppercase"
                >
                  {copy.columns.at[locale]}
                </th>
                <th
                  scope="col"
                  className="py-3 text-start text-[0.65rem] font-semibold tracking-[0.08em] text-palm-deep uppercase sm:text-xs"
                >
                  {copy.columns.leaveBy[locale]}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.key}
                  className="border-b border-border/70"
                >
                  <th
                    scope="row"
                    className="py-4 pe-3 text-start text-sm font-semibold text-ink sm:pe-4 sm:text-[0.95rem]"
                  >
                    {copy.prayers[row.key][locale]}
                    {row.nextDay ? (
                      <span className="ms-0 block text-xs font-medium text-brass-deep sm:ms-2 sm:inline sm:align-middle">
                        {copy.nextDayLabel[locale]}
                      </span>
                    ) : null}
                  </th>
                  <td className="numeric py-4 pe-3 text-base text-muted-foreground tabular-nums sm:pe-4 sm:text-lg">
                    {row.at}
                  </td>
                  <td className="numeric py-4 text-xl font-semibold text-palm-deep tabular-nums sm:text-2xl">
                    {row.leaveBy}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
        {copy.method[locale]}
      </p>
    </div>
  );
}
