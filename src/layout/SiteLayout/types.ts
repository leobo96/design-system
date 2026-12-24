// Types shared by site layout components.
// Layout components never import from site modules: every piece of
// site-specific data (nav items, signature, theme, scroll state) is
// injected through props, following the design-system's abstract
// component convention.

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
  navItems: readonly { id: string; label: string }[];
  signature: { mark: string };
};
