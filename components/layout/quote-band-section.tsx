import { QuoteStartForm } from "@/components/home/quote-start-form";
import { ui } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";

/**
 * The journey starter, on every page.
 *
 * The same three fields as the home hero — where from, where to, roughly
 * when — so a visitor can begin a quotation from whatever page they happened
 * to land on rather than navigating back to the front door first.
 *
 * ## Why it sits above the footer rather than inside each hero
 *
 * There is no shared hero component. Every page builds its own, and several
 * of them already hold something interactive: the Ziyarat pages have
 * itinerary planners, the day-trip page has a reach planner, the cross-border
 * pages have the seam diagram. Injecting a form into seventy bespoke heroes
 * would mean seventy edits and would crowd the ones that already ask the
 * visitor to do something.
 *
 * Placing it in the layout instead puts it on every page from one file, in a
 * position every reader reaches, and leaves each hero as designed. It is also
 * the one spot that cannot collide with the dark heroes' `-mt-16` pull-up,
 * which a band between the header and the hero would sit underneath.
 *
 * ## How it is hidden where it would be redundant
 *
 * `/get-quote/` and `/contact/` already carry the full enquiry form, and a
 * shorter second form below it would be a worse offer for the same job.
 *
 * A client component reading `usePathname` cannot do this: these pages are
 * statically prerendered, so the path is not known at build time and the band
 * shipped in the HTML and vanished on hydration — a flash and a layout shift
 * on exactly the two pages that matter most.
 *
 * So the page marks itself instead. Those two render `data-full-enquiry-form`
 * and one CSS rule in globals.css hides the band inside any document that
 * contains it. Server-rendered, no JavaScript, no flash, nothing to keep in
 * sync but the attribute.
 */
export function QuoteBandSection({ locale }: { locale: Locale }) {
  return (
    <section data-quote-band className="border-t bg-sand/50">
      <div className="site-container py-12 lg:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-h3 text-balance text-ink">
              {ui.quoteBandHeading[locale]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              {ui.quoteBandLead[locale]}
            </p>
          </div>

          <div className="mt-8">
            <QuoteStartForm
              locale={locale}
              idPrefix="band"
              // The hero version floats on a photograph and needs the heavy
              // shadow; here it sits on a flat band, where that shadow reads
              // as grime. A ring is enough to lift it off the sand.
              className="shadow-none ring-ink/10"
            />
          </div>
        </div>
    </section>
  );
}
