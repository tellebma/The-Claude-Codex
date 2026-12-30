import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import { getSectionMdxBySlug, getSectionMdxSlugs, getSectionSlugParams } from "@/lib/mdx";
import { createPageMetadata } from "@/lib/metadata";
import { getAvailableLocalePaths } from "@/lib/slug-aliases";
import type { Locale } from "@/i18n/config";
import SectionSlugContent from "@/components/layout/SectionSlugContent";

const SECTION = "enterprise";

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

export default async function EnterpriseSlugPage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  return (
    <SectionSlugContent
      section={SECTION}
      slug={slug}
      locale={locale}
      icon={Building2}
    />
  );
}
