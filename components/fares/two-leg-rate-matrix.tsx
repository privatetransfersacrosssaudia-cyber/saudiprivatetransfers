import Image from "next/image";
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
import { altText } from "@/lib/images";
import { image } from "@/lib/site-images";
import { whatsappUrl } from "@/lib/site";
import { cn } from "cn";

const vehicleOrder: VehicleKey[] = ["sedan", "midSuv", "fullSuv", "van"];

/**
 * `rates` is a plain object literal, so indexing it yields a union of every
 * record's own shape rather than `RouteRate`. Since `distance` and
 * `duration` are optional and absent from some records, the union has
 * neither in common and the properties cannot be read. Widening the lookup
 * to the declared type once, here, is what the other fare components do.
 */
const rateOf = (key: RateKey): RouteRate => rates[key];

const copy = {
  vehicle: { en: "Vehicle", ar: "المركبة" },
  seats: { en: "Up to", ar: "حتى" },
  passengers: { en: "passengers", ar: "ركاب" },
  sar: { en: "SAR", ar: "ريال" },
  ask: { en: "Ask on WhatsApp", ar: "اسأل عبر واتساب" },
  illustration: {
    en: "Photographs show the vehicle category, not a specific car. The exact vehicle is confirmed with your quotation.",
    ar: "الصور تُظهر فئة المركبة لا سيارة بعينها. وتُؤكَّد المركبة الدقيقة مع عرض السعر.",
  },
};

export type MatrixLeg = {
  id: string;
  rateKey: RateKey;
  name: Bilingual<string>;
  endsAt: Bilingual<string>;
};

/**
 * Two priced legs of one road, compared in a single table.
 *
 * ## Why this exists rather than two `VehicleRateCards`
 *
 * Dammam to Kuwait is priced twice on the rate card — to the Khafji
 * crossing and through to Kuwait City — and the reader's actual question is
 * "what is the difference?". Rendering the two legs as two separate price
 * lists answers it only by making the reader hold eight figures in their
 * head and subtract. One matrix, vehicle down the side and leg across the
 * top, answers it by putting the two figures next to each other.
 *
 * It also stops the page from publishing the same four prices twice, which
 * is what two card sets would have done for the through leg.
 *
 * ## Layout
 *
 * A real `<table>` is the wrong tool at 390 px, where a four-column grid
 * cannot hold a photograph and two prices. So this is a definition list of
 * vehicle rows that becomes a matrix at `md` and stays a stack of readable
 * blocks below it, each price still labelled with the leg it belongs to.
 * The labels are only visually hidden on wide screens, never removed, so
 * the association survives for a screen reader at every width.
 *
 * ## Prices
 *
 * Read from `rates` by key. There is deliberately no prop for passing a
 * figure in: the rate card is the one source for what is published, and a
 * component that accepted prices would be a second one.
 */
export function TwoLegRateMatrix({
  locale,
  legs,
  from,
  className,
}: {
  locale: Locale;
  /** Two legs. More would stop being a comparison and start being a table. */
  legs: [MatrixLeg, MatrixLeg];
  /** Named in the WhatsApp message so the enquiry arrives self-describing. */
  from: string;
  className?: string;
}) {
  const ar = locale === "ar";

  const priceFor = (rateKey: RateKey, vehicle: VehicleKey) => {
    const fare = rates[rateKey].fares[vehicle];
    if (fare === "ask") return null;
    return fare;
  };

  return (
    <div className={className}>
      {/* Column headers. Hidden below md, where each price carries its own
          visible label instead. */}
      <div className="hidden border-b-2 border-ink/15 pb-4 md:grid md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-6">
        <p className="text-xs uppercase tracking-wide text-ink/55">
          {copy.vehicle[locale]}
        </p>
        {legs.map((leg) => (
          <div key={leg.id}>
            <p className="font-heading text-lg leading-tight text-ink">
              {leg.name[locale]}
            </p>
            <p className="numeric mt-1 text-xs text-ink/60">
              {rateOf(leg.rateKey).distance?.[locale]}
              {rateOf(leg.rateKey).duration ? " · " : ""}
              {rateOf(leg.rateKey).duration?.[locale]}
            </p>
          </div>
        ))}
      </div>

      <dl className="divide-y divide-border">
        {vehicleOrder.map((key) => {
          const vehicle = vehicleCatalogue[key];
          const photo = image(vehicle.image);

          return (
            <div
              key={key}
              className="grid gap-4 py-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] md:items-center md:gap-6"
            >
              <dt className="flex items-center gap-4">
                {/* 3:2, matching the source photographs. A square crop cut
                    the front off every car and made the categories hard to
                    tell apart, which is the one job the picture has. */}
                <div className="relative aspect-3/2 w-24 shrink-0 overflow-hidden rounded-lg bg-sand sm:w-28">
                  <Image
                    src={photo.src}
                    alt={altText(photo, locale)}
                    fill
                    loading="lazy"
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-ink">{vehicle.name[locale]}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {vehicle.models[locale]}
                  </p>
                  <p className="numeric mt-1 text-xs text-ink/60">
                    {copy.seats[locale]} {vehicle.seats} {copy.passengers[locale]}
                  </p>
                </div>
              </dt>

              {legs.map((leg) => {
                const price = priceFor(leg.rateKey, key);
                const wa = whatsappUrl(
                  ar
                    ? `السلام عليكم، أرغب في عرض سعر لرحلة خاصة من ${from} إلى ${leg.endsAt.ar} بـ${vehicle.name.ar}.`
                    : `Hello, I would like a quote for a private transfer from ${from} to ${leg.endsAt.en} in a ${vehicle.name.en}.`,
                );

                return (
                  <dd key={leg.id} className="md:text-start">
                    {/* Visible on mobile, where there is no column header to
                        carry the leg name; hidden visually on md and up but
                        kept for assistive technology. */}
                    <span
                      className={cn(
                        "block text-xs uppercase tracking-wide text-ink/55",
                        "md:sr-only",
                      )}
                    >
                      {leg.name[locale]}
                    </span>

                    {price !== null ? (
                      <p className="numeric mt-1 font-heading text-2xl text-palm-deep">
                        {ar
                          ? `${price.toLocaleString("en-US")} ${copy.sar.ar}`
                          : `${price.toLocaleString("en-US")} ${copy.sar.en}`}
                      </p>
                    ) : (
                      <p className="mt-1 font-heading text-xl text-ink/55">
                        {askLabel[locale]}
                      </p>
                    )}

                    {wa ? (
                      <a
                        href={wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-palm hover:underline"
                      >
                        <MessageCircleIcon aria-hidden className="size-3.5" />
                        {copy.ask[locale]}
                      </a>
                    ) : null}
                  </dd>
                );
              })}
            </div>
          );
        })}
      </dl>

      <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
        {copy.illustration[locale]}
      </p>
    </div>
  );
}
