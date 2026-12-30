import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ArticleSubNav } from "@/components/layout/ArticleSubNav";

vi.mock("@/i18n/navigation", () => ({
  Link: ({
    href,
    locale,
    children,
    className,
  }: Readonly<{
    href: string;
    locale?: string;
    children: React.ReactNode;
    className?: string;
  }>) => (
    <a href={href} data-locale={locale} className={className}>
      {children}
    </a>
  ),
}));

describe("ArticleSubNav", () => {
  it("renders the breadcrumb chain with chevron separators", () => {
    render(
      <ArticleSubNav
        currentLocale="fr"
        alternateLocaleLinks={[]}
        ariaLabelBreadcrumb="Fil d'Ariane"
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Contenus", href: "/content/" },
          { label: "Article test" },
        ]}
      />
    );

    expect(screen.getByText("Accueil")).toBeInTheDocument();
    expect(screen.getByText("Contenus")).toBeInTheDocument();
    expect(screen.getByText("Article test")).toBeInTheDocument();
    // Last item is current : not a link
    expect(screen.getByText("Article test").tagName).toBe("SPAN");
  });

  it("renders only links for non-last items with href", () => {
    const { container } = render(
      <ArticleSubNav
        currentLocale="fr"
        alternateLocaleLinks={[]}
        ariaLabelBreadcrumb="Fil"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Current" },
        ]}
      />
    );
    const links = container.querySelectorAll("nav a");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", "/");
  });

  it("renders links to each available alternate locale", () => {
    render(
      <ArticleSubNav
        currentLocale="es"
        alternateLocaleLinks={[
          { locale: "fr", href: "/content/intro/" },
          { locale: "en", href: "/content/intro/" },
        ]}
        ariaLabelBreadcrumb="Fil"
        crumbs={[{ label: "Article" }]}
      />
    );
    // RG2-01 typescript:S6819 : role="group" remplace par <nav aria-label>
    const langSwitcher = screen.getByRole("navigation", { name: "Langue" });
    expect(langSwitcher).toBeInTheDocument();
    expect(screen.getByText("ES")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "FR" })).toHaveAttribute(
      "data-locale",
      "fr",
    );
    expect(screen.getByRole("link", { name: "EN" })).toHaveAttribute(
      "data-locale",
      "en",
    );
  });

  it("does not render the lang switcher when no alternate locale exists", () => {
    render(
      <ArticleSubNav
        currentLocale="fr"
        alternateLocaleLinks={[]}
        ariaLabelBreadcrumb="Fil"
        crumbs={[{ label: "Article" }]}
      />
    );
    expect(
      screen.queryByRole("navigation", { name: "Langue" })
    ).not.toBeInTheDocument();
  });
});
