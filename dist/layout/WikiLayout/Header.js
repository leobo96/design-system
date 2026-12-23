import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Event name used by Header to open the Palette and by Palette to listen for it.
export const OPEN_EVENT = 'wiki:open-palette';
import { ThemeToggle } from '@leobo96/design-system/src/components/ThemeToggle';
import { useTheme } from './useTheme.js';
import { Typography } from '../../components/Typography/Typography.js';
/** Nav link: no underline at rest, a 2px rule under the current section. */
const navLink = (on) => `flex min-h-44 items-center px-8 ${on ? 'underline decoration-2 decoration-text-primary underline-offset-8' : 'no-underline'}`;
// Abstract header. All wiki-specific data (nav items, site name, translations,
// base path, Ast logo) is injected via props so this file imports nothing from
// outside the design system.
export function Header({ lang, seg, basePath, t, Ast, navItems, siteName, }) {
    const s = t(lang);
    const section = seg[1] || '';
    const otherLang = lang === 'en' ? 'it' : 'en';
    const rest = seg.slice(1).join('/');
    const otherHref = `${basePath()}/${otherLang}/${rest}${rest ? '/' : ''}`;
    const current = (key) => section === key.split('/')[0] || (key === 'skills' && section === 'agents');
    const { theme, toggleTheme } = useTheme();
    return (_jsxs(_Fragment, { children: [_jsxs("header", { className: "h-[56px] sticky top-0 z-40 flex items-center gap-24 max-phone:gap-8 tablet:gap-8 border-b border-border-subtle bg-surface-page px-16", children: [_jsx("a", { href: `${basePath()}/${lang}`, "aria-label": `${siteName} — wiki home`, className: "shrink-0 whitespace-nowrap no-underline", children: _jsxs(Typography, { preset: "jobTitle", weight: "semibold", fontVariant: "serif", as: "span", children: [siteName, _jsx(Ast, {})] }) }), _jsx("nav", { "aria-label": s.primaryNav, className: "flex items-center gap-4 max-phone:hidden tablet:hidden", children: navItems.map(([key, labelKey]) => (_jsx("a", { href: `${basePath()}/${lang}/${key}`, "aria-current": current(key) ? 'page' : undefined, className: navLink(current(key)), children: _jsx(Typography, { preset: "regular", fontVariant: "mono", as: "span", children: s[labelKey] }) }, key))) }), _jsxs("div", { className: "ml-auto flex items-center gap-12 max-phone:gap-4", children: [_jsx("button", { type: "button", onClick: () => document.dispatchEvent(new Event(OPEN_EVENT)), className: "flex min-h-44 items-center gap-8 rounded-2 border border-border-subtle bg-transparent px-12", children: _jsxs(Typography, { preset: "small", fontVariant: "mono", as: "span", children: [_jsxs("span", { children: [s.searchButton, " "] }), _jsx("span", { className: "max-phone:hidden", children: _jsx(Typography, { preset: "small", fontVariant: "mono", tone: "secondary", as: "kbd", children: s.searchHint }) })] }) }), _jsx(ThemeToggle, { theme: theme, onToggleTheme: toggleTheme, placement: "bar" }), _jsx("a", { href: otherHref, hrefLang: otherLang, lang: otherLang, "aria-label": `${s.languageLabel}: ${otherLang.toUpperCase()}`, className: "flex min-h-44 items-center px-8", children: _jsx(Typography, { preset: "small", fontVariant: "mono", as: "span", children: otherLang.toUpperCase() }) })] })] }), _jsx("div", { className: "flex flex-wrap items-center gap-x-8 border-b border-border-subtle bg-surface-page px-8 hidden max-phone:flex tablet:flex", children: _jsx("nav", { "aria-label": s.primaryNav, className: "flex w-full min-w-0 flex-wrap items-center justify-between tablet:justify-start tablet:gap-8", children: navItems.map(([key, labelKey]) => (_jsx("a", { href: `${basePath()}/${lang}/${key}`, "aria-current": current(key) ? 'page' : undefined, className: `${navLink(current(key))} max-phone:min-w-44 max-phone:justify-center max-phone:px-0`, children: _jsx(Typography, { preset: "regular", fontVariant: "mono", as: "span", children: s[labelKey] }) }, key))) }) })] }));
}
//# sourceMappingURL=Header.js.map