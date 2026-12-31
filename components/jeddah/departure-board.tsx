import Link from "next/link";
import {
  ArrowRightIcon,
  MapPinIcon,
  PlaneLandingIcon,
  SendIcon,
  ShipIcon,
  TrainFrontIcon,
} from "lucide-react";

import type { DepartureSet } from "@/lib/content/riyadh/types";
import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";

/**
 * The several places one journey can begin, as cards.
 *
 * Carried by `/jeddah-to-taif/` and by nothing else, because Jeddah is the
 * only origin on this site where "where are you?" has four real answers. The
 * cards are a `<ul>` rather than an `<ol>`: these are alternatives, not
 * steps, and numbering them would say the fourth is somehow after the first.
 *
 * ## The `send` strip is the point
 *
 * Each card ends with a tinted strip naming the one thing we need from that
 * start — a flight number, a full address, a station, a vessel. It is given
 * its own ground and its own mark so that a reader skimming the four cards
 * for "what do I actually have to do" can read only the strips and have the
 * whole answer. A page that lists departure points without saying what each
 * one needs has described the problem and handed it back.
 *
 * ## Why the icon comes from the content
 *
 * A runway, a door, a platform and a quay are not interchangeable, and only
 * the copy knows which a given start is. Mapping an index to an icon here
 * would break the moment a point was reordered or removed.
 */

const MARKS = {
  flight: PlaneLandingIcon,
  address: MapPinIcon,
  rail: TrainFrontIcon,
  sea: ShipIcon,
} as const;

export function DepartureBoard({
  locale,
  content,
}: {
  locale: Locale;
  content: DepartureSet;
}) {
  return (
    <div>
      <ul
        role="list"
        className="reveal-group grid gap-5 lg:grid-cols-2"
      >
        {content.points.map((point) => {
          const Mark = MARKS[point.icon];

          return (
            <li
              key={point.name.en}
              className="lift flex flex-col rounded-2xl border border-border bg-card p-6 lg:p-7"
            >
              {/*
                The prose takes the slack (`flex-1`) so that the strip below
                sits on the floor of every card in a row rather than wherever
                its own paragraph happened to end. Four strips on one line
                read as one instruction; four at four different heights read
                as four unrelated notes.
              */}
              <div className="flex-1">
                <span
                  aria-hidden
                  className="grid size-10 shrink-0 place-items-center rounded-xl bg-palm-soft text-palm-deep"
                >
                  <Mark className="size-5" />
                </span>

                <h3 className="text-h4 mt-4 text-balance text-ink">
                  {point.name[locale]}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {point.detail[locale]}
                </p>

                {point.link ? (
                  <Link
                    href={href(locale, point.link.routeKey)}
                    className="group mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-palm-deep underline-offset-4 hover:underline"
                  >
                    {point.link.label[locale]}
                    <ArrowRightIcon
                      aria-hidden
                      className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                    />
                  </Link>
                ) : null}
              </div>

              <p className="mt-6 flex items-start gap-2.5 rounded-xl bg-brass/10 px-4 py-3.5 text-sm leading-relaxed font-medium text-ink/85">
                <SendIcon
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-brass-deep rtl:-scale-x-100"
                />
                {point.send[locale]}
              </p>
            </li>
          );
        })}
      </ul>

      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        {content.footnote[locale]}
      </p>
    </div>
  );
}
