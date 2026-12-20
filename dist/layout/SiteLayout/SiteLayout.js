import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { cx } from "tailwind-variants/lite";
import { Layout } from "../Layout/Layout";
import { Navigation } from "./Navigation";
import { Colophon } from "./Colophon";
/**
 * Site layout shell. Renders the document skeleton via design-system Layout
 * and injects site-specific <head> (color-scheme, theme-color, boot script)
 * and body scripts. Navigation (header/rail), Colophon (footer), skip link
 * and the page grid live here — children render inside <main>.
 */
export function SiteLayout({ children, headExtra, bodyScripts, themeScript, navItems, aboutLinks, signature, footerColophon, theme, toggleTheme, railExpanded, toggleRail, activeId, handleNavigate, }) {
    const PAGE_GRID = "mx-auto grid max-w-size-page-max grid-cols-page justify-center gap-page-gap px-28 max-rail:block max-rail:max-w-size-page-bar-max max-phone:max-w-size-page-phone-max max-phone:px-20 rail-compact:px-24 print:block";
    const PAGE_GRID_TRANSITION = "transition-grid-columns duration-rail ease-out";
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
    return (_jsxs(Layout, { lang: "en", headExtra: _jsxs(_Fragment, { children: [_jsx("meta", { name: "color-scheme", content: "light" }), _jsx("meta", { name: "theme-color", content: "#EDE6DA" }), themeScript ? (
                // THEME_BOOT_SCRIPT is a build-time constant, never user input; it must run inline before first paint.
                // oxlint-disable-next-line react/no-danger
                _jsx("script", { dangerouslySetInnerHTML: { __html: themeScript } })) : null, headExtra] }), bodyScripts: bodyScripts, children: [_jsx("a", { className: cx("absolute h-size-1 w-size-1 overflow-hidden clip-hidden print:hidden! focus:relative focus:mt-8 focus:ml-page-margin focus:flex focus:h-auto focus:min-h-size-44 focus:w-size-content-max focus:items-center focus:overflow-visible focus:rounded-none focus:border-0 focus:border-b focus:border-dotted focus:border-border-subtle focus:bg-surface-page focus:px-8 focus:outline-offset-focus focus:clip-none focus:max-rail:mx-auto focus:max-rail:w-size-content-inset focus:max-phone:w-size-content-inset-phone"), href: "#main", children: "Skip to main content" }), _jsxs("div", { className: cx(PAGE_GRID, PAGE_GRID_TRANSITION), children: [_jsx(Navigation, { ...navigationProps }), _jsx("main", { id: "main", tabIndex: -1, className: "col-start-1 min-w-size-0 pb-16 max-rail:mx-auto max-rail:max-w-size-content-max", children: children })] }), _jsx(Colophon, { signature: signature, aboutLinks: aboutLinks, footerColophon: footerColophon })] }));
}
//# sourceMappingURL=SiteLayout.js.map