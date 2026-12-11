import { ClockIcon, MessageCircleIcon } from "lucide-react";

import {
  askLabel,
  vehicleCatalogue,
  ziyaratRates,
  type VehicleKey,
} from "@/lib/content/long-haul/fares";
import type { Locale } from "@/lib/i18n/config";
import { whatsappUrl } from "@/lib/site";
import { cn } from "cn";

const vehicleOrder: VehicleKey[] = ["sedan", "midSuv", "fullSuv", "van"];

const copy = {
  heading: { en: "What Ziyarat costs", ar: "كم تكلّف الزيارة" },
  lead: {
    en: "Ziyarat is priced by time, not by distance. You book the car and the driver for a block of hours and decide the stops together on the day, so there is no per-kilometre figure and no fixed itinerary to pay for.",
    ar: "تُسعَّر الزيارة بالوقت لا بالمسافة. فأنت تحجز السيارة والسائق لعدد من الساعات وتُقرَّر المحطات معًا في حينه، فلا رقم لكل كيلومتر ولا برنامج ثابت تدفع ثمنه.",
  },
  sar: { en: "SAR", ar: "ريال" },
  from: { en: "From", ar: "من" },
  ask: { en: "Ask on WhatsApp", ar: "اسأل عبر واتساب" },
  basis: {
    en: "Both figures are starting prices, per vehicle and in Saudi riyals — not per person. The exact price depends on the date, the vehicle and where you are collected, and it is confirmed in writing before anything is booked. Prices can be discussed.",
    ar: "كلا الرقمين سعر يبدأ منه، للمركبة وبالريال السعودي — لا للشخص. ويعتمد السعر الدقيق على التاريخ والمركبة وموضع استقبالك، ويُعتمد كتابةً قبل أي حجز. والأسعار قابلة للنقاش.",
  },
};

/**
 * The Ziyarat fare block.
 *
 * Separate from `FarePanel` because the thing being bought is different. A
 * route page sells a line between two addresses and prices it once; Ziyarat
 * sells a block of the driver's time, so the organising axis is duration and
 * the same vehicle has two prices depending on how long you keep it.
 *
 * Reads only from `ziyaratRates`, which is transcribed from the rate card's
 * "Umrah & Ziyarat" sheet. Makkah and Madinah share one record because the
 * card prices them identically, so the two pages cannot drift apart.
 *
 * `city` only names the journey in the WhatsApp prefill.
 */
export function ZiyaratFarePanel({
  locale,
  city,
  heading,
  headingId,
  lead,
  className,
}: {
  locale: Locale;
  city: string;
  heading?: string;
  headingId?: string;
  lead?: string;
  className?: string;
}) {
  const ar = locale === "ar";

  const waFor = (tier: string) =>
    whatsappUrl(
      ar
        ? `السلام عليكم، أرغب في عرض سعر لزيارة ${city} (${tier}).`
        : `Hello, I would like a quote for ${city} Ziyarat (${tier}).`,
    );

  return (
    <div className={cn(className)}>
      <div className="max-w-3xl">
        <h2 id={headingId} className="text-h2 text-balance text-ink">
          {heading ?? copy.heading[locale]}
        </h2>
        <p className="text-lead mt-4 text-pretty text-muted-foreground">
          {lead ?? copy.lead[locale]}
        </p>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {ziyaratRates.tiers.map((tier) => {
          const wa = waFor(tier.label[locale]);
          const cheapest = Math.min(
            ...Object.values(tier.fares).filter(
              (f): f is number => typeof f === "number",
            ),
          );

          return (
            <div
              key={tier.label.en}
              className="flex flex-col rounded-2xl border border-border bg-card p-7"
            >
              <p className="inline-flex w-fit items-center gap-1.5 rounded-full bg-palm-soft px-3 py-1 text-xs font-semibold text-palm-deep">
                <ClockIcon aria-hidden className="size-3.5 shrink-0" />
                {tier.label[locale]}
              </p>

              <p className="numeric mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 font-heading text-3xl text-palm-deep">
                <span>
                  {copy.from[locale]} {cheapest.toLocaleString("en-US")}{" "}
                  {copy.sar[locale]}
                </span>
                <span className="font-sans text-sm font-normal text-muted-foreground">
                  {ar ? "للمركبة" : "per vehicle"}
                </span>
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-ink/10 pt-5">
                {vehicleOrder.map((key) => {
                  const fare = tier.fares[key];
                  return (
                    <div key={key}>
                      <dt className="text-xs text-muted-foreground">
                        {vehicleCatalogue[key].name[locale]}
                      </dt>
                      <dd
                        className={cn(
                          "numeric mt-0.5 text-sm font-semibold",
                          typeof fare === "number"
                            ? "text-ink"
                            : "font-normal text-muted-foreground",
                        )}
                      >
                        {typeof fare === "number"
                          ? `${fare.toLocaleString("en-US")} ${copy.sar[locale]}`
                          : askLabel[locale]}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              {wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex h-11 w-fit items-center gap-2 self-start rounded-xl bg-[#25D366] px-4 text-sm font-semibold text-[#07351b] transition-opacity hover:opacity-90"
                >
                  <MessageCircleIcon aria-hidden className="size-4" />
                  {copy.ask[locale]}
                  <span className="sr-only"> — {tier.label[locale]}</span>
                </a>
              ) : null}
            </div>
          );
        })}
      </div>

      <p className="mt-7 max-w-3xl border-s-2 border-brass ps-4 text-sm leading-relaxed text-ink">
        {ziyaratRates.includes[locale]} {ziyaratRates.unpriced[locale]}
      </p>

      <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground">
        {copy.basis[locale]}
      </p>
    </div>
  );
}
