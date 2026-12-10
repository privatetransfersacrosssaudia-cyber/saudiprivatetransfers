import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { LongHaulPageBody } from "@/components/long-haul/long-haul-page";
import { dubaiToRiyadh as content } from "@/lib/content/long-haul/dubai-riyadh";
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
}: PageProps<"/[locale]/dubai-to-riyadh">): Promise<Metadata> {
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

export default async function Page({
  params,
}: PageProps<"/[locale]/dubai-to-riyadh">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const crumbList = crumbs(locale);
  const photo = image(content.imageKey);

  const jsonLd = clusterPageJsonLd({
    locale,
    routeKey: content.routeKey,
    title: content.seo.title[locale],
    description: content.seo.description[locale],
    imageUrl: photo.src,
    crumbs: crumbList,
    faqEntries: content.faqs.map((f) => ({
      question: f.question[locale],
      answer: f.answer[locale],
    })),
    serviceName: content.hero.h1[locale],
    serviceDescription: content.hero.lead[locale],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
      <LongHaulPageBody locale={locale} content={content} crumbs={crumbList} />
    </>
  );
}
