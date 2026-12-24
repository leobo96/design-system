// Site header: one sticky bar with the in-page sections and the theme toggle,
// on every width. All data is injected via props.
import { ThemeToggle } from "../../components/ThemeToggle/ThemeToggle";
import type { SiteHeaderProps } from "./types";

export type { SiteHeaderProps };

const BAR_LINK =
  "inline-flex min-h-44 min-w-44 shrink-0 items-center justify-center px-4 no-underline max-phone:px-0";
const CURRENT =
  "text-text-primary child-span:underline child-span:decoration-accent-primary child-span:decoration-2 child-span:underline-offset-4";
const REST = "text-text-secondary hover:text-accent-text-small";

export function Navigation({
  activeId,
  theme,
  onToggleTheme,
  onNavigate,
  navItems,
  signature,
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-0 border-b border-solid border-border-subtle bg-surface-page print:hidden!">
      <div className="mx-auto flex min-h-56 w-full max-w-page flex-wrap items-center gap-x-24 gap-y-0 px-48 py-4 max-phone:gap-x-8 max-phone:px-20">
        <a
          className="inline-flex min-h-44 min-w-44 items-center font-serif text-jobTitle font-semibold text-text-primary no-underline"
          href="#home"
          onClick={() => onNavigate("home")}
        >
          {signature.mark}
        </a>
        <nav className="flex flex-wrap gap-x-16 font-mono text-small max-phone:order-last max-phone:w-full max-phone:justify-between max-phone:gap-x-0" aria-label="Sections">
          {navItems
            .filter((item) => item.id !== "home")
            .map((item) => (
              <a
                key={item.id}
                className={`${BAR_LINK} ${activeId === item.id ? CURRENT : REST}`}
                href={`#${item.id}`}
                aria-current={activeId === item.id ? "true" : undefined}
                onClick={() => onNavigate(item.id)}
              >
                <span>{item.label}</span>
              </a>
            ))}
        </nav>
        <div className="ml-auto">
          <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} placement="bar" />
        </div>
      </div>
    </header>
  );
}
