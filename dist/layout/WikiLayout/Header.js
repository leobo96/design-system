import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// The wiki's chrome, built from shared parts: the phone header up to 1023px and
// the brand and controls a rail shows from 1024px. All wiki data is injected.
export const OPEN_EVENT = 'wiki:open-palette';
import { useEffect } from 'react';
import { BrandMark } from '../../components/BrandMark/BrandMark.js';
import { Icon } from '../../components/Icon/Icon.js';
import { IconButton } from '../../components/IconButton/IconButton.js';
import { LanguageSwitch } from '../../components/LanguageSwitch/LanguageSwitch.js';
import { ThemeToggle } from '../../components/ThemeToggle/ThemeToggle.js';
import { PhoneHeader } from '../PhoneHeader/PhoneHeader.js';
import { useTheme } from './useTheme.js';
const LANGUAGES = [
    ['en', 'English'],
    ['it', 'Italiano'],
];
/** The rail items for `navItems`, with the current one marked. */
export function navLinks({ lang, seg, basePath, t, navItems }) {
    const s = t(lang);
    return navItems.map(([key, labelKey, sections]) => ({
        label: s[labelKey] ?? labelKey,
        href: `${basePath()}/${lang}/${key}/`,
        current: (sections ?? [key]).includes(seg[1] || ''),
    }));
}
/** Brand, theme, search and language, wired to the wiki's state. */
export function useWikiControls({ lang, seg, basePath, t, Ast, siteName, openEvent = OPEN_EVENT }) {
    const s = t(lang);
    const rest = seg.slice(1).join('/');
    const { theme, toggleTheme } = useTheme();
    // The browser chrome follows the chosen theme, not the operating system.
    useEffect(() => {
        document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', theme === 'dark' ? '#2D292E' : '#EDE6DA'));
    }, [theme]);
    const themeProps = {
        theme,
        onToggleTheme: toggleTheme,
        labels: { light: s.themeLight ?? 'Light', dark: s.themeDark ?? 'Dark', toggle: s.darkMode ?? 'Dark mode' },
    };
    const language = {
        label: `${s.languageLabel}: ${LANGUAGES.find(([code]) => code === lang)[1]}`,
        current: lang,
        options: LANGUAGES.map(([code, label]) => ({ code, label, href: `${basePath()}/${code}/${rest}${rest ? '/' : ''}` })),
    };
    const search = { label: s.searchButton ?? 'Search', onClick: () => document.dispatchEvent(new Event(openEvent)) };
    const brand = (_jsx(BrandMark, { href: `${basePath()}/${lang}`, label: `${siteName} — ${s.homeLabel ?? 'wiki home'}`, underline: false, mark: _jsxs(_Fragment, { children: [siteName, _jsx(Ast, {})] }) }));
    const controls = (_jsxs(_Fragment, { children: [_jsx(ThemeToggle, { ...themeProps }), _jsx(IconButton, { label: search.label, onClick: search.onClick, children: _jsx(Icon, { id: "search" }) }), _jsx(LanguageSwitch, { ...language })] }));
    return { brand, controls, theme: themeProps, language, search };
}
/** The header up to 1023px. */
export function Header({ navItems, menuGroups, sourceUrl, ...props }) {
    const s = props.t(props.lang);
    const { brand, theme, language, search } = useWikiControls(props);
    const current = `${props.basePath()}/${props.lang}/${props.seg.slice(1).join('/')}/`;
    const mark = (groups) => groups.map((g) => ({
        ...g,
        items: g.items.map((i) => ({ ...i, current: i.current ?? i.href === current, sections: i.sections && mark(i.sections) })),
    }));
    return (_jsx(PhoneHeader, { brand: brand, theme: theme, search: search, language: language, menu: {
            label: s.menu ?? 'Menu',
            closeLabel: s.closeMenu ?? 'Close menu',
            navLabel: s.primaryNav ?? 'Primary',
            themeRowLabel: s.theme ?? 'Theme',
            languageRowLabel: s.languageLabel ?? 'Language',
            groups: menuGroups ? mark(menuGroups) : [{ id: 'primary', items: navLinks({ ...props, navItems }) }],
            footer: sourceUrl ? (_jsxs("a", { className: "inline-flex min-h-44 items-center font-mono text-small", href: sourceUrl, target: "_blank", rel: "noreferrer", children: [s.source, " \u2197"] })) : null,
        } }));
}
//# sourceMappingURL=Header.js.map