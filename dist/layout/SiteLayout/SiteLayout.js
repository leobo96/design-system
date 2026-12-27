import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Layout } from "../Layout/Layout.js";
import { Navigation } from "./Navigation.js";
import { Colophon } from "./Colophon.js";
import { SITE_LABELS } from "./types.js";
import { LandingFrame } from "../LandingFrame/LandingFrame.js";
import { Rail } from "../Rail/Rail.js";
import { useRail } from "../Rail/useRail.js";
import { BrandMark } from "../../components/BrandMark/BrandMark.js";
import { LanguageSwitch } from "../../components/LanguageSwitch/LanguageSwitch.js";
import { NavList } from "../../components/NavList/NavList.js";
import { ProfileLinks } from "../../components/ProfileLinks/ProfileLinks.js";
import { ThemeToggle } from "../../components/ThemeToggle/ThemeToggle.js";
/**
 * Site layout shell. Renders the document skeleton via design-system Layout
 * and injects site-specific <head> (color-scheme, theme-color, boot script)
 * and body scripts, then the header, <main>, the footer and the rail.
 */
export function SiteLayout({ children, headExtra, bodyScripts, themeScript, navItems, aboutLinks, signature, footerColophon, theme, toggleTheme, activeId, handleNavigate, lang = "en", language, labels, railLabels, }) {
    const text = { ...SITE_LABELS, ...labels };
    const { railExpanded, toggleRail } = useRail();
    const themeLabels = { light: text.light, dark: text.dark, toggle: text.darkMode };
    return (_jsxs(Layout, { lang: lang, headExtra: _jsxs(_Fragment, { children: [_jsx("meta", { name: "color-scheme", content: "light" }), _jsx("meta", { name: "theme-color", content: "#EDE6DA" }), themeScript ? (_jsx("script", { dangerouslySetInnerHTML: { __html: themeScript } })) : null, headExtra] }), bodyScripts: bodyScripts, children: [_jsx("a", { className: "sr-only print:hidden! focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:flex focus:min-h-44 focus:items-center focus:bg-surface-page focus:px-8 focus:font-mono focus:text-small active:bg-surface-card", href: "#main", children: text.skip }), _jsx(Navigation, { activeId: activeId, theme: theme, onToggleTheme: toggleTheme, onNavigate: handleNavigate, navItems: navItems, signature: signature, language: language, profileLinks: aboutLinks, labels: labels }), _jsxs(LandingFrame, { rail: _jsx(Rail, { expanded: railExpanded, onToggle: toggleRail, labels: railLabels, head: _jsx(BrandMark, { mark: signature.mark, href: "#home", onClick: () => handleNavigate("home") }), foot: _jsxs("div", { className: "flex flex-col gap-8 rail-collapsed:items-center", children: [_jsx(ProfileLinks, { label: text.elsewhere, links: aboutLinks, direction: "column" }), _jsxs("div", { className: "flex flex-wrap items-center gap-4 rail-collapsed:flex-col", children: [language ? _jsx(LanguageSwitch, { ...language }) : null, _jsx(ThemeToggle, { theme: theme, onToggleTheme: toggleTheme, labels: themeLabels })] })] }), children: _jsx(NavList, { label: text.sections, items: navItems
                            .filter((item) => item.id !== "home")
                            .map((item) => ({ label: item.label, href: `#${item.id}`, current: activeId === item.id, onClick: () => handleNavigate(item.id) })) }) }), children: [_jsx("main", { id: "main", tabIndex: -1, children: children }), _jsx(Colophon, { aboutLinks: aboutLinks, footerColophon: footerColophon, linksLabel: text.elsewhere, city: text.city })] })] }));
}
//# sourceMappingURL=SiteLayout.js.map