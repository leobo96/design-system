import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Wiki layout shell: abstract document shell that delegates <html><head><body>
// to Layout from the design system. The site supplies site-specific head
// (theme-color, theme boot script, SHIM) and body chrome (SkipLink, Header,
// Palette) plus the footer. Children render inside <main>.
//
// Every wiki-specific dependency is injected via props, so this file imports
// nothing from outside the design system.
import { useEffect } from "react";
import { Layout } from "../Layout/Layout.js";
import { SkipLink } from "../SkipLink/SkipLink.js";
import { Header } from "./Header.js";
import { PaletteContainer } from "./PaletteContainer.js";
import { Footer } from "./Footer.js";
// Old public wiki URLs are hash-based (/en/#/skills/leo-....md): the
// fragment never reaches a server, so no host can redirect them. This shim
// is injected by the caller as the `shim` prop.
// Resolves the saved choice (light | dark | auto) into data-theme before
// first paint. Injected by the caller as the `themeScript` prop.
export function WikiLayout({ pathname, basePath, isLang, t, Ast, searchEntries, shim, themeScript, navItems, siteName, openEvent, suggestions, sourceUrl, headExtra, bodyScripts, children, }) {
    const seg = pathname.replace(basePath(), '').split('/').filter(Boolean);
    const lang = isLang(seg[0] || '') ? seg[0] : 'en';
    const s = t(lang);
    useEffect(() => {
        document.getElementById('page-title')?.focus({ preventScroll: false });
    }, []);
    return (_jsxs(Layout, { lang: lang, headExtra: _jsxs(_Fragment, { children: [_jsx("meta", { name: "theme-color", media: "(prefers-color-scheme: light)", content: "#EDE6DA" }), _jsx("meta", { name: "theme-color", media: "(prefers-color-scheme: dark)", content: "#2D292E" }), _jsx("meta", { name: "color-scheme", content: "light dark" }), _jsx("script", { dangerouslySetInnerHTML: { __html: themeScript } }), _jsx("script", { dangerouslySetInnerHTML: { __html: shim } }), headExtra] }), bodyChrome: _jsxs(_Fragment, { children: [_jsx(SkipLink, { to: "page-title", children: t(lang).skipToContent }), _jsx(Header, { lang: lang, seg: seg, basePath: basePath, t: t, Ast: Ast, navItems: navItems, siteName: siteName }), _jsx(PaletteContainer, { lang: lang, basePath: basePath, t: t, searchEntries: searchEntries, suggestions: suggestions, openEvent: openEvent })] }), bodyScripts: bodyScripts, children: [_jsx("main", { id: "main", tabIndex: -1, className: "min-h-screen outline-none", children: children }), _jsx(Footer, { lang: lang, t: t, Ast: Ast, siteName: siteName, sourceUrl: sourceUrl })] }));
}
//# sourceMappingURL=WikiLayout.js.map