import { MessageCircleIcon } from "lucide-react";

import { QuoteStartForm } from "@/components/home/quote-start-form";
import { ui } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { whatsappUrl } from "@/lib/site";
import { cn } from "cn";

/**
 * The journey starter and the WhatsApp button, at the foot of every hero.
 *
 * ## Why it carries its own panel
 *
 * There is no shared hero on this site: all sixty-eight pages build their
 * own, and they are not alike. Some are full-bleed dark images with white
 * text pulled up under the header; others are light two-column layouts with
 * a photograph beside the copy. A band that inherited its hero's background
 * would be unreadable on half of them.
 *
 * So this renders a self-contained card — the same card the home hero has
 * always used — inside its own `site-container`. That makes it safe to drop
 * in at the end of any hero, dark or light, without knowing anything about
 * the section it lands in.
 *
 * ## The two ways out
 *
 * The form is the considered route: three fields, then the full enquiry page.
 * The WhatsApp button is the immediate one, for the visitor who would rather
 * type than fill anything in. Both end in the same place — a written
 * quotation — and neither books anything, which the form's own note says.
 *
 * `idPrefix="hero"` keeps these fields distinct from the band above the
 * footer, which uses "band". Without that the two forms on a page would share
 * `id="pickup"` and every label would point at the wrong input.
 */
export function HeroQuote({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  const whatsapp = whatsappUrl(ui.whatsappPrefill[locale]);

  return (
    <div className={cn("site-container pb-12 lg:pb-16", className)}>
      <div className="mx-auto max-w-5xl">
        <QuoteStartForm locale={locale} idPrefix="hero" />

        {whatsapp ? (
          <div className="mt-4 flex justify-center">
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-lg bg-[#25D366] px-6 text-sm font-semibold text-[#0b3d25] shadow-lg transition-colors hover:bg-[#1eb855] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageCircleIcon aria-hidden className="size-4" />
              {ui.bookOnWhatsapp[locale]}
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
