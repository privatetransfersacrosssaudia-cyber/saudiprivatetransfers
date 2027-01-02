import Link from "next/link";
import { ArrowRightIcon, MessageCircleIcon, TicketXIcon } from "lucide-react";

import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import { whatsappUrl } from "@/lib/site";

/**
 * The flight-disruption card.
 *
 * One card, on every airport page, for the traveller whose flight has just
 * fallen through. It exists because that person is standing in an airport,
 * and the airport page is where they land — not on a service page they have
 * never heard of.
 *
 * ## Why it carries the three steps
 *
 * It began as a strip with a heading and a link to
 * `/flight-cancellation-transfers/`. That told a reader the page existed and
 * nothing about what to do, and on a bad hour "read our other page" is not a
 * useful instruction. The owner asked for a card that says what happens
 * next and lets someone start from where they are, so the card now carries
 * the three steps of the actual process and both ways in — WhatsApp for the
 * traveller who would rather type, the quote form for the one who would
 * rather fill in fields — with the page itself as the third, quieter link
 * for anyone still deciding whether the road is worth it at all.
 *
 * ## What it is careful not to say
 *
 * It does not say flights *are* cancelled. That would be a claim about the
 * world this site cannot stand behind and would be wrong on most days. It
 * says: if yours was, here is what to do. True in any week of the year,
 * which is the only kind of sentence worth baking into fourteen pages.
 *
 * It does not say we arrange everything. We arrange the car, the driver and
 * the plan; we do not book hotels, we do not rebook flights and we are not a
 * travel agency. Step three says what we actually do, because a promise this
 * card cannot keep is worse than no card.
 *
 * It does not alarm. A red alert bar on an airport page reads as news, and
 * this company is not a news source. Brass on sand is the site's ordinary
 * emphasis and it is enough.
 *
 * ## The WhatsApp prefill
 *
 * Specific to this card rather than the site-wide one: a message that opens
 * with the cancelled flight saves the traveller explaining it and tells the
 * desk at a glance what kind of enquiry has arrived. The prompt names the
 * three things the quotation cannot be written without.
 */

const prefill = {
  en: "Hello — my flight has been cancelled. I need a private car. Where I am now: ; Where I need to get to: ; How many travelling: ",
  ar: "مرحبًا — أُلغيت رحلتي وأحتاج سيارة خاصة. موقعي الآن: ؛ وجهتي: ؛ عدد المسافرين: ",
};

const steps = [
  {
    en: "Tell us where you are and where you need to be, and when.",
    ar: "أخبرنا أين أنت وأين يلزمك أن تكون، ومتى.",
  },
  {
    en: "A written quotation comes back with the vehicle, the price and what is included.",
    ar: "يصلك عرض سعر مكتوب فيه المركبة والسعر وما يشمله.",
  },
  {
    en: "Say yes and we arrange the car, the driver and the plan for the day.",
    ar: "قُل نعم فنرتّب السيارة والسائق وخطة اليوم.",
  },
];

export function DisruptionBand({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  const whatsapp = whatsappUrl(prefill[locale]);

  return (
    <div className={className}>
      <div className="overflow-hidden rounded-2xl bg-brass/12 ring-1 ring-brass/25">
        <div className="grid gap-8 p-7 lg:grid-cols-12 lg:gap-10 lg:p-9">
          <div className="lg:col-span-5">
            <div className="flex items-start gap-4">
              <TicketXIcon
                aria-hidden
                className="mt-1 size-6 shrink-0 text-brass-deep"
              />
              <div>
                <p className="text-h3 text-balance text-ink">
                  {locale === "ar"
                    ? "أُلغيت رحلتك أو تأخرت؟"
                    : "Flight cancelled or delayed?"}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">
                  {locale === "ar"
                    ? "لا تنتظر طابورًا لتعرف خياراتك. أخبرنا بالرحلة ويصلك عرض سعر مكتوب، ونرتّب الباقي. وفي بعض المسارات يكون الطريق بديلًا حقيقيًا، وفي بعضها لا — وسنقول لك أيّهما رحلتك."
                    : "Don't wait in a queue to find out your options. Tell us the journey, get a written quotation back, and we arrange the rest. On some routes the road is a real alternative and on others it is not — we will tell you which one yours is."}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="space-y-3.5">
              {steps.map((step, index) => (
                <li key={step.en} className="flex items-start gap-3.5">
                  <span
                    aria-hidden
                    className="numeric mt-px inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brass-deep text-xs font-semibold text-white"
                  >
                    {index + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-ink/80">
                    {step[locale]}
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {whatsapp ? (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#25D366] px-5 text-sm font-semibold text-[#0b3d25] transition-colors hover:bg-[#1eb855]"
                >
                  <MessageCircleIcon aria-hidden className="size-4 shrink-0" />
                  {locale === "ar"
                    ? "راسلنا الآن على واتساب"
                    : "Message us on WhatsApp"}
                </a>
              ) : null}

              <Link
                href={href(locale, "getQuote")}
                className="group inline-flex h-12 items-center gap-2 rounded-lg bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-ink/90"
              >
                {locale === "ar" ? "اطلب عرض سعر" : "Request a quote"}
                <ArrowRightIcon
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                />
              </Link>
            </div>

            <Link
              href={href(locale, "flightCancellation")}
              className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-palm-deep hover:text-palm"
            >
              {locale === "ar"
                ? "أولًا: هل الطريق يناسب رحلتك؟"
                : "First — is the road right for your journey?"}
              <ArrowRightIcon
                aria-hidden
                className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
