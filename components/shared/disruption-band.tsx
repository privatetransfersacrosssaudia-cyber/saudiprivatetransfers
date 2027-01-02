import Link from "next/link";
import { ArrowRightIcon, TicketXIcon } from "lucide-react";

import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";

/**
 * The flight-disruption band.
 *
 * One strip, dropped onto every airport page, pointing at
 * `/flight-cancellation-transfers/`. It exists because the traveller whose
 * flight has just fallen through is standing in an airport, and the airport
 * page is where they land — not on a service page they have never heard of.
 *
 * ## Why the copy is this careful
 *
 * It claims nothing about any airline, airport, route or date. It does not
 * say flights *are* cancelled, which would be a statement about the world
 * that this site cannot stand behind and that would be wrong on most days.
 * It says: if yours was, the road is a question we can answer. That sentence
 * is true in every week of the year, which is the only kind of sentence
 * worth baking into fourteen pages.
 *
 * The one thing it deliberately does not do is alarm. A red alert bar on an
 * airport page reads as news, and this company is not a news source. Brass
 * on sand is the site's ordinary emphasis and it is enough.
 */
export function DisruptionBand({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="flex flex-col gap-5 rounded-2xl bg-brass/12 p-6 ring-1 ring-brass/25 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-7">
        <div className="flex items-start gap-4">
          <TicketXIcon
            aria-hidden
            className="mt-0.5 size-6 shrink-0 text-brass-deep"
          />
          <div>
            <p className="text-base font-semibold text-ink">
              {locale === "ar"
                ? "أُلغيت رحلتك أو تأخرت؟"
                : "Flight cancelled or delayed?"}
            </p>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink/75">
              {locale === "ar"
                ? "الطريق بديل حقيقي في بعض الرحلات، وليس كذلك في بعضها. عندنا زمن القيادة المنشور لكل مسار نسيّره، ونقول لك أيّهما رحلتك."
                : "On some journeys the road is a real alternative, and on others it is not. We publish the driving time for every route we run, and we will tell you which one yours is."}
            </p>
          </div>
        </div>

        <Link
          href={href(locale, "flightCancellation")}
          className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-ink/90"
        >
          {locale === "ar" ? "اعرف الساعات" : "See the hours"}
          <ArrowRightIcon
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
          />
        </Link>
      </div>
    </div>
  );
}
