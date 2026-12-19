// Wiki layout shell: abstract document shell that delegates <html><head><body>
// to Layout from the design system. The site supplies site-specific head
// (theme-color, theme boot script, SHIM) and body chrome (SkipLink, Header,
// Palette) plus the footer. Children render inside <main>.
//
// Every wiki-specific dependency is injected via props, so this file imports
// nothing from outside the design system.
import { useEffect, type ReactNode } from "react";
import { Layout } from "../Layout/Layout";
import { SkipLink } from "../SkipLink/SkipLink";
import { Header } from "./Header";
import { PaletteContainer } from "./PaletteContainer";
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
  navItems: Array<[string, string]>;
  siteName: string;
  openEvent: string;
  suggestions: string[];
  sourceUrl: string;
  /** Extra elements rendered inside <head>, after the theme metas (e.g. router HeadContent). */
  headExtra?: ReactNode;
  /** Elements rendered inside <body> after children (e.g. router Scripts). */
  bodyScripts?: ReactNode;
  /** Child routes rendered inside <main>. */
  children: ReactNode;
};

// Old public wiki URLs are hash-based (/en/#/skills/leo-....md): the
// fragment never reaches a server, so no host can redirect them. This shim
// is injected by the caller as the `shim` prop.
// Resolves the saved choice (light | dark | auto) into data-theme before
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
  suggestions,
  sourceUrl,
  headExtra,
  bodyScripts,
  children,
}: WikiLayoutProps) {
  const seg = pathname.replace(basePath(), '').split('/').filter(Boolean)
  const lang: Lang = isLang(seg[0] || '') ? (seg[0] as Lang) : 'en'
  const s = t(lang)
  useEffect(() => {
    document.getElementById('page-title')?.focus({ preventScroll: false })
  }, [])
  return (
    <Layout
      lang={lang}
      headExtra={
        <>
          <meta
            name="theme-color"
            media="(prefers-color-scheme: light)"
            content="#EDE6DA"
          />
          <meta
            name="theme-color"
            media="(prefers-color-scheme: dark)"
            content="#2D292E"
          />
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
            lang={lang}
            seg={seg}
            basePath={basePath}
            t={t}
            Ast={Ast}
            navItems={navItems}
            siteName={siteName}
          />
          <PaletteContainer
            lang={lang}
            basePath={basePath}
            t={t}
            searchEntries={searchEntries}
            suggestions={suggestions}
            openEvent={openEvent}
          />
        </>
      }
      bodyScripts={bodyScripts}
    >
      <main id="main" tabIndex={-1} className="min-h-screen outline-none">
        {children}
      </main>
      <Footer lang={lang} t={t} Ast={Ast} siteName={siteName} sourceUrl={sourceUrl} />
    </Layout>
  );
}
