import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMdxBySlug, getAllMdxSlugs, getAllMdxFiles } from "@/lib/mdx";
import { defaultLocale, locales, type Locale } from "@/i18n/config";
import { MdxRenderer } from "@/components/mdx/MdxRenderer";
import { ArticleSubNav } from "@/components/layout/ArticleSubNav";
import { ArticleHero } from "@/components/layout/ArticleHero";
import { ArticleShell } from "@/components/layout/ArticleShell";
import { ArticlePager } from "@/components/layout/ArticlePager";
import { ReadingProgressBar } from "@/components/ui/ReadingProgressBar";
import { ThemeBadges } from "@/components/ui/ThemeBadges";
import { createPageMetadata, SITE_URL } from "@/lib/metadata";
import { resolveOgImageUrl } from "@/lib/og-images";
import {
  createArticleSchema,
  createFAQPageSchema,
  serializeJsonLd,
} from "@/lib/structured-data";
import { getPageFaqs } from "@/data/page-faqs";
import { getPageExtraSchemas } from "@/data/page-schemas";
import { sanitizeSlugForHref } from "@/lib/section-utils";
import {
  getAlternateLocalePath,
  getAvailableLocalePaths,
} from "@/lib/slug-aliases";

interface ContentPageProps {
  readonly params: Promise<{ locale: string; slug: string }>;
}

/**
 * Generate static params for all MDX content files in the target locale.
 * Required for SSG with `output: 'export'`. Reading per-locale directories
 * ensures URLs stay in sync with the locale-specific slugs on disk, which
 * matters when slugs diverge between languages (for example when a French
 * slug has been translated to English).
 *
 * `output: 'export'` cannot build a route whose `generateStaticParams`
 * returns `[]` for one parent param combination -- it fails the whole build
 * with a misleading "missing generateStaticParams()" error even though the
 * function is present (see https://github.com/vercel/next.js/issues/71862).
 * If a locale has no root MDX files, falling back to the default locale's
 * slug list works around it. The page checks the requested locale's files
 * and renders a static 404 for each untranslated fallback slug; locales with
 * a partial translation set only generate the slugs in their own directory.
 */
export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}): Array<{ slug: string }> {
  const localSlugs = getAllMdxSlugs(params.locale);
  const slugs = localSlugs.length > 0 ? localSlugs : getAllMdxSlugs(defaultLocale);
  return [...slugs].map((slug) => ({ slug }));
}

/**
 * Generate metadata from MDX frontmatter.
 */
export async function generateMetadata({ params }: ContentPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  if (!getAllMdxSlugs(resolvedParams.locale).includes(resolvedParams.slug)) {
    return {};
  }
  const { frontmatter } = getMdxBySlug(resolvedParams.slug, resolvedParams.locale);
  const pathsByLocale = getAvailableLocalePaths(
    `/content/${resolvedParams.slug}`,
    resolvedParams.locale as Locale,
    (targetLocale) => getAllMdxSlugs(targetLocale),
  );

  // CTN-10 : vignette OG generee par article (1200x630), sinon fallback sur
  // l'image OG par defaut du site via createPageMetadata.
  const ogImage = resolveOgImageUrl(
    resolvedParams.locale,
    resolvedParams.slug,
    "hero",
  );

  return createPageMetadata({
    title: frontmatter.title,
    description: frontmatter.description,
    path: `/${resolvedParams.locale}/content/${resolvedParams.slug}`,
    locale: resolvedParams.locale,
    availableLocales: Object.keys(pathsByLocale),
    pathsByLocale,
    ...(ogImage ? { ogImage } : {}),
  });
}

/**
 * Resolve previous and next articles for navigation.
 */
function getAdjacentArticles(currentSlug: string, locale: string) {
  const allFiles = getAllMdxFiles(locale);
  const currentIndex = allFiles.findIndex((f) => f.slug === currentSlug);

  return {
    prev: currentIndex > 0 ? allFiles[currentIndex - 1] : null,
    next: currentIndex !== -1 && currentIndex < allFiles.length - 1 ? allFiles[currentIndex + 1] : null,
  };
}

