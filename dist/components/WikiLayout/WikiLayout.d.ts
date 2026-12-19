import { type ReactNode } from "react";
export type Lang = 'en' | 'it';
export type WikiLayoutProps = {
    basePath: () => string;
    isLang: (v: string) => v is Lang;
    t: (lang: Lang) => Record<string, string>;
    Ast: () => ReactNode;
    searchEntries: (entries: any[], query: string, limit?: number) => any[];
    shim: string;
    themeScript: string;
    navItems: Array<[string, string]>;
    siteName: string;
    openEvent: string;
    suggestions: string[];
    sourceUrl: string;
    /** Child routes rendered inside <main>. */
    children: ReactNode;
};
export declare function WikiLayout({ basePath, isLang, t, Ast, searchEntries, shim, themeScript, navItems, siteName, openEvent, suggestions, sourceUrl, children, }: WikiLayoutProps): import("react").JSX.Element;
//# sourceMappingURL=WikiLayout.d.ts.map