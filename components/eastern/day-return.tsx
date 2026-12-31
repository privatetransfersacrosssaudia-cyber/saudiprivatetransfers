import { AlertCircleIcon, CarFrontIcon, SunIcon } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import type { Locale } from "@/lib/i18n/config";
import type { DayReturn } from "@/lib/content/riyadh/types";

/**
 * The out-and-back day, drawn symmetrically.
 *
 * Three panels in a row: a fixed drive, a variable middle, a fixed drive.
 * The two outer panels carry identical figures on purpose — stating the
 * distance and the duration twice is the whole point, because a reader
 * weighing a day return is adding them up and we would rather do the adding
 * in front of them.
 *
 * The middle panel is wider and carries no figure. That gap is the honest
 * one: this site publishes no waiting-time allowance, and a tidy diagram
 * with a number in the centre would imply a free wait that does not exist.
 * The boundary paragraph below says so in brass rather than in grey.
 *
 * The connectors reuse `.road-line` from the motion layer rather than
 * introducing another decorative element. They are hidden below `lg`, where
 * the panels stack and a horizontal road between them would make no sense.
 *
 * Server Component: no state, no interactivity, no client bundle.
 */

function Leg({
  locale,
  leg,
}: {
  locale: Locale;
  leg: DayReturn["outbound"];
}) {
  return (
    <div className="lift rounded-2xl bg-card p-6 ring-1 ring-ink/8">
      <span
        aria-hidden
        className="grid size-9 place-items-center rounded-lg bg-palm-soft text-palm-deep"
      >
        <CarFrontIcon className="size-4" />
      </span>
      <h3 className="text-h4 mt-4 text-ink">{leg.label[locale]}</h3>
      <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
        <div>
          <dt className="text-xs tracking-wide text-muted-foreground uppercase">
            {locale === "ar" ? "المسافة" : "Distance"}
          </dt>
          <dd className="numeric mt-1 font-heading text-lg text-palm-deep">
            {leg.distance[locale]}
          </dd>
        </div>
        <div>
          <dt className="text-xs tracking-wide text-muted-foreground uppercase">
            {locale === "ar" ? "القيادة" : "Driving"}
          </dt>
          <dd className="numeric mt-1 font-heading text-lg text-palm-deep">
            {leg.duration[locale]}
          </dd>
        </div>
      </dl>
    </div>
  );
}

/**
 * A dashed road between two panels. Decorative: the panels either side carry
 * the meaning, so this is hidden from assistive technology entirely.
 */
function Connector() {
  return (
    <div aria-hidden className="hidden items-center lg:flex">
      <div className="road-line road-line-live w-10 text-palm/40" />
    </div>
  );
}

export function DayReturnShape({
  locale,
  content,
}: {
  locale: Locale;
  content: DayReturn;
}) {
  return (
    <div>
      <Reveal>
        <div className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.35fr)_auto_minmax(0,1fr)] lg:gap-4">
          <Leg locale={locale} leg={content.outbound} />

          <Connector />

          {/*
            The middle. Wider than the drives either side, and the only panel
            without a figure in it — because the hours there are the reader's,
            and we quote them rather than publish them.
          */}
          <div className="rounded-2xl border border-brass/40 bg-brass/8 p-6">
            <span
              aria-hidden
              className="grid size-9 place-items-center rounded-lg bg-brass/25 text-brass-deep"
            >
              <SunIcon className="size-4" />
            </span>
            <h3 className="text-h4 mt-4 text-ink">
              {content.middle.label[locale]}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-ink/80">
              {content.middle.detail[locale]}
            </p>
          </div>

          <Connector />

          <Leg locale={locale} leg={content.inbound} />
        </div>
      </Reveal>

      <Reveal className="mt-6 flex flex-col gap-4 rounded-2xl border border-palm/25 bg-palm-soft/50 p-5 sm:flex-row sm:items-start">
        <AlertCircleIcon
          aria-hidden
          className="mt-0.5 size-5 shrink-0 text-palm-deep"
        />
        <div className="max-w-3xl">
          <p className="text-sm leading-relaxed text-palm-deep/90">
            {content.boundary[locale]}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-palm-deep/75">
            {content.priceNote[locale]}
          </p>
        </div>
      </Reveal>

      <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground">
        {content.footnote[locale]}
      </p>
    </div>
  );
}
