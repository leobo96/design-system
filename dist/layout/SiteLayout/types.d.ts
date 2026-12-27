import type { LanguageSwitchProps } from "../../components/LanguageSwitch/LanguageSwitch";
import type { ProfileLink } from "../../components/ProfileLinks/ProfileLinks";
export type Theme = "light" | "dark";
export type { ThemeToggleProps } from "../../components/ThemeToggle/ThemeToggle";
/** Every word the site shell says; each has an English default. */
export type SiteLabels = {
    skip: string;
    sections: string;
    elsewhere: string;
    menu: string;
    closeMenu: string;
    themeRow: string;
    languageRow: string;
    light: string;
    dark: string;
    darkMode: string;
    /** The clock's city name. */
    city: string;
};
export declare const SITE_LABELS: SiteLabels;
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
    language?: LanguageSwitchProps;
    profileLinks?: readonly ProfileLink[];
    labels?: Partial<SiteLabels>;
};
//# sourceMappingURL=types.d.ts.map