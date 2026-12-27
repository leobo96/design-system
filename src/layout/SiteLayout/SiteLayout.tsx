// Site layout: document shell. Delegates <html><head><body> to Layout from
// the design system; the caller supplies site-specific head (theme-color,
// theme boot script, HeadContent) and body scripts (Scripts).
// The frame is the landing one: a 760px column, the rail on its right from
// 1024px and the phone header below it. Needs rail.css.
// All data is injected via props; no import from outside the design system.
import type { ReactNode } from "react";
import { Layout } from "../Layout/Layout";
import { Navigation } from "./Navigation";
import { Colophon } from "./Colophon";
import { SITE_LABELS, type SiteLabels } from "./types";
import { LandingFrame } from "../LandingFrame/LandingFrame";
import { Rail, type RailLabels } from "../Rail/Rail";
import { useRail } from "../Rail/useRail";
import { BrandMark } from "../../components/BrandMark/BrandMark";
import { LanguageSwitch, type LanguageSwitchProps } from "../../components/LanguageSwitch/LanguageSwitch";
import { NavList } from "../../components/NavList/NavList";
import { ProfileLinks, type ProfileLink } from "../../components/ProfileLinks/ProfileLinks";
import { ThemeToggle } from "../../components/ThemeToggle/ThemeToggle";

export type SiteLayoutProps = {
  children: ReactNode;
  /** Extra elements rendered inside <head> (e.g. router HeadContent). */
  headExtra?: ReactNode;
  /** Elements rendered inside <body> after children (e.g. router Scripts). */
  bodyScripts?: ReactNode;
  /** Inline theme boot script (runs before first paint). */
  themeScript?: string;
  navItems: readonly { id: string; label: string }[];
  /** Profile links: rail, menu and footer. Give each an icon for the collapsed rail. */
  aboutLinks: readonly ProfileLink[];
  signature: { mark: string; note: string };
  footerColophon: string;
  theme: "light" | "dark";
  toggleTheme: () => void;
  activeId: string;
  handleNavigate: (id: string) => void;
  /** Document language. Default "en". */
  lang?: string;
  language?: LanguageSwitchProps;
  labels?: Partial<SiteLabels>;
  railLabels?: Partial<RailLabels>;
};

/**
 * Site layout shell. Renders the document skeleton via design-system Layout
 * and injects site-specific <head> (color-scheme, theme-color, boot script)
 * and body scripts, then the header, <main>, the footer and the rail.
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
  lang = "en",
  language,
  labels,
  railLabels,
}: SiteLayoutProps) {
  const text = { ...SITE_LABELS, ...labels };
  const { railExpanded, toggleRail } = useRail();
  const themeLabels = { light: text.light, dark: text.dark, toggle: text.darkMode };
  return (
    <Layout
      lang={lang}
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
        className="sr-only print:hidden! focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:flex focus:min-h-44 focus:items-center focus:bg-surface-page focus:px-8 focus:font-mono focus:text-small active:bg-surface-card"
        href="#main"
      >
        {text.skip}
      </a>
      <Navigation
        activeId={activeId}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={handleNavigate}
        navItems={navItems}
        signature={signature}
        language={language}
        profileLinks={aboutLinks}
        labels={labels}
      />
      <LandingFrame
        rail={
          <Rail
            expanded={railExpanded}
            onToggle={toggleRail}
            labels={railLabels}
            head={<BrandMark mark={signature.mark} href="#home" onClick={() => handleNavigate("home")} />}
            foot={
              <div className="flex flex-col gap-8 rail-collapsed:items-center">
                <ProfileLinks label={text.elsewhere} links={aboutLinks} direction="column" />
                <div className="flex flex-wrap items-center gap-4 rail-collapsed:flex-col">
                  {language ? <LanguageSwitch {...language} /> : null}
                  <ThemeToggle theme={theme} onToggleTheme={toggleTheme} labels={themeLabels} />
                </div>
              </div>
            }
          >
            <NavList
              label={text.sections}
              items={navItems
                .filter((item) => item.id !== "home")
                .map((item) => ({ label: item.label, href: `#${item.id}`, current: activeId === item.id, onClick: () => handleNavigate(item.id) }))}
            />
          </Rail>
        }
      >
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Colophon aboutLinks={aboutLinks} footerColophon={footerColophon} linksLabel={text.elsewhere} city={text.city} />
      </LandingFrame>
    </Layout>
  );
}
