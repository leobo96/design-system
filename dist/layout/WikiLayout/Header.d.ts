export declare const OPEN_EVENT = "wiki:open-palette";
import { type ReactNode } from 'react';
import { type LanguageSwitchProps } from '../../components/LanguageSwitch/LanguageSwitch';
import { type ThemeToggleProps } from '../../components/ThemeToggle/ThemeToggle';
import { type MenuGroup } from '../PhoneHeader/PhoneHeader';
export type Lang = 'en' | 'it';
/** Target, i18n key, and the first path segments that mark it current. */
export type NavEntry = [string, string, string[]?];
export type HeaderProps = {
    lang: Lang;
    seg: string[];
    basePath: () => string;
    t: (lang: Lang) => Record<string, string>;
    Ast: () => ReactNode;
    navItems: NavEntry[];
    siteName: string;
    /** Every group and link of the docs, for the menu. Default: `navItems`. */
    menuGroups?: MenuGroup[];
    sourceUrl?: string;
    openEvent?: string;
};
/** The rail items for `navItems`, with the current one marked. */
export declare function navLinks({ lang, seg, basePath, t, navItems }: Pick<HeaderProps, 'lang' | 'seg' | 'basePath' | 't' | 'navItems'>): {
    label: string;
    href: string;
    current: boolean;
}[];
/** Brand, theme, search and language, wired to the wiki's state. */
export declare function useWikiControls({ lang, seg, basePath, t, Ast, siteName, openEvent }: Omit<HeaderProps, 'navItems' | 'menuGroups' | 'sourceUrl'>): {
    brand: import("react").JSX.Element;
    controls: import("react").JSX.Element;
    theme: ThemeToggleProps;
    language: LanguageSwitchProps;
    search: {
        label: string;
        onClick: () => boolean;
    };
};
/** The header up to 1023px. */
export declare function Header({ navItems, menuGroups, sourceUrl, ...props }: HeaderProps): import("react").JSX.Element;
//# sourceMappingURL=Header.d.ts.map