// Wiki layout shell: abstract document shell that delegates <html><head><body>
// to Layout from the design system. The site supplies site-specific head
// (theme-color, theme boot script, SHIM) and body chrome (SkipLink, Header,
// Palette) plus the footer. Children render inside <main>.
//
// Every wiki-specific dependency is injected via props, so this file imports
// nothing from outside the design system.
import { useEffect, useRef, type ReactNode } from "react";
import { Layout } from "../Layout/Layout";
import { SkipLink } from "../SkipLink/SkipLink";
import { Header, navLinks, useWikiControls, type NavEntry } from "./Header";
import { WikiChromeContext } from "./chrome";
import { LandingFrame } from "../LandingFrame/LandingFrame";
import { Rail } from "../Rail/Rail";
import { NavList } from "../../components/NavList/NavList";
import { resolveGroups, type NavGroup } from "../DocsPageLayout/docsSidebar";
import { PaletteContainer, type PaletteContainerProps } from "./PaletteContainer";
import { Footer } from "./Footer";

export type Lang = 'en' | 'it';

export type WikiLayoutProps = {
  /** Current pathname, injected by the host router so SSR/prerender never reads window. */
  pathname: string;
  basePath: () => string;
  isLang: (v: string) => v is Lang;
  t: (lang: Lang) => Record<string, string>;
  Ast: () => ReactNode;
  searchEntries: (entries: any[], query: string, limit?: number) => any[];
  shim: string;
  themeScript: string;
  navItems: NavEntry[];
  siteName: string;
  openEvent: string;
  /** A picture for a search result. */
  resultIcon?: PaletteContainerProps["resultIcon"];
  /** `landing` (rail on the right) or `docs`. Default: the home is landing. Pass `landing` on a not-found page, which draws no docs rail. */
  frame?: "landing" | "docs";
  sourceUrl: string;
  /** Extra elements rendered inside <head>, after the theme metas (e.g. router HeadContent). */
  headExtra?: ReactNode;
  /** Elements rendered inside <body> after children (e.g. router Scripts). */
  bodyScripts?: ReactNode;
  /** The same groups `DocsPageLayout` gets: the phone menu lists every one. */
  sidebar?: { groups: NavGroup[] };
  /** Child routes rendered inside <main>. */
  children: ReactNode;
};

// Old public wiki URLs are hash-based (/en/#/skills/leo-....md): the
// fragment never reaches a server, so no host can redirect them. This shim
// is injected by the caller as the `shim` prop.
// Resolves the saved choice (light | dark) into data-theme before
// first paint. Injected by the caller as the `themeScript` prop.
export function WikiLayout({
  pathname,
  basePath,
  isLang,
  t,
  Ast,
  searchEntries,
  shim,
  themeScript,
  navItems,
  siteName,
  openEvent,
  resultIcon,
  frame,
  sourceUrl,
  headExtra,
  bodyScripts,
  sidebar,
  children,
}: WikiLayoutProps) {
  const seg = pathname.replace(basePath(), '').split('/').filter(Boolean)
  const lang: Lang = isLang(seg[0] || '') ? (seg[0] as Lang) : 'en'
  const s = t(lang)
  // Focus moves to the title after a navigation only: on first load the skip
  // link and the header stay first in the tab order.
  const shown = useRef(pathname)
  useEffect(() => {
    if (shown.current === pathname) return
    shown.current = pathname
    document.getElementById('page-title')?.focus({ preventScroll: false })
  }, [pathname])
  const chrome = { lang, seg, basePath, t, Ast, siteName, openEvent }
  const { brand, controls } = useWikiControls(chrome)
  // The home is a landing page (rail on the right); every other page is docs,
  // whose layout draws its own left rail from the context.
  const home = (frame ?? (seg.length <= 1 ? "landing" : "docs")) === "landing"
  const body = (
    <>
      <main id="main" tabIndex={-1} className="min-h-screen outline-none">
        {children}
      </main>
      <Footer lang={lang} t={t} siteName={siteName} sourceUrl={sourceUrl} flush={home} />
    </>
  )
  return (
    <Layout
      lang={lang}
      headExtra={
        <>
          <meta name="color-scheme" content="light dark" />
          <script dangerouslySetInnerHTML={{ __html: themeScript }} />
          <script dangerouslySetInnerHTML={{ __html: shim }} />
          {headExtra}
        </>
      }
      bodyChrome={
        <>
          <SkipLink
            to="page-title"
          >
            {t(lang).skipToContent}
          </SkipLink>
          <Header
            {...chrome}
            navItems={navItems}
            menuGroups={sidebar ? resolveGroups(t, lang, basePath, sidebar.groups) : undefined}
            sourceUrl={sourceUrl}
          />
          <PaletteContainer
            lang={lang}
            basePath={basePath}
            t={t}
            searchEntries={searchEntries}
            resultIcon={resultIcon}
            openEvent={openEvent}
          />
        </>
      }
      bodyScripts={bodyScripts}
    >
      <WikiChromeContext.Provider value={{ brand, controls }}>
        {home ? (
          <LandingFrame
            rail={
              <Rail
                head={
                  <div className="flex flex-col gap-12">
                    {brand}
                    <div className="flex items-center gap-4">{controls}</div>
                  </div>
                }
              >
                <NavList label={s.primaryNav ?? "Primary"} items={navLinks({ ...chrome, navItems })} />
              </Rail>
            }
          >
            {body}
          </LandingFrame>
        ) : (
          body
        )}
      </WikiChromeContext.Provider>
    </Layout>
  );
}
