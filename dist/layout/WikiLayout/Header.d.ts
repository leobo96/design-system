export declare const OPEN_EVENT = "wiki:open-palette";
import { type ReactNode } from 'react';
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
};
export declare function Header({ lang, seg, basePath, t, Ast, navItems, siteName, }: HeaderProps): import("react").JSX.Element;
//# sourceMappingURL=Header.d.ts.map