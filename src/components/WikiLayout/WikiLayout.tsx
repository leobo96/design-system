// Wiki layout shell: abstract document shell that delegates <html><head><body>
// to Layout from the design system. The site supplies site-specific head
// (theme-color, theme boot script, SHIM) and body chrome (SkipLink, Header,
// Palette) plus the footer. Children render inside <main> with an Outlet.
//
// Every wiki-specific dependency is injected via props, so this file imports
// nothing from outside the design system.
import { useEffect, useRef, type ReactNode } from "react";
import { Layout } from "../Layout/Layout";
import { HeadContent, Outlet, Scripts, useRouter, useLocation } from "@tanstack/react-router";
import { SkipLink } from "../SkipLink/SkipLink";
import { Header } from "../Header/Header";
import { Palette } from "../Palette/Palette";
import { Footer } from "../Footer/Footer";

export type Lang = 'en' | 'it';

export type WikiLayoutProps = {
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
};

// Old public wiki URLs are hash-based (/en/#/skills/leo-....md): the
// fragment never reaches a server, so no host can redirect them. This shim
// is injected by the caller as the `shim` prop.
// Resolves the saved choice (light | dark | auto) into data-theme before
// first paint. Injected by the caller as the `themeScript` prop.
export function WikiLayout({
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
}: WikiLayoutProps) {
  const location = useLocation()
  const router = useRouter()
  // Internal <a href> links navigate client-side (no full reload). Modified
  // clicks, targets, downloads, other origins and non-wiki paths keep the browser default.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return
      const u = new URL(a.href)
      const base = basePath()
      if (u.origin !== window.location.origin || !u.pathname.startsWith(`${base}/`)) return
      const to = u.pathname.slice(base.length)
      if (!to.startsWith('/en/') && !to.startsWith('/it/')) return
      if (to === window.location.pathname.slice(base.length) && u.hash) return
      e.preventDefault()
      router.navigate({ to: to as any, hash: u.hash.slice(1) || undefined })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [router])
  const seg = location.pathname.replace(basePath(), '').split('/').filter(Boolean)
  const lang: Lang = isLang(seg[0] || '') ? (seg[0] as Lang) : 'en'
  const s = t(lang)
  const first = useRef(true)
  // After a client-side navigation, move focus to the page title so keyboard and
  // screen-reader users land on the new content (not on the first load).
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    document.getElementById('page-title')?.focus({ preventScroll: false })
  }, [location.pathname])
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
          <HeadContent />
          <script dangerouslySetInnerHTML={{ __html: themeScript }} />
          <script dangerouslySetInnerHTML={{ __html: shim }} />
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
          <Palette
            lang={lang}
            basePath={basePath}
            t={t}
            searchEntries={searchEntries}
            suggestions={suggestions}
            openEvent={openEvent}
          />
        </>
      }
      bodyScripts={<Scripts />}
    >
      <main id="main" tabIndex={-1} className="min-h-screen outline-none">
        <Outlet />
      </main>
      <Footer lang={lang} t={t} Ast={Ast} siteName={siteName} sourceUrl={sourceUrl} />
    </Layout>
  );
}
