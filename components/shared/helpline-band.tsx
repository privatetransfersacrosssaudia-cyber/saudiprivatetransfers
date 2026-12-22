import { PhoneIcon } from "lucide-react";

import {
  emergencyDisclaimer,
  emergencyNumbers,
} from "@/lib/content/emergency";
import type { Bilingual, Locale } from "@/lib/i18n/config";

/**
 * The national emergency numbers, rendered the same way wherever they appear.
 *
 * The numbers and the disclaimer come from lib/content/emergency.ts and are
 * not props: a page may frame *why* it is showing them, and may not change
 * *what* it shows. That is the point of the component — a page cannot quietly
 * drop the "we are not an emergency service" line to make its band shorter.
 *
 * `tel:` on each, so a phone dials rather than making the reader retype a
 * number under pressure. `dir="ltr"` on the digits alone, so they do not
 * reorder on the Arabic side; the label beside them stays in the page's own
 * direction.
 *
 * A Server Component: nothing here changes after render.
 */
export function HelplineBand({
  locale,
  heading,
  lead,
  tone = "light",
}: {
  locale: Locale;
  heading: Bilingual<string>;
  lead: Bilingual<string>;
  /** "dark" for a band on an ink background, "light" for one on sand. */
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";

  return (
    <div>
      <h2
        className={`text-h2 text-balance ${dark ? "text-white" : "text-ink"}`}
      >
        {heading[locale]}
      </h2>
      <p
        className={`text-lead mt-4 max-w-2xl text-pretty ${
          dark ? "text-white/80" : "text-muted-foreground"
        }`}
      >
        {lead[locale]}
      </p>

      <ul role="list" className="mt-9 grid gap-4 sm:grid-cols-3">
        {emergencyNumbers.map((entry) => (
          <li
            key={entry.number}
            className={
              dark
                ? "rounded-2xl bg-white/8 p-5 ring-1 ring-white/15"
                : "rounded-2xl border border-border bg-card p-5"
            }
          >
            <a
              href={`tel:${entry.number}`}
              className="group inline-flex items-center gap-2.5"
            >
              <PhoneIcon
                aria-hidden
                className={`size-4 shrink-0 ${dark ? "text-brass" : "text-palm"}`}
              />
              <span
                dir="ltr"
                className={`numeric text-3xl font-semibold tabular-nums group-hover:underline ${
                  dark ? "text-white" : "text-ink"
                }`}
              >
                {entry.number}
              </span>
            </a>
            <p
              className={`mt-2 text-sm font-semibold ${
                dark ? "text-white/90" : "text-ink"
              }`}
            >
              {entry.label[locale]}
            </p>
            <p
              className={`mt-1.5 text-sm leading-relaxed ${
                dark ? "text-white/70" : "text-muted-foreground"
              }`}
            >
              {entry.detail[locale]}
            </p>
          </li>
        ))}
      </ul>

      <p
        className={`mt-7 max-w-3xl text-sm leading-relaxed ${
          dark ? "text-white/60" : "text-muted-foreground"
        }`}
      >
        {emergencyDisclaimer[locale]}
      </p>
    </div>
  );
}
