import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Layout } from "../Layout/Layout.js";
import { Navigation } from "./Navigation.js";
import { Colophon } from "./Colophon.js";
/**
 * Site layout shell. Renders the document skeleton via design-system Layout
 * and injects site-specific <head> (color-scheme, theme-color, boot script)
 * and body scripts, then the header bar, <main> and the footer.
 */
export function SiteLayout({ children, headExtra, bodyScripts, themeScript, navItems, aboutLinks, signature, footerColophon, theme, toggleTheme, activeId, handleNavigate, }) {
    return (_jsxs(Layout, { lang: "en", headExtra: _jsxs(_Fragment, { children: [_jsx("meta", { name: "color-scheme", content: "light" }), _jsx("meta", { name: "theme-color", content: "#EDE6DA" }), themeScript ? (_jsx("script", { dangerouslySetInnerHTML: { __html: themeScript } })) : null, headExtra] }), bodyScripts: bodyScripts, children: [_jsx("a", { className: "sr-only print:hidden! focus:not-sr-only focus:mx-auto focus:block focus:min-h-44 focus:px-8 focus:py-12 focus:font-mono focus:text-small", href: "#main", children: "Skip to main content" }), _jsx(Navigation, { activeId: activeId, theme: theme, onToggleTheme: toggleTheme, onNavigate: handleNavigate, navItems: navItems, signature: signature }), _jsx("main", { id: "main", tabIndex: -1, children: children }), _jsx(Colophon, { aboutLinks: aboutLinks, footerColophon: footerColophon })] }));
}
//# sourceMappingURL=SiteLayout.js.map