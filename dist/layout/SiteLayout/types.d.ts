export type Theme = "light" | "dark";
export type ThemeToggleProps = {
    theme: Theme;
    onToggleTheme: () => void;
    placement?: "rail" | "bar";
};
export type SiteHeaderProps = {
    activeId: string;
    theme: Theme;
    onToggleTheme: () => void;
    onNavigate: (id: string) => void;
    navItems: readonly {
        id: string;
        label: string;
    }[];
    signature: {
        mark: string;
    };
};
//# sourceMappingURL=types.d.ts.map