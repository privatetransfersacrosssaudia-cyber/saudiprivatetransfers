import { InfoIcon, MapPinIcon, PlaneLandingIcon, TrainFrontIcon } from "lucide-react";

import { Reveal, RevealGroup } from "@/components/motion/reveal";
import type { Locale } from "@/lib/i18n/config";
import type { RegionAddress } from "@/lib/content/riyadh/types";

/**
 * A destination that is a region, drawn as containment.
 *
 * The argument of this section is that one name holds several places, so the
 * layout has to be nested rather than flat. A row of four equal cards — the
 * shape the Jeddah departure board uses — would say the opposite: that these
 * are alternatives of the same kind. They are not. The governorate is the
 * outer box and the cities sit inside it, visibly, with the box's own border
 * drawn around them.
 *
 * The two arrival points at the foot are deliberately smaller and outside the
 * nesting. An airport and a station are real places, but nobody's destination
 * is an airport, and one of the two is a service we do not offer — so neither
 * belongs among the addresses.
 *
 * Server Component: no state, no interactivity, no client bundle.
 */

const POINT_MARKS = [PlaneLandingIcon, TrainFrontIcon] as const;

export function RegionAddressPanel({
  locale,
  content,
}: {
  locale: Locale;
  content: RegionAddress;
}) {
  return (
    <div>
      {/*
        The outer ring. Everything down to the end of the places grid sits
        inside this border, because that is the point being made.
      */}
      <Reveal className="rounded-3xl border border-palm/25 bg-palm-soft/35 p-6 lg:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <div className="max-w-xl">
            <p className="text-eyebrow text-palm-deep">
              {locale === "ar" ? "الحلقة الخارجية" : "The outer ring"}
            </p>
            <h3 className="text-h3 mt-2 text-ink">{content.region.name[locale]}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {content.region.detail[locale]}
            </p>
          </div>

          <dl className="grid shrink-0 grid-cols-1 gap-5 sm:grid-cols-3 lg:gap-8">
            {content.region.figures.map((figure) => (
              <div key={figure.label.en}>
                <dt className="numeric font-heading text-xl text-palm-deep">
                  {figure.value[locale]}
                </dt>
                <dd className="mt-1 max-w-[12rem] text-xs leading-relaxed text-muted-foreground">
                  {figure.label[locale]}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* The places that are actually addressable, nested inside the ring. */}
        <RevealGroup
          as="ul"
          role="list"
          className="mt-8 grid gap-4 lg:grid-cols-3 lg:gap-5"
        >
          {content.places.map((place) => (
            <li
              key={place.name.en}
              className="lift flex flex-col rounded-2xl bg-card p-5 ring-1 ring-ink/8"
            >
              <div className="flex-1">
                <span
                  aria-hidden
                  className="grid size-9 place-items-center rounded-lg bg-palm-soft text-palm-deep"
                >
                  <MapPinIcon className="size-4" />
                </span>
                <h4 className="text-h4 mt-4 text-ink">{place.name[locale]}</h4>
                <p className="mt-1 text-xs font-medium tracking-wide text-brass-deep">
                  {place.kind[locale]}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {place.detail[locale]}
                </p>
              </div>

              {/*
                The one line the enquiry needs. Pinned to the floor of the card
                by the flex-1 above so the strips align across the row.
              */}
              <p className="mt-6 rounded-lg bg-sand-deep/70 px-4 py-3 text-sm leading-relaxed text-ink/85">
                <span className="font-semibold">
                  {locale === "ar" ? "أرسل: " : "Send: "}
                </span>
                {place.send[locale]}
              </p>
            </li>
          ))}
        </RevealGroup>
      </Reveal>

      {/* Outside the ring: real places, but not where anybody is going. */}
      {content.points?.length ? (
        <RevealGroup as="ul" role="list" className="mt-6 grid gap-4 sm:grid-cols-2">
          {content.points.map((point, index) => {
            const Mark = POINT_MARKS[index % POINT_MARKS.length];
            return (
              <li
                key={point.name.en}
                className="flex gap-4 rounded-2xl border border-border bg-background p-5"
              >
                <span
                  aria-hidden
                  className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground"
                >
                  <Mark className="size-4" />
                </span>
                <div>
                  <h4 className="text-sm font-semibold text-ink">
                    {point.name[locale]}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {point.detail[locale]}
                  </p>
                </div>
              </li>
            );
          })}
        </RevealGroup>
      ) : null}

      <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-brass/40 bg-brass/8 p-5 sm:flex-row sm:items-start">
        <InfoIcon aria-hidden className="mt-0.5 size-5 shrink-0 text-brass-deep" />
        <p className="max-w-3xl text-sm leading-relaxed text-ink/85">
          {content.footnote[locale]}
        </p>
      </div>

      <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground">
        {content.source[locale]}
      </p>
    </div>
  );
}
