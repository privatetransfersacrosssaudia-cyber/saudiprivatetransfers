import { MessageCircleIcon } from "lucide-react";

import {
  askLabel,
  fareBasis,
  lowestFare,
  rates,
  vehicleCatalogue,
  type RateKey,
  type RouteRate,
  type VehicleKey,
} from "@/lib/content/long-haul/fares";
import type { Locale } from "@/lib/i18n/config";
import { whatsappUrl } from "@/lib/site";
import { cn } from "cn";

const vehicleOrder: VehicleKey[] = ["sedan", "midSuv", "fullSuv", "van"];

const copy = {
  heading: {
    en: "What this journey costs",
    ar: "كم تكلّف هذه الرحلة",
  },
  lead: {
    en: "One price for the whole vehicle, one way, not per seat. These are starting prices — the figure for your journey is confirmed in writing before anything is booked.",
    ar: "سعر واحد للمركبة كاملة، ذهابًا، لا لكل مقعد. وهذه أسعار بداية — ويُؤكَّد رقم رحلتك كتابةً قبل أي حجز.",
  },
  seats: { en: "up to", ar: "حتى" },
  passengers: { en: "passengers", ar: "ركاب" },
  from: { en: "From", ar: "من" },
  sar: { en: "SAR", ar: "ريال" },
};

/**
 * The published fare block.
 *
 * Deliberately one component rather than a design per page. A price is the
 * one thing on this site that should look identical everywhere: a reader who
 * has seen it once should not have to re-learn it, and a single source makes
 * it impossible for one page to drift into presenting a starting price as a
 * fixed total.
 *
 * It renders only from `rates`. There is no prop for passing a number in, so
 * no page can publish a figure that is not on the owner's rate card, and a
 * route with no record simply has no panel.
 *
 * `from` and `to` are used solely to prefill the WhatsApp message, so the
 * enquiry arrives naming the journey and the vehicle the reader tapped.
 */
export function FarePanel({
  locale,
  rateKey,
  from,
  to,
  heading,
  headingId,
  lead,
  className,
}: {
  locale: Locale;
  rateKey: RateKey;
  from: string;
  to: string;
  heading?: string;
  headingId?: string;
  lead?: string;
  className?: string;
}) {
  const ar = locale === "ar";
  const rate: RouteRate = rates[rateKey];
  const cheapest = lowestFare(rate);

  const waFor = (vehicle: string) =>
    whatsappUrl(
      ar
        ? `السلام عليكم، أرغب في عرض سعر لرحلة خاصة من ${from} إلى ${to} بمركبة من فئة ${vehicle}.`
        : `Hello, I would like a quote for a private transfer from ${from} to ${to} in the ${vehicle} category.`,
    );

  return (
    <div className={cn(className)}>
      <div className="max-w-2xl">
        <h2 id={headingId} className="text-h2 text-balance text-ink">
          {heading ?? copy.heading[locale]}
        </h2>
        <p className="text-lead mt-4 text-pretty text-muted-foreground">
          {lead ?? copy.lead[locale]}
        </p>
      </div>

      {/* flex + gap rather than a margin: an inline margin on the caption
          collapses against the Arabic numeral and the two run together. */}
      {cheapest !== null ? (
        <p className="numeric mt-6 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 font-heading text-3xl text-palm-deep">
          <span>
            {ar
              ? `من ${cheapest.toLocaleString("en-US")} ريال`
              : `From ${cheapest.toLocaleString("en-US")} SAR`}
          </span>
          <span className="font-sans text-sm font-normal text-muted-foreground">
            {ar ? "للمركبة، ذهابًا" : "per vehicle, one way"}
          </span>
        </p>
      ) : null}

      <ul role="list" className="mt-8 border-t border-ink/10">
        {vehicleOrder.map((key) => {
          const vehicle = vehicleCatalogue[key];
          const fare = rate.fares[key];
          const wa = waFor(vehicle.name[locale]);

          return (
            <li
              key={key}
              className="grid gap-3 border-b border-ink/10 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-8"
            >
              <div>
                <h3 className="text-[0.95rem] font-semibold text-ink">
                  {vehicle.name[locale]}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {vehicle.models[locale]} · {copy.seats[locale]}{" "}
                  {vehicle.seats} {copy.passengers[locale]}
                </p>
              </div>

              <div className="flex items-center gap-4 sm:justify-end">
                <p className="numeric shrink-0 font-heading text-xl text-palm-deep">
                  {typeof fare === "number"
                    ? `${copy.from[locale]} ${fare.toLocaleString("en-US")} ${copy.sar[locale]}`
                    : askLabel[locale]}
                </p>
                {wa ? (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#25D366] text-[#07351b] transition-opacity hover:opacity-90"
                    aria-label={
                      ar
                        ? `اسأل عبر واتساب عن ${vehicle.name.ar}`
                        : `Ask on WhatsApp about the ${vehicle.name.en}`
                    }
                  >
                    <MessageCircleIcon aria-hidden className="size-4" />
                  </a>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>

      {rate.note ? (
        <p className="mt-5 border-s-2 border-brass ps-4 text-sm leading-relaxed text-ink">
          {rate.note[locale]}
        </p>
      ) : null}

      <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground">
        {fareBasis[locale]}
      </p>
    </div>
  );
}
