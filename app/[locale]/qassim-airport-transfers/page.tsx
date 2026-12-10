import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { AirportPageBody } from "@/components/airports/airport-page";
import { airports } from "@/lib/content/airports/airports";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { ui } from "@/lib/i18n/dictionary";
import { image } from "@/lib/site-images";
import { pageMetadata } from "@/lib/seo";
import { clusterPageJsonLd, jsonLdScript, type Crumb } from "@/lib/structured-data";

const content = airports.find((a) => a.routeKey === "qassimAirport")!;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/qassim-airport-transfers">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({
    locale,
    routeKey: content.routeKey,
    title: content.seo.title[locale],
    description: content.seo.description[locale],
    imageKey: content.imageKey,
  });
}

/** Three levels: the airport page sits under its city hub. */
const crumbs = (locale: Locale): Crumb[] => [
  { name: ui.home[locale], routeKey: "home" },
  {
    name: { en: "Buraydah", ar: "بريدة" }[locale],
    routeKey: content.cityRouteKey,
  },
  { name: content.crumbLabel[locale], routeKey: content.routeKey },
];

/**
 * Buraydah airport transfers (QAS).
 *
 * One of nine regional airport pages that share `AirportPageBody`. The facts
 * on it — the airport's name, and any distance — come from the Buraydah city
 * hub, which is owner-approved copy; the IATA code was verified against the
 * IATA code search rather than assumed. See lib/content/airports/airports.ts
 * for why no fare is published.
 */
export default async function QassimAirportPage({
  params,
}: PageProps<"/[locale]/qassim-airport-transfers">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const photo = image(content.imageKey);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            clusterPageJsonLd({
              locale,
              routeKey: content.routeKey,
              title: content.seo.title[locale],
              description: content.seo.description[locale],
              imageUrl: photo.src,
              crumbs: crumbs(locale),
              serviceName: content.crumbLabel[locale],
              serviceDescription: content.seo.description[locale],
              faqEntries: content.faqs.map((faq) => ({
                question: faq.question[locale],
                answer: faq.answer[locale],
              })),
            })
          ),
        }}
      />
      <AirportPageBody content={content} locale={locale} crumbs={crumbs(locale)} />
    </>
  );
}
