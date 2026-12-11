import { MessageCircleIcon } from "lucide-react";

import {
  askLabel,
  fareBasis,
  lowestFare,
  rates,
  vehicleCatalogue,
  type Corridor,
  type RouteRate,
  type VehicleKey,
} from "@/lib/content/long-haul/fares";
import type { Locale } from "@/lib/i18n/config";
import { whatsappUrl } from "@/lib/site";
import { cn } from "cn";

const vehicleOrder: VehicleKey[] = ["sedan", "midSuv", "fullSuv", "van"];

const copy = {
  heading: {
    en: "Published prices for this crossing",
    ar: "الأسعار المنشورة لهذا المعبر",
  },
  lead: {
    en: "One price for the whole vehicle, one way, not per seat. Which Saudi city you leave from changes the figure more than anything else does, so the routes we price are listed separately rather than averaged into one number.",
    ar: "سعر واحد للمركبة كاملة، ذهابًا، لا لكل مقعد. والمدينة السعودية التي تنطلق منها تغيّر الرقم أكثر من أي شيء آخر، فلذلك تُدرج المسارات المسعَّرة منفردة لا مجموعة في رقم واحد.",
  },
  from: { en: "From", ar: "من" },
  sar: { en: "SAR", ar: "ريال" },
  fromLabel: { en: "from", ar: "من" },
  oneWay: {
    en: "This direction only — the return leg is priced separately",
    ar: "هذا الاتجاه فقط — وتُسعَّر رحلة العودة على حدة",
  },
  ask: {
    en: "Ask on WhatsApp",
    ar: "اسأل عبر واتساب",
  },
};


/**
 * The fare block for a country page.
 *
 * A country page is not a line between two points: "Saudi Arabia to Bahrain"
 * is several journeys that happen to share a border post, and the price gap
 * between them is large — Dammam to Bahrain is 80 km, Riyadh to Bahrain is
 * nearly 480. So this renders one row per priced corridor instead of the
 * single headline figure `FarePanel` shows on a city-pair page. Collapsing
 * them into one "from" price would be true only of the nearest city.
 *
 * Like `FarePanel`, it reads only from `rates`: there is no prop for passing
 * a figure in, so a corridor absent from the owner's card cannot be given a
 * price here, and the page simply lists one fewer route.
 */
export function CorridorFareTable({
  locale,
  corridors,
  heading,
  headingId,
  lead,
  footnote,
  className,
}: {
  locale: Locale;
  corridors: Corridor[];
  heading?: string;
  headingId?: string;
  lead?: string;
  footnote?: string;
  className?: string;
}) {
  const ar = locale === "ar";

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

      <ul role="list" className="mt-10 grid gap-5 lg:grid-cols-2">
        {corridors.map((corridor) => {
          const rate: RouteRate = rates[corridor.rateKey];
          const cheapest = lowestFare(rate);
          const fromName = corridor.from[locale];
          const toName = corridor.to[locale];

          const wa = whatsappUrl(
            ar
              ? `السلام عليكم، أرغب في عرض سعر لرحلة خاصة من ${fromName} إلى ${toName}.`
              : `Hello, I would like a quote for a private transfer from ${fromName} to ${toName}.`,
          );

          return (
            <li
              key={corridor.rateKey}
              className="flex flex-col rounded-2xl bg-card p-6 ring-1 ring-ink/8"
            >
              {/* Route and, where the card gives them, the road figures */}
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-base font-semibold text-ink">
                  {fromName} <span aria-hidden>→</span>{" "}
                  <span className="sr-only">{ar ? "إلى" : "to"} </span>
                  {toName}
                </h3>
                {cheapest !== null ? (
                  <p className="numeric font-heading text-lg text-palm-deep">
                    {copy.fromLabel[locale]}{" "}
                    {cheapest.toLocaleString("en-US")} {copy.sar[locale]}
                  </p>
                ) : null}
              </div>

              {rate.distance || rate.duration ? (
                <p className="numeric mt-2 text-xs text-muted-foreground">
                  {[rate.distance?.[locale], rate.duration?.[locale]]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              ) : null}

              {/* The four categories. A country page carries several of these
                  blocks, so the vehicles are a compact grid rather than the
                  ruled full-width rows a single-route page can afford. */}
              <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-ink/10 pt-5">
                {vehicleOrder.map((key) => {
                  const fare = rate.fares[key];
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

              {corridor.oneWayOnly ? (
                <p className="mt-4 text-xs leading-relaxed text-brass-deep">
                  {copy.oneWay[locale]}
                </p>
              ) : null}

              {rate.note ? (
                <p className="mt-4 border-s-2 border-brass ps-3 text-xs leading-relaxed text-ink">
                  {rate.note[locale]}
                </p>
              ) : null}

              {wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex h-11 w-fit items-center gap-2 self-start rounded-xl bg-[#25D366] px-4 text-sm font-semibold text-[#07351b] transition-opacity hover:opacity-90"
                >
                  <MessageCircleIcon aria-hidden className="size-4" />
                  {copy.ask[locale]}
                  <span className="sr-only">
                    {" "}
                    {ar
                      ? `عن ${fromName} إلى ${toName}`
                      : `about ${fromName} to ${toName}`}
                  </span>
                </a>
              ) : null}
            </li>
          );
        })}
      </ul>

      {footnote ? (
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink/75">
          {footnote}
        </p>
      ) : null}

      <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground">
        {fareBasis[locale]}
      </p>
    </div>
  );
}
