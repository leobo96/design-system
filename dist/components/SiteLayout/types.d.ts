export type Theme = "light" | "dark";
export type ThemeToggleProps = {
    theme: Theme;
    onToggleTheme: () => void;
    placement?: "rail" | "bar";
};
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
//# sourceMappingURL=types.d.ts.map