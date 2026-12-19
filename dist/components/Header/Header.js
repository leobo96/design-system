import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Event name used by Header to open the Palette and by Palette to listen for it.
export const OPEN_EVENT = 'wiki:open-palette';
import { Link } from '@tanstack/react-router';
import { ThemeToggle } from '@leobo96/design-system/src/components/ThemeToggle';
import { useTheme } from '../../lib/useTheme';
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
    return (_jsxs(_Fragment, { children: [_jsxs("header", { className: "h-header sticky top-0 z-40 flex items-center gap-24 border-b border-border-subtle bg-surface-page px-16", children: [_jsxs(Link, { to: "/$lang", params: { lang }, "aria-label": `${siteName} — wiki home`, className: "font-serif text-24 font-semibold tracking-neg-5 text-text-primary no-underline", children: [siteName, _jsx(Ast, {})] }), _jsx("nav", { "aria-label": s.primaryNav, className: "hidden items-center gap-4 font-mono text-14 phone:flex", children: navItems.map(([key, labelKey]) => (_jsx(Link, { to: `/$lang/${key}`, params: { lang }, "aria-current": current(key) ? 'page' : undefined, className: `flex min-h-44 items-center px-8 no-underline ${current(key) ? 'text-text-primary underline decoration-2 underline-offset-4' : 'text-text-secondary'}`, children: s[labelKey] }, key))) }), _jsxs("div", { className: "ml-auto flex items-center gap-12", children: [_jsxs("button", { type: "button", onClick: () => document.dispatchEvent(new Event(OPEN_EVENT)), className: "flex min-h-44 items-center gap-8 rounded-2 border border-border-subtle px-12 font-mono text-13 text-text-secondary", children: [_jsx("span", { children: s.searchButton }), _jsx("kbd", { className: "font-mono text-13", children: s.searchHint })] }), _jsx("span", { className: "hidden phone:inline", children: _jsx(ThemeToggle, { theme: theme, onToggleTheme: toggleTheme, placement: "bar" }) }), _jsx("a", { href: otherHref, hrefLang: otherLang, lang: otherLang, "aria-label": `${s.languageLabel}: ${otherLang.toUpperCase()}`, className: "flex min-h-44 items-center px-8 font-mono text-13 text-text-secondary", children: otherLang.toUpperCase() })] })] }), _jsxs("div", { className: "flex items-center gap-8 overflow-x-auto border-b border-border-subtle bg-surface-page px-16 font-mono text-14 phone:hidden", children: [_jsx("nav", { "aria-label": s.primaryNav, className: "flex items-center gap-4", children: navItems.map(([key, labelKey]) => (_jsx(Link, { to: `/$lang/${key}`, params: { lang }, "aria-current": current(key) ? 'page' : undefined, className: `flex min-h-44 items-center px-8 no-underline ${current(key) ? 'text-text-primary underline decoration-2 underline-offset-4' : 'text-text-secondary'}`, children: s[labelKey] }, key))) }), _jsx(ThemeToggle, { theme: theme, onToggleTheme: toggleTheme, placement: "bar" })] })] }));
}
//# sourceMappingURL=Header.js.map