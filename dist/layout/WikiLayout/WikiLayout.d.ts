import { type ReactNode } from "react";
import { type NavEntry } from "./Header";
import { type NavGroup } from "../DocsPageLayout/docsSidebar";
import { type PaletteContainerProps } from "./PaletteContainer";
export type Lang = 'en' | 'it';
export type WikiLayoutProps = {
    /** Current pathname, injected by the host router so SSR/prerender never reads window. */
    pathname: string;
    basePath: () => string;
    isLang: (v: string) => v is Lang;
    t: (lang: Lang) => Record<string, string>;
    Ast: () => ReactNode;
    searchEntries: (entries: any[], query: string, limit?: number) => any[];
    shim: string;
    themeScript: string;
    navItems: NavEntry[];
    siteName: string;
    openEvent: string;
    /** A picture for a search result. */
    resultIcon?: PaletteContainerProps["resultIcon"];
    /** `landing` (rail on the right) or `docs`. Default: the home is landing. Pass `landing` on a not-found page, which draws no docs rail. */
    frame?: "landing" | "docs";
    sourceUrl: string;
    /** Extra elements rendered inside <head>, after the theme metas (e.g. router HeadContent). */
    headExtra?: ReactNode;
    /** Elements rendered inside <body> after children (e.g. router Scripts). */
    bodyScripts?: ReactNode;
    /** The same groups `DocsPageLayout` gets: the phone menu lists every one. */
    sidebar?: {
        groups: NavGroup[];
    };
    /** Child routes rendered inside <main>. */
    children: ReactNode;
};
export declare function WikiLayout({ pathname, basePath, isLang, t, Ast, searchEntries, shim, themeScript, navItems, siteName, openEvent, resultIcon, frame, sourceUrl, headExtra, bodyScripts, sidebar, children, }: WikiLayoutProps): import("react").JSX.Element;
//# sourceMappingURL=WikiLayout.d.ts.map