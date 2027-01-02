import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { DubaiRoadPageBody } from "@/components/cross-border/dubai-road-page";
import { dammamToDubai as content } from "@/lib/content/cross-border/dammam-dubai";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { ui } from "@/lib/i18n/dictionary";
import { image } from "@/lib/site-images";
import { pageMetadata } from "@/lib/seo";
import { clusterPageJsonLd, jsonLdScript, type Crumb } from "@/lib/structured-data";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/dammam-to-dubai">): Promise<Metadata> {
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

const crumbs = (locale: Locale): Crumb[] => [
  { name: ui.home[locale], routeKey: "home" },
  {
    name: locale === "ar" ? "النقل عبر الحدود" : "Cross-border transfers",
    routeKey: "crossBorderTransfers",
  },
  { name: content.crumbLabel[locale], routeKey: content.routeKey },
];

/**
 * One of the two Dammam ⇄ Dubai pages. The shape lives in
 * `components/cross-border/dubai-road-page.tsx`; the writing, the figures and
 * the reasoning live in `lib/content/cross-border/dammam-dubai.ts`.
 *
 * `areaServed` names both countries because this journey is genuinely served
 * in both, and the `Trip` entity carries the published distance and driving
 * time so a model answering "how far is Dammam from Dubai by road" has the
 * figure from the rate card rather than from the prose around it.
 */
export default async function Page({ params }: PageProps<"/[locale]/dammam-to-dubai">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const crumbList = crumbs(locale);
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
              crumbs: crumbList,
              serviceName: content.hero.h1[locale],
              serviceDescription: content.seo.description[locale],
              areaServed: ["SA", "AE"],
              faqEntries: content.faqs.map((faq) => ({
                question: faq.question[locale],
                answer: faq.answer[locale],
              })),
            }),
          ),
        }}
      />

      <DubaiRoadPageBody
        locale={locale}
        content={content}
        crumbs={crumbList}
        direction="outbound"
      />
    </>
  );
}
