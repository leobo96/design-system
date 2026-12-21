import type { Theme } from "./types";
export type SiteHeaderProps = {
    activeId: string;
    theme: Theme;
    railExpanded: boolean;
    onToggleTheme: () => void;
    onToggleRail: () => void;
    onNavigate: (id: string) => void;
    topbar: boolean;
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
};
export declare function Navigation({ activeId, theme, railExpanded, onToggleTheme, onToggleRail, onNavigate, topbar, navItems, aboutLinks, signature, }: SiteHeaderProps): import("react").JSX.Element;
//# sourceMappingURL=Navigation.d.ts.map