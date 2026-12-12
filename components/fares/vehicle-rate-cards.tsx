import Image from "next/image";
import { BriefcaseIcon, MessageCircleIcon, UsersIcon } from "lucide-react";

import {
  askLabel,
  fareBasis,
  rates,
  vehicleCatalogue,
  type RateKey,
  type RouteRate,
  type VehicleKey,
} from "@/lib/content/long-haul/fares";
import { vehicleClasses } from "@/lib/content/vehicles";
import type { Locale } from "@/lib/i18n/config";
import { altText } from "@/lib/images";
import { image } from "@/lib/site-images";
import { whatsappUrl } from "@/lib/site";
import { cn } from "cn";

const vehicleOrder: VehicleKey[] = ["sedan", "midSuv", "fullSuv", "van"];

/** The luggage bracket lives on the other taxonomy; match it up by name. */
const luggageFor: Record<VehicleKey, string> = {
  sedan: "sedan",
  midSuv: "suv",
  fullSuv: "suv",
  van: "van",
};

const copy = {
  heading: { en: "The vehicle, and what it costs", ar: "المركبة، وكم تكلّف" },
  lead: {
    en: "Four categories run this route, each with its own price for the whole vehicle, one way. Pick the one that fits the party and the luggage — tap it and the enquiry arrives naming the category, so you are not asked to describe it again.",
    ar: "أربع فئات تعمل على هذا المسار، لكل منها سعرها للمركبة كاملة ذهابًا. فاختر ما يناسب عدد الركاب والأمتعة — وانقره ليصل الطلب باسم الفئة، فلا تُسأل عن وصفها ثانية.",
  },
  seats: { en: "Up to", ar: "حتى" },
  passengers: { en: "passengers", ar: "ركاب" },
  from: { en: "From", ar: "من" },
  sar: { en: "SAR", ar: "ريال" },
  ask: { en: "Ask on WhatsApp", ar: "اسأل عبر واتساب" },
  illustration: {
    en: "Photographs show the vehicle category, not a specific car. The exact vehicle is confirmed with your quotation.",
    ar: "الصور تُظهر فئة المركبة لا سيارة بعينها. وتُؤكَّد المركبة الدقيقة مع عرض السعر.",
  },
};

/**
 * Vehicle cards carrying this route's price, with a photograph of each
 * category.
 *
 * Different from `FarePanel`, which is a ruled price list and nothing else.
 * This is for a page where the vehicle choice is part of the decision rather
 * than a footnote — the reader is weighing a seven-seater against a sedan,
 * so each category gets a picture, its seat and luggage bracket, its price
 * and its own enquiry button.
 *
 * The figures still come only from `rates`. There is no prop for passing a
 * price in.
 */
export function VehicleRateCards({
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

      <ul role="list" className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {vehicleOrder.map((key) => {
          const vehicle = vehicleCatalogue[key];
          const fare = rate.fares[key];
          const photo = image(vehicle.image);
          const luggage = vehicleClasses.find(
            (v) => v.slug === luggageFor[key],
          )?.luggage[locale];

          const wa = whatsappUrl(
            ar
              ? `السلام عليكم، أرغب في عرض سعر لرحلة خاصة من ${from} إلى ${to} بمركبة من فئة ${vehicle.name.ar}.`
              : `Hello, I would like a quote for a private transfer from ${from} to ${to} in the ${vehicle.name.en} category.`,
          );

          return (
            <li
              key={key}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="relative aspect-3/2 bg-sand">
                <Image
                  src={photo.src}
                  alt={altText(photo, locale)}
                  fill
                  sizes="(min-width: 1280px) 20rem, (min-width: 640px) 45vw, 90vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-base font-semibold text-ink">
                  {vehicle.name[locale]}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {vehicle.models[locale]}
                </p>

                <dl className="mt-4 flex flex-col gap-1.5 text-sm">
                  <div className="flex items-center gap-2 text-ink/75">
                    <UsersIcon aria-hidden className="size-3.5 shrink-0" />
                    <dd className="numeric">
                      {copy.seats[locale]} {vehicle.seats}{" "}
                      {copy.passengers[locale]}
                    </dd>
                  </div>
                  {luggage ? (
                    <div className="flex items-center gap-2 text-ink/75">
                      <BriefcaseIcon aria-hidden className="size-3.5 shrink-0" />
                      <dd className="numeric">{luggage}</dd>
                    </div>
                  ) : null}
                </dl>

                <p className="numeric mt-5 font-heading text-2xl text-palm-deep">
                  {typeof fare === "number"
                    ? `${copy.from[locale]} ${fare.toLocaleString("en-US")} ${copy.sar[locale]}`
                    : askLabel[locale]}
                </p>

                {wa ? (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-sm font-semibold text-[#07351b] transition-opacity hover:opacity-90"
                  >
                    <MessageCircleIcon aria-hidden className="size-4" />
                    {copy.ask[locale]}
                    <span className="sr-only"> — {vehicle.name[locale]}</span>
                  </a>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>

      {rate.note ? (
        <p className="mt-7 max-w-3xl border-s-2 border-brass ps-4 text-sm leading-relaxed text-ink">
          {rate.note[locale]}
        </p>
      ) : null}

      <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted-foreground">
        {copy.illustration[locale]} {fareBasis[locale]}
      </p>
    </div>
  );
}
