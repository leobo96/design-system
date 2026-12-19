export declare const OPEN_EVENT = "wiki:open-palette";
import { type ReactNode } from 'react';
export type Lang = 'en' | 'it';
export type HeaderProps = {
    lang: Lang;
    seg: string[];
    basePath: () => string;
    t: (lang: Lang) => Record<string, string>;
    Ast: () => ReactNode;
    navItems: Array<[string, string]>;
    siteName: string;
};
export declare function Header({ lang, seg, basePath, t, Ast, navItems, siteName, }: HeaderProps): import("react").JSX.Element;
//# sourceMappingURL=Header.d.ts.map