import Link from "next/link";
import { ArrowRightIcon, InfoIcon } from "lucide-react";

import { DIRECTIONS } from "@/lib/content/cross-border/dammam-dubai";
import { rates } from "@/lib/content/long-haul/fares";
import { href, type RouteKey } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "cn";

/**
 * The same road, two prices.
 *
 * ## Why this component exists
 *
 * Dammam ⇄ Dubai is the only route on the owner's rate card priced with a
 * `→` in each direction at two different figures — 4,000 out, 4,500 back,
 * same vehicle, same 850 km, same crossing. That is strange enough that
 * hiding it would be the wrong call twice over: strange things are what a
 * reader remembers, and a customer who discovers the second figure after
 * reading the first feels misled even when nothing was concealed.
 *
 * So both figures are on both pages, side by side, with the reader's own
 * direction marked. The page they are on is emphasised in palm; the other
 * direction is a plain card that links across. Neither is hidden and neither
 * is buried below a fold.
 *
 * ## Where the numbers come from
 *
 * `rates`, via the two `RateKey`s on `DIRECTIONS` — never from a string in a
 * content file. That is the standing rule for every fare on this site, and
 * it matters more here than anywhere: a component whose entire subject is
 * that two numbers differ must not be able to drift from the card that sets
 * them. Change the sheet, change `fares.ts`, and both pages follow.
 *
 * A figure that is not a number renders nothing at all rather than "Ask us".
 * The card prints a number for both of these rows today, and if it ever
 * stops, a panel arguing about a difference between two absent figures would
 * be nonsense — better it collapses to the prose.
 */
function priceOf(rateKey: keyof typeof rates): number | null {
  const fare = rates[rateKey]?.fares?.fullSuv;
  return typeof fare === "number" ? fare : null;
}

function DirectionCard({
  locale,
  current,
  label,
  note,
  price,
  routeKey,
}: {
  locale: Locale;
  current: boolean;
  label: string;
  note: string;
  price: number | null;
  routeKey: RouteKey;
}) {
  const body = (
    <>
      <p
        className={cn(
          "text-eyebrow",
          current ? "text-brass" : "text-palm-deep"
        )}
      >
        {current
          ? locale === "ar"
            ? "اتجاهك"
            : "Your direction"
          : locale === "ar"
            ? "الاتجاه الآخر"
            : "The other way"}
      </p>

      <p
        className={cn(
          "mt-3 text-base font-semibold",
          current ? "text-white" : "text-ink"
        )}
      >
        {label}
      </p>

      {price === null ? null : (
        <p
          className={cn(
            "numeric text-display mt-4",
            current ? "text-white" : "text-ink"
          )}
        >
          {locale === "ar"
            ? `${price.toLocaleString("en-US")} ريال`
            : `${price.toLocaleString("en-US")} SAR`}
        </p>
      )}

      <p
        className={cn(
          "mt-3 text-sm leading-relaxed",
          current ? "text-white/75" : "text-ink/70"
        )}
      >
        {note}
      </p>
    </>
  );

  if (current) {
    return (
      <div className="rounded-3xl bg-palm-deep p-7 lg:p-9">{body}</div>
    );
  }

  return (
    <Link
      href={href(locale, routeKey)}
      className="lift group block rounded-3xl bg-card p-7 ring-1 ring-ink/10 lg:p-9"
    >
      {body}
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-palm-deep">
        {locale === "ar" ? "افتح هذه الصفحة" : "Open that page"}
        <ArrowRightIcon
          aria-hidden
          className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
        />
      </span>
    </Link>
  );
}

export function DirectionPrice({
  locale,
  current,
}: {
  locale: Locale;
  /** Which of the two directions the reader is on. */
  current: "outbound" | "inbound";
}) {
  const { outbound, inbound } = DIRECTIONS;

  return (
    <div>
      <div className="max-w-3xl">
        <h2 className="text-h2 text-balance text-ink">
          {DIRECTIONS.heading[locale]}
        </h2>
        <p className="text-lead mt-5 text-pretty text-muted-foreground">
          {DIRECTIONS.lead[locale]}
        </p>
      </div>

      <Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <DirectionCard
            locale={locale}
            current={current === "outbound"}
            label={outbound.label[locale]}
            note={outbound.note[locale]}
            price={priceOf(outbound.rateKey)}
            routeKey={outbound.routeKey}
          />
          <DirectionCard
            locale={locale}
            current={current === "inbound"}
            label={inbound.label[locale]}
            note={inbound.note[locale]}
            price={priceOf(inbound.rateKey)}
            routeKey={inbound.routeKey}
          />
        </div>
      </Reveal>

      <Reveal>
        <p className="mt-7 flex max-w-3xl items-start gap-3 rounded-xl bg-brass/12 p-6 text-sm leading-relaxed text-ink">
          <InfoIcon
            aria-hidden
            className="mt-0.5 size-4 shrink-0 text-brass-deep"
          />
          {DIRECTIONS.boundary[locale]}
        </p>
      </Reveal>

      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        {DIRECTIONS.footnote[locale]}
      </p>
    </div>
  );
}
