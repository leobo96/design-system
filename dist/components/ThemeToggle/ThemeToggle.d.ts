export type Theme = "light" | "dark";
export type ThemeToggleProps = {
    theme: Theme;
    onToggleTheme: () => void;
    /** Translated words. */
    labels?: {
        light: string;
        dark: string;
        toggle: string;
    };
    /** For a row that already names the setting: the state word, no border. */
    showWord?: boolean;
};
export declare function ThemeToggle({ theme, onToggleTheme, labels, showWord, }: ThemeToggleProps): import("react").JSX.Element;
//# sourceMappingURL=ThemeToggle.d.ts.map