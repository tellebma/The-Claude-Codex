import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { getSectionMdxBySlug, getSectionMdxSlugs, getSectionSlugParams } from "@/lib/mdx";
import { createPageMetadata } from "@/lib/metadata";
import { getAvailableLocalePaths } from "@/lib/slug-aliases";
import type { Locale } from "@/i18n/config";
import { createFAQPageSchema } from "@/lib/structured-data";
import { getPageFaqs } from "@/data/page-faqs";
import { getPageExtraSchemas } from "@/data/page-schemas";
import { TutoArticleContent } from "@/components/layout/TutoArticleContent";

const SECTION = "agents";

interface PageProps {
  readonly params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}): Array<{ slug: string }> {
  return getSectionSlugParams(SECTION, params.locale);
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!getSectionMdxSlugs(SECTION, locale).includes(slug)) {
    return {};
  }
  const { frontmatter } = getSectionMdxBySlug(SECTION, slug, locale);
  const pathsByLocale = getAvailableLocalePaths(
    `/${SECTION}/${slug}`,
    locale as Locale,
    (targetLocale) => getSectionMdxSlugs(SECTION, targetLocale),
  );

  return createPageMetadata({
    title: frontmatter.title,
    description: frontmatter.description,
    path: `/${locale}/${SECTION}/${slug}`,
    locale,
    publishedTime: frontmatter.datePublished,
    modifiedTime: frontmatter.dateModified,
    availableLocales: Object.keys(pathsByLocale),
    pathsByLocale,
  });
}

export default async function AgentsSlugPage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  // TUTO-6 (batch 4) — section agents entierement migree vers le shell article.
  const faqs = getPageFaqs(`/${SECTION}/${slug}`, locale);
  const extraSchemas = [
    ...(faqs ? [createFAQPageSchema(faqs)] : []),
    ...getPageExtraSchemas(`/${SECTION}/${slug}`, locale),
  ];
  const extraJsonLd = extraSchemas.length > 0 ? extraSchemas : undefined;

  return (
    <TutoArticleContent
      section={SECTION}
      slug={slug}
      locale={locale}
      extraJsonLd={extraJsonLd}
    />
  );
}
