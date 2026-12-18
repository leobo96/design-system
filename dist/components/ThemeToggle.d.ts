export type Theme = "light" | "dark";
export type ThemeToggleProps = {
    theme: Theme;
    onToggleTheme: () => void;
    placement?: "rail" | "bar";
};
export declare function ThemeToggle({ theme, onToggleTheme, placement, }: ThemeToggleProps): import("react").JSX.Element;
//# sourceMappingURL=ThemeToggle.d.ts.map