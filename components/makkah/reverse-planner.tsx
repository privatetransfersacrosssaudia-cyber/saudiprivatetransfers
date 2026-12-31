"use client";

import * as React from "react";
import { ArrowDownIcon, ArrowRightIcon, ClockIcon } from "lucide-react";

import { taifToJeddah } from "@/lib/content/makkah-region/jeddah-road";
import type { Locale } from "@/lib/i18n/config";

/**
 * Work the journey backwards: you name the hour you want to be there, this
 * names the hour the car leaves Taif.
 *
 * ## Why this page gets a tool rather than a table
 *
 * The other three pages on this escarpment all tell the reader something.
 * This one has to do a sum for them, because the sum is different for every
 * reader. Almost everyone coming down to Jeddah is working to a deadline
 * they already know — a flight, a train, a meeting — and what they do not
 * know is what time that makes the car leave. A static table would have to
 * guess their hour; an input does not have to guess anything.
 *
 * ## The line it does not cross
 *
 * It subtracts the drive. That is all it does. It does not add check-in
 * time, security queues, or an airline's advice about how early to arrive,
 * because no operator source for this airport has ever been readable and
 * inventing one is the single way a tool like this could get somebody to a
 * closed gate. The reader supplies the hour they want to be at the airport;
 * we supply the drive. The copy says so beside the answer, not underneath
 * it in grey.
 *
 * ## Why there is no clock in here
 *
 * No `Date.now()`, no current time, no "today". The answer depends only on
 * the hour the reader types, so the component is pure, renders identically
 * on the server and the client, and needs no `useSyncExternalStore` and no
 * hydration placeholder — which the two live bands elsewhere on this site
 * both do need. The one piece of state is what the reader typed.
 *
 * ## Crossing midnight
 *
 * An early flight is the normal case here, and subtracting two and a half
 * hours from 06:00 lands at 03:30 the same morning, which is fine. From
 * 01:00 it lands the previous evening, which is not obvious and would
 * otherwise be read as "half past ten this morning". So the component
 * detects the wrap and labels it rather than quietly printing a time on the
 * wrong day.
 */

/** Minutes since midnight, or null if the input is empty or malformed. */
function parseTime(value: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) return null;
  return hours * 60 + minutes;
}

/**
 * A 24-hour clock time, built by hand rather than through `Intl`.
 *
 * These minutes are not a moment in time — there is no date and no zone,
 * only an hour the reader typed — so formatting them through a locale would
 * mean inventing a day to hang them on. Latin digits and a leading zero in
 * both languages, which is how every other figure on this site is set.
 */
function formatMinutes(total: number): string {
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(hours)}:${pad(minutes)}`;
}

/**
 * The same minute on a 12-hour clock.
 *
 * `<input type="time">` is rendered by the browser, which in most locales
 * shows "07:00 am" — so a bare 24-hour answer beside it can be read as the
 * afternoon. On a page about catching a flight that is not an acceptable
 * ambiguity, so the answer gives the figure and then spells it out.
 */
function formatMeridiem(total: number, locale: Locale): string {
  const hours24 = Math.floor(total / 60);
  const minutes = total % 60;
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const suffix =
    hours24 < 12
      ? locale === "ar"
        ? "ص"
        : "am"
      : locale === "ar"
        ? "م"
        : "pm";
  return `${hours12}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

/** A sensible hour to open on: an early-morning departure, the common case. */
const DEFAULT_ARRIVAL = "07:00";

export function ReversePlanner({ locale }: { locale: Locale }) {
  const copy = taifToJeddah.reversePlan;
  const [arrival, setArrival] = React.useState(DEFAULT_ARRIVAL);

  const parsed = parseTime(arrival);

  const result = React.useMemo(() => {
    if (parsed === null || !copy) return null;
    const driveMinutes = Math.round(copy.driveHours * 60);
    const raw = parsed - driveMinutes;
    const minutes = ((raw % 1440) + 1440) % 1440;
    return {
      depart: formatMinutes(minutes),
      meridiem: formatMeridiem(minutes, locale),
      previousDay: raw < 0,
    };
  }, [parsed, copy, locale]);

  if (!copy) return null;

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center">
      <div className="lift rounded-2xl border border-border bg-card p-6">
        <label
          htmlFor="reverse-arrival"
          className="text-xs font-semibold tracking-[0.08em] text-muted-foreground uppercase"
        >
          {copy.arriveLabel[locale]}
        </label>
        <div className="mt-3 flex items-center gap-3">
          <ClockIcon aria-hidden className="size-5 shrink-0 text-palm" />
          <input
            id="reverse-arrival"
            type="time"
            value={arrival}
            onChange={(event) => setArrival(event.target.value)}
            className="numeric w-full rounded-lg border border-input bg-background px-3 py-2.5 text-2xl font-semibold text-ink tabular-nums focus-visible:border-palm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-palm"
          />
        </div>
      </div>

      {/*
        The connector. Decorative: the two labelled cards either side carry
        the meaning, and the drive being subtracted is written out rather
        than left for the reader to infer from two clock times.
      */}
      <div className="flex items-center justify-center gap-3 lg:flex-col">
        {/*
          Two icons rather than one rotated icon. `rotate` and `scale` are
          separate properties and compose in that order, so an `-scale-x-100`
          applied after a `-rotate-90` mirrors along the already-rotated axis
          — vertically on screen, which does nothing visible to an arrow and
          leaves it pointing the wrong way in Arabic. An unrotated arrow
          mirrors correctly, which is how the rest of the site does it.
        */}
        <ArrowDownIcon
          aria-hidden
          className="size-6 shrink-0 text-brass-deep lg:hidden"
        />
        <ArrowRightIcon
          aria-hidden
          className="hidden size-6 shrink-0 text-brass-deep rtl:-scale-x-100 lg:block"
        />
        <p className="max-w-[12rem] text-center text-xs leading-relaxed text-muted-foreground">
          {copy.driveLabel[locale]}
        </p>
      </div>

      {/*
        `aria-live` so the answer is announced when the reader changes the
        hour, rather than silently rewriting itself behind them.
      */}
      <div
        aria-live="polite"
        className="rounded-2xl bg-palm-deep p-6 ring-1 ring-palm-deep"
      >
        <p className="text-xs font-semibold tracking-[0.08em] text-white/70 uppercase">
          {copy.departLabel[locale]}
        </p>
        <p className="numeric mt-3 text-4xl font-semibold text-white tabular-nums">
          {result ? result.depart : "—"}
        </p>
        {result ? (
          <p className="numeric mt-1 text-sm text-white/70">{result.meridiem}</p>
        ) : null}
        {result?.previousDay ? (
          <p className="mt-2 text-sm font-medium text-brass">
            {copy.previousDayLabel[locale]}
          </p>
        ) : null}
      </div>
    </div>
  );
}
