// Site layout: document shell. Delegates <html><head><body> to Layout from
// the design system; the caller supplies site-specific head (theme-color,
// theme boot script, HeadContent) and body scripts (Scripts).
// The header bar, footer and skip link live here; children render inside an
// unconstrained <main>, so a page can run full width.
// All data is injected via props; no import from outside the design system.
import type { ReactNode } from "react";
import { Layout } from "../Layout/Layout";
import { Navigation } from "./Navigation";
import { Colophon } from "./Colophon";
import type { SiteHeaderProps } from "./types";

export type SiteLayoutProps = {
  children: ReactNode;
  /** Extra elements rendered inside <head> (e.g. router HeadContent). */
  headExtra?: ReactNode;
  /** Elements rendered inside <body> after children (e.g. router Scripts). */
  bodyScripts?: ReactNode;
  /** Inline theme boot script (runs before first paint). */
  themeScript?: string;
  navItems: readonly { id: string; label: string }[];
  aboutLinks: readonly { label: string; href: string }[];
  signature: { mark: string; note: string };
  footerColophon: string;
  theme: "light" | "dark";
  toggleTheme: () => void;
  activeId: string;
  handleNavigate: (id: string) => void;
};

/**
 * Site layout shell. Renders the document skeleton via design-system Layout
 * and injects site-specific <head> (color-scheme, theme-color, boot script)
 * and body scripts, then the header bar, <main> and the footer.
 */
export function SiteLayout({
  children,
  headExtra,
  bodyScripts,
  themeScript,
  navItems,
  aboutLinks,
  signature,
  footerColophon,
  theme,
  toggleTheme,
  activeId,
  handleNavigate,
}: SiteLayoutProps) {
  return (
    <Layout
      lang="en"
      headExtra={
        <>
          <meta name="color-scheme" content="light" />
          <meta name="theme-color" content="#EDE6DA" />
          {themeScript ? (
            // THEME_BOOT_SCRIPT is a build-time constant, never user input; it must run inline before first paint.
            // oxlint-disable-next-line react/no-danger
            <script dangerouslySetInnerHTML={{ __html: themeScript }} />
          ) : null}
          {headExtra}
        </>
      }
      bodyScripts={bodyScripts}
    >
      {/* layout-look-exception: skip-link */}
      <a
        className="sr-only print:hidden! focus:not-sr-only focus:mx-auto focus:block focus:min-h-44 focus:px-8 focus:py-12 focus:font-mono focus:text-small"
        href="#main"
      >
        Skip to main content
      </a>
      <Navigation
        activeId={activeId}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={handleNavigate}
        navItems={navItems}
        signature={signature}
      />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Colophon aboutLinks={aboutLinks} footerColophon={footerColophon} />
    </Layout>
  );
}
