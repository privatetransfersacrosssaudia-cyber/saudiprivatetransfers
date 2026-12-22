import { ArrowDownIcon, ThermometerIcon } from "lucide-react";

import type { ClimateContrast } from "@/lib/content/riyadh/types";
import type { Locale } from "@/lib/i18n/config";

/**
 * Two places at two elevations, and the gap between them.
 *
 * Shared by the two escarpment pages, which read it in opposite directions —
 * `ends` is given low-to-high going up and high-to-low coming down, and the
 * component simply renders the order it is handed. The arrow between the two
 * cards therefore points the way the journey actually travels, without the
 * component needing to know which page it is on.
 *
 * A Server Component: these are long-term normals, not a forecast, and
 * nothing here changes after render. The copy says as much, in both pages'
 * `footnote`, because a panel of temperatures on a travel site looks like a
 * weather widget and this one is not one.
 */
export function ClimateContrastBand({
  locale,
  content,
}: {
  locale: Locale;
  content: ClimateContrast;
}) {
  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center">
        {content.ends.map((end, index) => (
          <div
            key={end.name.en}
            className="contents"
          >
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-h4 text-ink">{end.name[locale]}</h3>
                <p className="numeric text-sm font-semibold text-brass-deep">
                  {end.elevation[locale]}
                </p>
              </div>

              <dl className="mt-5 flex flex-col gap-3">
                {end.readings.map((reading) => (
                  <div
                    key={reading.season.en}
                    className="flex items-baseline justify-between gap-4 border-t border-border/70 pt-3 first:border-t-0 first:pt-0"
                  >
                    <dt className="text-sm text-muted-foreground">
                      {reading.season[locale]}
                    </dt>
                    <dd className="numeric text-end text-lg font-semibold text-ink">
                      {reading.value[locale]}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/*
              The connector sits between the two cards, so it is rendered
              after the first one only. `rotate` turns the arrow down the
              column on narrow screens and along the row on wide ones; it is
              decorative and the figure beside it carries the meaning.
            */}
            {index === 0 ? (
              <div className="flex items-center justify-center gap-3 lg:flex-col">
                <ArrowDownIcon
                  aria-hidden
                  className="size-6 shrink-0 text-brass-deep lg:-rotate-90 lg:rtl:rotate-90"
                />
                <p className="text-center">
                  <span className="numeric block font-heading text-3xl text-ink">
                    {content.gap.value[locale]}
                  </span>
                  <span className="mt-1 block max-w-[12rem] text-xs leading-relaxed text-muted-foreground">
                    {content.gap.label[locale]}
                  </span>
                </p>
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <dl className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-3">
        {content.advice.map((item) => (
          <div key={item.title.en} className="border-s-2 border-palm/30 ps-5">
            <dt className="flex items-start gap-2 font-semibold text-ink">
              <ThermometerIcon
                aria-hidden
                className="mt-0.5 size-4 shrink-0 text-palm"
              />
              {item.title[locale]}
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {item.detail[locale]}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        {content.footnote[locale]}
      </p>
    </div>
  );
}
