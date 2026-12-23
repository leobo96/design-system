import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "tailwind-variants/lite";
import { Layout } from "../Layout/Layout.js";
import { Navigation } from "./Navigation.js";
import { Colophon } from "./Colophon.js";
/**
 * Site layout shell. Renders the document skeleton via design-system Layout
 * and injects site-specific <head> (color-scheme, theme-color, boot script)
 * and body scripts. Navigation (header/rail), Colophon (footer), skip link
 * and the page grid live here — children render inside <main>.
 */
export function SiteLayout({ children, headExtra, bodyScripts, themeScript, navItems, aboutLinks, signature, footerColophon, theme, toggleTheme, railExpanded, toggleRail, activeId, handleNavigate, }) {
    const PAGE_GRID = "mx-auto grid max-w-(--size-page-max) grid-cols-page justify-center gap-(--spacing-page-gap) px-28 max-rail:block max-rail:max-w-(--size-page-bar-max) max-phone:max-w-(--size-page-phone-max) max-phone:px-20 rail-compact:px-24 print:block";
    const PAGE_GRID_TRANSITION = "transition-grid-columns duration-280 ease-out";
    const navigationProps = {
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
    return (_jsxs(Layout, { lang: "en", headExtra: _jsxs(_Fragment, { children: [_jsx("meta", { name: "color-scheme", content: "light" }), _jsx("meta", { name: "theme-color", content: "#EDE6DA" }), themeScript ? (_jsx("script", { dangerouslySetInnerHTML: { __html: themeScript } })) : null, headExtra] }), bodyScripts: bodyScripts, children: [_jsx("a", { className: cx("sr-only print:hidden! focus:not-sr-only focus:mx-auto focus:block focus:min-h-44 focus:px-8 focus:py-12 focus:font-mono focus:text-small"), href: "#main", children: "Skip to main content" }), _jsxs("div", { className: cx(PAGE_GRID, PAGE_GRID_TRANSITION), children: [_jsx(Navigation, { ...navigationProps }), _jsx("main", { id: "main", tabIndex: -1, className: "col-start-1 min-w-0 pb-16 max-rail:mx-auto max-rail:max-w-(--size-content-max)", children: children })] }), _jsx(Colophon, { signature: signature, aboutLinks: aboutLinks, footerColophon: footerColophon })] }));
}
//# sourceMappingURL=SiteLayout.js.map