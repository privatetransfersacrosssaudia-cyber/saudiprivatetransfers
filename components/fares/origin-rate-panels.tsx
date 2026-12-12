import { MessageCircleIcon } from "lucide-react";

import {
  askLabel,
  rates,
  vehicleCatalogue,
  type RateKey,
  type RouteRate,
  type VehicleKey,
} from "@/lib/content/long-haul/fares";
import type { Bilingual, Locale } from "@/lib/i18n/config";
import { whatsappUrl } from "@/lib/site";
import { cn } from "cn";

const vehicleOrder: VehicleKey[] = ["sedan", "midSuv", "fullSuv", "van"];

/** See the note in `two-leg-rate-matrix.tsx`: the literal widens to a union. */
const rateOf = (key: RateKey): RouteRate => rates[key];

const copy = {
  sar: { en: "SAR", ar: "ريال" },
  ask: { en: "Ask on WhatsApp", ar: "اسأل عبر واتساب" },
};

export type OriginPanel = {
  id: string;
  rateKey: RateKey;
  /** The starting point, as the rate card names it. */
  label: Bilingual<string>;
  /** Where this particular record's price takes you. */
  endsAt: Bilingual<string>;
  /** Why this panel exists separately, where that is not obvious. */
  note?: Bilingual<string>;
  /** Accent, so neighbouring panels do not read as one block. */
  accent: "palm" | "brass" | "ink";
};

const accentBorder: Record<OriginPanel["accent"], string> = {
  palm: "border-s-palm",
  brass: "border-s-brass",
  ink: "border-s-ink/40",
};

/**
 * One panel per priced starting point, stacked.
 *
 * ## Why stacked panels rather than a comparison grid
 *
 * On the Dammam–Doha corridor the rate card holds three separate records:
 * Dammam to Doha, Al Khobar to Doha at a different figure, and Dammam to
 * the Salwa crossing. They are not two readings of one journey — they are
 * three offers — so putting them in a matrix would invite a subtraction
 * that means nothing. `TwoLegRateMatrix` exists for the case where two
 * columns genuinely compare; this is the other case, and it reads as a
 * list of what can be bought.
 *
 * Keeping the two components apart also keeps consecutive route pages from
 * looking like one template with the words swapped.
 *
 * ## Prices
 *
 * Read from `rates` by key, like every other fare component. No prop
 * accepts a figure: the rate card is the single source for what is
 * published, and a component that took prices in would quietly become a
 * second one.
 */
export function OriginRatePanels({
  locale,
  panels,
  className,
}: {
  locale: Locale;
  panels: OriginPanel[];
  className?: string;
}) {
  const ar = locale === "ar";

  return (
    <div className={cn("space-y-5", className)}>
      {panels.map((panel) => {
        const rate = rateOf(panel.rateKey);

        return (
          <section
            key={panel.id}
            aria-label={`${panel.label[locale]} — ${panel.endsAt[locale]}`}
            className={cn(
              "rounded-2xl border border-border border-s-4 bg-card p-6 lg:p-8",
              accentBorder[panel.accent],
            )}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3 className="font-heading text-xl text-ink">
                {panel.label[locale]}
                <span className="text-ink/45"> → </span>
                {panel.endsAt[locale]}
              </h3>
              <p className="numeric text-sm text-ink/60">
                {rate.distance?.[locale]}
                {rate.distance && rate.duration ? " · " : ""}
                {rate.duration?.[locale]}
              </p>
            </div>

            {panel.note ? (
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                {panel.note[locale]}
              </p>
            ) : null}

            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-5 sm:grid-cols-4">
              {vehicleOrder.map((key) => {
                const fare = rate.fares[key];
                return (
                  <div key={key}>
                    <dt className="text-xs uppercase tracking-wide text-ink/55">
                      {vehicleCatalogue[key].name[locale]}
                    </dt>
                    <dd
                      className={cn(
                        "numeric mt-1 font-heading text-xl",
                        fare === "ask" ? "text-ink/45" : "text-palm-deep",
                      )}
                    >
                      {fare === "ask"
                        ? askLabel[locale]
                        : `${fare.toLocaleString("en-US")} ${copy.sar[locale]}`}
                    </dd>
                  </div>
                );
              })}
            </dl>

            {(() => {
              const wa = whatsappUrl(
                ar
                  ? `السلام عليكم، أرغب في عرض سعر لرحلة خاصة من ${panel.label.ar} إلى ${panel.endsAt.ar}.`
                  : `Hello, I would like a quote for a private transfer from ${panel.label.en} to ${panel.endsAt.en}.`,
              );
              return wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-[#25D366] px-5 text-sm font-semibold text-[#07351b] transition-opacity hover:opacity-90"
                >
                  <MessageCircleIcon aria-hidden className="size-4" />
                  {copy.ask[locale]}
                </a>
              ) : null;
            })()}
          </section>
        );
      })}
    </div>
  );
}
