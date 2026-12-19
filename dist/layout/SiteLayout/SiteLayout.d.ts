import type { ReactNode } from "react";
export type SiteLayoutProps = {
    children: ReactNode;
    /** Extra elements rendered inside <head> (e.g. router HeadContent). */
    headExtra?: ReactNode;
    /** Elements rendered inside <body> after children (e.g. router Scripts). */
    bodyScripts?: ReactNode;
    /** Inline theme boot script (runs before first paint). */
    themeScript?: string;
    navItems: readonly {
        id: string;
        label: string;
    }[];
    aboutLinks: readonly {
        label: string;
        href: string;
    }[];
    signature: {
        mark: string;
        note: string;
    };
    footerColophon: string;
    theme: "light" | "dark";
    toggleTheme: () => void;
    railExpanded: boolean;
    toggleRail: () => void;
    activeId: string;
    handleNavigate: (id: string) => void;
};
/**
 * Site layout shell. Renders the document skeleton via design-system Layout
 * and injects site-specific <head> (color-scheme, theme-color, boot script)
 * and body scripts. Navigation (header/rail), Colophon (footer), skip link
 * and the page grid live here — children render inside <main>.
 */
export declare function SiteLayout({ children, headExtra, bodyScripts, themeScript, navItems, aboutLinks, signature, footerColophon, theme, toggleTheme, railExpanded, toggleRail, activeId, handleNavigate, }: SiteLayoutProps): import("react").JSX.Element;
//# sourceMappingURL=SiteLayout.d.ts.map