export default async function ContentPage({ params }: ContentPageProps) {
  const resolvedParams = await params;
  if (!getAllMdxSlugs(resolvedParams.locale).includes(resolvedParams.slug)) {
    notFound();
  }
  setRequestLocale(resolvedParams.locale);
  const { frontmatter, content } = getMdxBySlug(
    resolvedParams.slug,
    resolvedParams.locale
  );
  const { prev, next } = getAdjacentArticles(
    resolvedParams.slug,
    resolvedParams.locale
  );
  const tCommon = await getTranslations("common");
  const tBreadcrumb = await getTranslations("breadcrumb");
  const locale = resolvedParams.locale as Locale;
  const currentArticlePath = `/content/${resolvedParams.slug}/`;
  const alternateLocaleLinks = locales.flatMap((targetLocale) => {
    if (targetLocale === locale) return [];

    const targetPath = getAlternateLocalePath(
      currentArticlePath,
      locale,
      targetLocale,
    );
    const targetSlug = targetPath.split("/").filter(Boolean).at(-1);
    return targetSlug && getAllMdxSlugs(targetLocale).includes(targetSlug)
      ? [{ locale: targetLocale, href: targetPath }]
      : [];
  });
  const articleUrl = `${SITE_URL}/${resolvedParams.locale}/content/${resolvedParams.slug}/`;

  // SEO-4 — FAQPage JSON-LD si la page a des Q/R configurees.
  const faqs = getPageFaqs(`/content/${resolvedParams.slug}`, resolvedParams.locale);
  const faqJsonLdHtml = faqs
    ? serializeJsonLd(createFAQPageSchema(faqs))
    : null;

  // DSK-8 — Schemas additionnels (HowTo) pour les articles demo de workflow.
  const extraSchemaHtml = getPageExtraSchemas(
    `/content/${resolvedParams.slug}`,
    resolvedParams.locale,
  ).map((schema) => serializeJsonLd(schema));

  // DSK-1 — Article JSON-LD pour chaque article editorial racine.
  const articleJsonLdHtml = serializeJsonLd(
    createArticleSchema({
      title: frontmatter.title,
      description: frontmatter.description,
      url: articleUrl,
      locale,
      datePublished: frontmatter.datePublished,
      dateModified: frontmatter.dateModified,
    })
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: articleJsonLdHtml }}
      />

      {faqJsonLdHtml && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: faqJsonLdHtml }}
        />
      )}

      {extraSchemaHtml.map((html) => (
        <script
          key={`extra-schema-${html.length}-${html.slice(0, 24)}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ))}

      {/* RG2-02 — Barre de progression de lecture en haut de page */}
      <ReadingProgressBar />

      <ArticleSubNav
        currentLocale={locale}
        alternateLocaleLinks={alternateLocaleLinks}
        ariaLabelBreadcrumb={tBreadcrumb("ariaLabel")}
        crumbs={[
          { label: tCommon("home"), href: "/" },
          {
            label: tBreadcrumb("sections.content"),
            href: "/content/",
          },
          { label: frontmatter.title },
        ]}
      />

      <ArticleHero
        category={frontmatter.badge}
        title={frontmatter.title}
        lead={frontmatter.description}
        datePublished={frontmatter.datePublished}
        dateModified={frontmatter.dateModified}
        publishedLabel={tCommon("published")}
        modifiedLabel={tCommon("updated")}
        locale={locale === "en" ? "en-US" : locale === "es" ? "es-ES" : "fr-FR"}
        themeBadges={
          frontmatter.themes && frontmatter.themes.length > 0 ? (
            <ThemeBadges themes={frontmatter.themes} />
          ) : null
        }
      />

      <ArticleShell
        shareUrl={articleUrl}
        shareTitle={frontmatter.title}
        shareLabel={tCommon("share")}
        copyAriaLabel={tCommon("copyLink")}
        copiedLabel={tCommon("linkCopied")}
      >
        <MdxRenderer source={content} locale={resolvedParams.locale} />
      </ArticleShell>

      {/* RG2-08 — Pager refondu */}
      <ArticlePager
        previousLabel={tCommon("previous")}
        nextLabel={tCommon("next")}
        prev={
          prev
            ? {
                href: `/content/${sanitizeSlugForHref(prev.slug)}/`,
                title: prev.frontmatter.title,
              }
            : null
        }
        next={
          next
            ? {
                href: `/content/${sanitizeSlugForHref(next.slug)}/`,
                title: next.frontmatter.title,
              }
            : null
        }
      />
    </>
  );
}
