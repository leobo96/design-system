import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Wiki layout shell: abstract document shell that delegates <html><head><body>
// to Layout from the design system. The site supplies site-specific head
// (theme-color, theme boot script, SHIM) and body chrome (SkipLink, Header,
// Palette) plus the footer. Children render inside <main>.
//
// Every wiki-specific dependency is injected via props, so this file imports
// nothing from outside the design system.
import { useEffect, useRef } from "react";
import { Layout } from "../Layout/Layout.js";
import { SkipLink } from "../SkipLink/SkipLink.js";
import { Header, navLinks, useWikiControls } from "./Header.js";
import { WikiChromeContext } from "./chrome.js";
import { LandingFrame } from "../LandingFrame/LandingFrame.js";
import { Rail } from "../Rail/Rail.js";
import { NavList } from "../../components/NavList/NavList.js";
import { resolveGroups } from "../DocsPageLayout/docsSidebar.js";
import { PaletteContainer } from "./PaletteContainer.js";
import { Footer } from "./Footer.js";
// Old public wiki URLs are hash-based (/en/#/skills/leo-....md): the
// fragment never reaches a server, so no host can redirect them. This shim
// is injected by the caller as the `shim` prop.
// Resolves the saved choice (light | dark) into data-theme before
// first paint. Injected by the caller as the `themeScript` prop.
export function WikiLayout({ pathname, basePath, isLang, t, Ast, searchEntries, shim, themeScript, navItems, siteName, openEvent, resultIcon, frame, sourceUrl, headExtra, bodyScripts, sidebar, children, }) {
    const seg = pathname.replace(basePath(), '').split('/').filter(Boolean);
    const lang = isLang(seg[0] || '') ? seg[0] : 'en';
    const s = t(lang);
    // Focus moves to the title after a navigation only: on first load the skip
    // link and the header stay first in the tab order.
    const shown = useRef(pathname);
    useEffect(() => {
        if (shown.current === pathname)
            return;
        shown.current = pathname;
        document.getElementById('page-title')?.focus({ preventScroll: false });
    }, [pathname]);
    const chrome = { lang, seg, basePath, t, Ast, siteName, openEvent };
    const { brand, controls } = useWikiControls(chrome);
    // The home is a landing page (rail on the right); every other page is docs,
    // whose layout draws its own left rail from the context.
    const home = (frame ?? (seg.length <= 1 ? "landing" : "docs")) === "landing";
    const body = (_jsxs(_Fragment, { children: [_jsx("main", { id: "main", tabIndex: -1, className: "min-h-screen outline-none", children: children }), _jsx(Footer, { lang: lang, t: t, siteName: siteName, sourceUrl: sourceUrl, flush: home })] }));
    return (_jsx(Layout, { lang: lang, headExtra: _jsxs(_Fragment, { children: [_jsx("meta", { name: "color-scheme", content: "light dark" }), _jsx("script", { dangerouslySetInnerHTML: { __html: themeScript } }), _jsx("script", { dangerouslySetInnerHTML: { __html: shim } }), headExtra] }), bodyChrome: _jsxs(_Fragment, { children: [_jsx(SkipLink, { to: "page-title", children: t(lang).skipToContent }), _jsx(Header, { ...chrome, navItems: navItems, menuGroups: sidebar ? resolveGroups(t, lang, basePath, sidebar.groups) : undefined, sourceUrl: sourceUrl }), _jsx(PaletteContainer, { lang: lang, basePath: basePath, t: t, searchEntries: searchEntries, resultIcon: resultIcon, openEvent: openEvent })] }), bodyScripts: bodyScripts, children: _jsx(WikiChromeContext.Provider, { value: { brand, controls }, children: home ? (_jsx(LandingFrame, { rail: _jsx(Rail, { head: _jsxs("div", { className: "flex flex-col gap-12", children: [brand, _jsx("div", { className: "flex items-center gap-4", children: controls })] }), children: _jsx(NavList, { label: s.primaryNav ?? "Primary", items: navLinks({ ...chrome, navItems }) }) }), children: body })) : (body) }) }));
}
//# sourceMappingURL=WikiLayout.js.map