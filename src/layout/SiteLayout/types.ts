// Types shared by site layout components.
// Layout components never import from site modules: every piece of
// site-specific data (nav items, signature, theme, scroll state) is
// injected through props, following the design-system's abstract
// component convention.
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

export const SITE_LABELS: SiteLabels = {
  skip: "Skip to main content",
  sections: "Sections",
  elsewhere: "Elsewhere",
  menu: "Menu",
  closeMenu: "Close menu",
  themeRow: "Theme",
  languageRow: "Language",
  light: "Light",
  dark: "Dark",
  darkMode: "Dark mode",
  city: "Milan",
};

export type SiteHeaderProps = {
  activeId: string;
  theme: Theme;
  onToggleTheme: () => void;
  onNavigate: (id: string) => void;
  navItems: readonly { id: string; label: string }[];
  signature: { mark: string };
  language?: LanguageSwitchProps;
  profileLinks?: readonly ProfileLink[];
  labels?: Partial<SiteLabels>;
};
