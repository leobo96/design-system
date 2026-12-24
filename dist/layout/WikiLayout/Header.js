import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Event name used by Header to open the Palette and by Palette to listen for it.
export const OPEN_EVENT = 'wiki:open-palette';
import { ThemeToggle } from '@leobo96/design-system/src/components/ThemeToggle';
import { useTheme } from './useTheme.js';
import { useEffect } from 'react';
import { Typography } from '../../components/Typography/Typography.js';
/** Nav link: no underline at rest, a 2px rule under the current section. */
const navLink = (on) => `flex min-h-44 min-w-44 items-center justify-center px-8 max-phone:px-0 ${on ? 'underline decoration-2 decoration-text-primary underline-offset-8' : 'no-underline'}`;
// One row only: it has room for one or two short nav items on a phone.
// Abstract header. All wiki-specific data (nav items, site name, translations,
// base path, Ast logo) is injected via props so this file imports nothing from
// outside the design system.
export function Header({ lang, seg, basePath, t, Ast, navItems, siteName, }) {
    const s = t(lang);
    const section = seg[1] || '';
    const otherLang = lang === 'en' ? 'it' : 'en';
    const rest = seg.slice(1).join('/');
    const otherHref = `${basePath()}/${otherLang}/${rest}${rest ? '/' : ''}`;
    const current = ([key, , sections]) => (sections ?? [key]).includes(section);
    const { theme, toggleTheme } = useTheme();
    // The browser chrome follows the chosen theme, not the operating system.
    useEffect(() => {
        document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', theme === 'dark' ? '#2D292E' : '#EDE6DA'));
    }, [theme]);
    return (_jsx(_Fragment, { children: _jsx("header", { className: "h-header sticky top-0 z-40 flex items-center gap-24 max-phone:gap-4 tiny:gap-4 border-b border-border-subtle bg-surface-page", children: _jsxs("div", { className: "mx-auto flex w-full max-w-page items-center gap-24 max-phone:gap-4 tiny:gap-4 tablet:gap-8 px-32 max-phone:px-16 tiny:px-8", children: [_jsx("a", { href: `${basePath()}/${lang}`, "aria-label": `${siteName} — wiki home`, className: "flex min-h-44 shrink-0 items-center whitespace-nowrap no-underline", children: _jsxs(Typography, { preset: "jobTitle", weight: "semibold", fontVariant: "serif", as: "span", children: [siteName, _jsx(Ast, {})] }) }), _jsx("nav", { "aria-label": s.primaryNav, className: "flex items-center gap-4", children: navItems.map((entry) => (_jsx("a", { href: `${basePath()}/${lang}/${entry[0]}/`, "aria-current": current(entry) ? 'page' : undefined, className: navLink(current(entry)), children: _jsx(Typography, { preset: "regular", fontVariant: "mono", as: "span", children: s[entry[1]] }) }, entry[0]))) }), _jsxs("div", { className: "ml-auto flex items-center gap-12 max-phone:gap-4", children: [_jsx("button", { type: "button", onClick: () => document.dispatchEvent(new Event(OPEN_EVENT)), className: "flex min-h-44 items-center gap-8 rounded-8 border border-border-subtle bg-transparent px-12 tiny:px-4", children: _jsxs(Typography, { preset: "small", fontVariant: "mono", as: "span", children: [_jsxs("span", { children: [s.searchButton, " "] }), _jsx("span", { className: "max-phone:hidden", children: _jsx(Typography, { preset: "small", fontVariant: "mono", tone: "secondary", as: "kbd", children: s.searchHint }) })] }) }), _jsx(ThemeToggle, { theme: theme, onToggleTheme: toggleTheme, placement: "bar", compactOnPhone: true, labels: { light: s.themeLight ?? 'Light', dark: s.themeDark ?? 'Dark', toggle: s.darkMode ?? 'Dark mode' } }), _jsx("a", { href: otherHref, hrefLang: otherLang, lang: otherLang, "aria-label": `${s.languageLabel}: ${otherLang.toUpperCase()}`, className: "flex min-h-44 min-w-44 items-center justify-center px-8", children: _jsx(Typography, { preset: "small", fontVariant: "mono", as: "span", children: otherLang.toUpperCase() }) })] })] }) }) }));
}
//# sourceMappingURL=Header.js.map