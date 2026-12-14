/**
 * Single source of truth for brand and deployment details.
 *
 * Everything here is referenced by the layout, metadata and structured data,
 * so changing a value once updates the whole site. The canonical URL, Open
 * Graph tags and JSON-LD all derive from `url`: NEXT_PUBLIC_SITE_URL overrides
 * it (local QA sets it to localhost), and without it the production domain
 * is used, so a build that forgets the variable still emits correct URLs.
 */

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://privatetransfersacrosssaudia.com";

export const site = {
  name: "Private Transfers Across Saudi",
  shortName: "Private Transfers Across Saudi",
  /** Used in the SEO title after the main keyword. */
  brand: "Private Transfers Across Saudi",
  url: rawUrl.replace(/\/$/, ""),
  /** Default site description, per locale. Pages override with their own. */
  description: {
    en:
      "Private car and van transfers across Saudi Arabia — airports, hotels, " +
      "city-to-city routes and pilgrimage journeys. Send your journey details " +
      "and receive a quotation.",
    ar:
      "نقل خاص بالسيارات والڤانات في جميع أنحاء السعودية — المطارات والفنادق " +
      "والرحلات بين المدن ورحلات الحج والعمرة. أرسل تفاصيل رحلتك واحصل على عرض سعر.",
  },
  /**
   * Contact routes. The footer, the floating WhatsApp button and the quote
   * flow all read from here, so there is one place to update. A value left as
   * null is hidden in the UI rather than published as a channel that does not
   * work.
   *
   * `whatsapp` is digits only, in international format with no plus sign and
   * no spaces — that is the form wa.me expects in its path.
   */
  contact: {
    /**
     * The general address. Published wherever the site shows a single address
     * — the footer, the contact page, and the privacy and terms pages, where
     * a data or policy enquiry is not a booking.
     */
    email: "info@privatetransfersacrosssaudia.com" as string | null,
    /**
     * Bookings and quotations.
     *
     * This is the address transactional email should come *from* and reply
     * *to*, so a customer answering a quotation reaches the desk that sent
     * it rather than a general inbox. `emailConfig()` in lib/crm/config.ts
     * uses it as the Reply-To fallback; the From itself is set by
     * `CRM_EMAIL_FROM` in the environment and must match this address.
     */
    bookingEmail: "booking@privatetransfersacrosssaudia.com" as string | null,
    /**
     * The Saudi number, published in full in the contact bar and the footer
     * and used for both `tel:` and WhatsApp. One number, two channels — the
     * bar links it both ways rather than printing it twice.
     */
    phone: "+966539013457" as string | null,
    whatsapp: "966539013457" as string | null,
  },
  /**
   * Public profiles for the business.
   *
   * These are rendered in the footer and, more importantly, emitted as
   * `sameAs` on the Organization in the JSON-LD: that is how a search engine
   * is told these accounts and this domain are one entity rather than four
   * unrelated things with similar names.
   *
   * **Canonical profile URLs only.** The Pinterest account was supplied as a
   * `pin.it` short link, which resolves to the profile with an `invite_code`
   * and `sender` attached. That form is a personal invitation, not an
   * address: it carries a token that does not belong in public markup, and a
   * shortener can expire or be re-pointed, which would break `sameAs` and
   * send the entity signal somewhere else. The resolved, parameter-free URL
   * is stored instead.
   *
   * A value left as null is hidden rather than published as a dead link.
   */
  social: {
    instagram: "https://www.instagram.com/privatetransfersacrosssaudia/" as string | null,
    facebook: "https://www.facebook.com/profile.php?id=61597530902042" as string | null,
    pinterest: "https://www.pinterest.com/acrosssaudia/" as string | null,
  },
  /** Areas the service is positioned around, nationwide rather than one city. */
  serviceArea: "Saudi Arabia",
} as const;

export type SocialKey = keyof typeof site.social;

/**
 * The configured profile URLs, in a stable order, skipping any left null.
 *
 * Used by both the footer and the Organization's `sameAs`, so the two can
 * never disagree about which accounts the business claims.
 */
export function socialProfiles(): { key: SocialKey; label: string; url: string }[] {
  const labels: Record<SocialKey, string> = {
    instagram: "Instagram",
    facebook: "Facebook",
    pinterest: "Pinterest",
  };
  // flatMap rather than map+filter: returning [] for an unset profile
  // narrows `url` to string without a type predicate to get wrong.
  return (Object.keys(labels) as SocialKey[]).flatMap((key) => {
    const url = site.social[key];
    return url ? [{ key, label: labels[key], url }] : [];
  });
}

export const absoluteUrl = (path = "/") =>
  new URL(path, site.url || "https://privatetransfersacrosssaudia.com").toString();

/**
 * A wa.me link, optionally carrying a first message.
 *
 * Returns null when no WhatsApp number is configured, so every caller has to
 * decide what to render in that case rather than producing a link to
 * `wa.me/null`.
 */
export function whatsappUrl(message?: string): string | null {
  const number = site.contact.whatsapp;
  if (!number) return null;
  const digits = number.replace(/\D/g, "");
  if (!digits) return null;
  return message
    ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${digits}`;
}
