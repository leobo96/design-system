// Site layout: document shell. Delegates <html><head><body> to Layout from
// the design system; the caller supplies site-specific head (theme-color,
// theme boot script, HeadContent) and body scripts (Scripts).
// Navigation (header/rail), Colophon (footer), skip link and the page grid
// live here — children render inside <main>.
// All data is injected via props; no import from outside the design system.
import type { ReactNode } from "react";
import { cx } from "tailwind-variants/lite";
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
  railExpanded: boolean;
  toggleRail: () => void;
  activeId: string;
  handleNavigate: (id: string) => void;
};

/**
 * Site layout shell. Renders the document skeleton via design-system Layout
 * and injects site-specific <head> (color-scheme, theme-color, boot script)
 * and body scripts. Navigation (header/rail), Colophon (footer), skip link
 * and the page grid live here — children render inside <main>.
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
  railExpanded,
  toggleRail,
  activeId,
  handleNavigate,
}: SiteLayoutProps) {
  const PAGE_GRID =
    "mx-auto grid max-w-size-page-max grid-cols-page justify-center gap-(--spacing-page-gap) px-28 max-rail:block max-rail:max-w-size-page-bar-max max-phone:max-w-size-page-phone-max max-phone:px-20 rail-compact:px-24 print:block";
  const PAGE_GRID_TRANSITION = "transition-grid-columns duration-280 ease-out";

  const navigationProps: SiteHeaderProps = {
    activeId,
    theme,
    railExpanded,
    onToggleTheme: toggleTheme,
    onToggleRail: toggleRail,
    onNavigate: handleNavigate,
    topbar: false,
    navItems,
    aboutLinks,
    signature,
  };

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
        className={cx(
          "absolute h-size-1 w-size-1 overflow-hidden clip-hidden print:hidden! focus:relative focus:mt-8 focus:ml-page-margin focus:flex focus:h-auto focus:min-h-size-44 focus:w-size-content-max focus:items-center focus:overflow-visible focus:rounded-none focus:border-0 focus:border-b focus:border-dotted focus:border-border-subtle focus:bg-surface-page focus:px-8 focus:outline-offset-focus focus:clip-none focus:max-rail:mx-auto focus:max-rail:w-size-content-inset focus:max-phone:w-size-content-inset-phone",
        )}
        href="#main"
      >
        Skip to main content
      </a>
      {/* layout-look-exception: page-grid-transition */}
      <div className={cx(PAGE_GRID, PAGE_GRID_TRANSITION)}>
        <Navigation {...navigationProps} />
        <main
          id="main"
          tabIndex={-1}
          className="col-start-1 min-w-size-0 pb-16 max-rail:mx-auto max-rail:max-w-size-content-max"
        >
          {children}
        </main>
      </div>
      <Colophon
        signature={signature}
        aboutLinks={aboutLinks}
        footerColophon={footerColophon}
      />
    </Layout>
  );
}
