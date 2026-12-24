export type Theme = "light" | "dark";
export type ThemeToggleProps = {
    theme: Theme;
    onToggleTheme: () => void;
    placement?: "rail" | "bar";
    /** Translated words; the state word can be hidden on phones to save room. */
    labels?: {
        light: string;
        dark: string;
        toggle: string;
    };
    compactOnPhone?: boolean;
};
export declare function ThemeToggle({ theme, onToggleTheme, placement, labels, compactOnPhone, }: ThemeToggleProps): import("react").JSX.Element;
//# sourceMappingURL=ThemeToggle.d.ts.map