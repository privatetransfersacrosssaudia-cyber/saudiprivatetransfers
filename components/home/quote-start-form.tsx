import {
  ArrowRightIcon,
  CalendarIcon,
  MapPinIcon,
  MessageCircleIcon,
  NavigationIcon,
} from "lucide-react";

import { cn } from "cn";
import { locationOptions } from "@/lib/content/destinations";
import { homeCopy } from "@/lib/content/home-copy";
import { ui } from "@/lib/i18n/dictionary";
import { href } from "@/lib/i18n/routes";
import { whatsappUrl } from "@/lib/site";
import type { Locale } from "@/lib/i18n/config";

/**
 * The short journey starter that sits under the hero headline.
 *
 * Deliberately only the three things a visitor already knows: where from,
 * where to, and roughly when. Everything else — passengers, luggage, flight
 * number, contact details — is asked on the quote page, so the first screen
 * stays one glance wide.
 *
 * It is a plain `method="get"` form, not a Server Action, so the hero needs no
 * client JavaScript at all and the values arrive on the next page as ordinary
 * query parameters. Nothing is submitted or confirmed here.
 */
export function QuoteStartForm({
  locale,
  idPrefix = "",
  className,
}: {
  locale: Locale;
  /**
   * Namespaces the field ids. The hero and the site-wide band both render
   * this form, so on the home page there are two of them in one document —
   * without a prefix the second set of `id`/`htmlFor` pairs would collide and
   * every label would point at the first form's inputs.
   */
  idPrefix?: string;
  className?: string;
}) {
  const copy = homeCopy.starter;
  const whatsapp = whatsappUrl(ui.whatsappPrefill[locale]);
  const p = idPrefix ? `${idPrefix}-` : "";
  const listId = `quote-start-locations-${idPrefix || "hero"}-${locale}`;

  return (
    <form
      action={href(locale, "getQuote")}
      method="get"
      className={cn(
        "rounded-2xl bg-card p-4 text-start shadow-2xl ring-1 ring-ink/10 sm:p-5",
        className
      )}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_11rem_auto] lg:items-end">
        <StartField
          htmlFor={`${p}pickup`}
          label={copy.pickup[locale]}
          icon={<MapPinIcon aria-hidden className="size-3.5 text-palm" />}
        >
          <input
            id={`${p}pickup`}
            name="pickup"
            required
            list={listId}
            autoComplete="off"
            placeholder={copy.pickupPlaceholder[locale]}
            className={controlClass}
          />
        </StartField>

        <StartField
          htmlFor={`${p}dropoff`}
          label={copy.dropoff[locale]}
          icon={<NavigationIcon aria-hidden className="size-3.5 text-palm" />}
        >
          <input
            id={`${p}dropoff`}
            name="dropoff"
            required
            list={listId}
            autoComplete="off"
            placeholder={copy.dropoffPlaceholder[locale]}
            className={controlClass}
          />
        </StartField>

        <StartField
          htmlFor={`${p}date`}
          label={copy.date[locale]}
          icon={<CalendarIcon aria-hidden className="size-3.5 text-palm" />}
        >
          <input
            id={`${p}date`}
            name="date"
            type="date"
            className={controlClass}
          />
        </StartField>

        {/* Suggestions, not a closed list — any Saudi address is valid. */}
        <datalist id={listId}>
          {locationOptions[locale].map((option) => (
            <option key={option} value={option} />
          ))}
        </datalist>

        <button
          type="submit"
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-palm px-7 text-sm font-semibold text-white transition-colors hover:bg-palm-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {copy.submit[locale]}
          <ArrowRightIcon
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
          />
        </button>
      </div>

      {/*
        The note and the WhatsApp alternative share the last row.

        This form is the one call to action on every page — the hero renders
        it and so does the band above the footer — so it is the single most
        valuable place to offer the other channel. A visitor who will not
        fill in three fields is not lost here; they get a thread instead.

        It is an anchor, not a second submit, so it cannot post the form by
        accident, and it is deliberately quieter than the primary button:
        the written quotation is still the better answer for a price.
      */}
      <div className="mt-3.5 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <p className="text-center text-xs text-muted-foreground sm:text-start">
          {copy.note[locale]}
        </p>

        {whatsapp ? (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg bg-[#25D366] px-3.5 text-xs font-semibold text-[#0b3d25] transition-colors hover:bg-[#1eb855] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <MessageCircleIcon aria-hidden className="size-3.5 shrink-0" />
            {ui.askOnWhatsapp[locale]}
          </a>
        ) : null}
      </div>
    </form>
  );
}

const controlClass =
  "h-12 w-full rounded-lg border border-input bg-transparent px-3 text-sm text-ink transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40";

function StartField({
  htmlFor,
  label,
  icon,
  children,
}: {
  htmlFor: string;
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-muted-foreground uppercase"
      >
        {icon}
        {label}
      </label>
      {children}
    </div>
  );
}
