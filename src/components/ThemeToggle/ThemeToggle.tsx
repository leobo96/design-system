// Theme switch: a square knob in a track, inside a bordered button. The same in
// every header and rail; a menu row, which has its own label, shows the state
// word instead of the border. Nothing site-specific.
import { CONTROL_BOX } from "../IconButton/IconButton";

export type Theme = "light" | "dark";

// The look follows `data-theme` on the page, not React state, so a stored dark
// theme shows right on the first paint, before hydration.
const TRACK = "relative block h-18 w-36 flex-none rounded-8 border border-text-secondary dark:border-accent-primary";
const KNOB = "absolute top-2 left-2 h-12 w-14 rounded-4 bg-surface-page shadow-knob-edge transition-transform duration-hover ease-out dark:translate-x-16 dark:bg-accent-primary dark:shadow-none";

export type ThemeToggleProps = {
  theme: Theme;
  onToggleTheme: () => void;
  /** Translated words. */
  labels?: { light: string; dark: string; toggle: string };
  /** For a row that already names the setting: the state word, no border. */
  showWord?: boolean;
};

export function ThemeToggle({
  theme,
  onToggleTheme,
  labels = { light: "Light", dark: "Dark", toggle: "Dark mode" },
  showWord = false,
}: ThemeToggleProps) {
  const dark = theme === "dark";

  return (
    <button
      type="button"
      className={showWord ? "inline-flex min-h-44 cursor-pointer items-center gap-8 border-0 bg-transparent px-4 font-mono text-small text-text-primary" : `${CONTROL_BOX} min-w-56`}
      role="switch"
      aria-checked={dark}
      aria-label={labels.toggle}
      title={labels.toggle}
      onClick={onToggleTheme}
    >
      {showWord ? (
        <span aria-hidden="true">
          <span className="dark:hidden">{labels.light}</span>
          <span className="hidden dark:inline">{labels.dark}</span>
        </span>
      ) : null}
      <span className={TRACK} aria-hidden="true">
        <span className={KNOB} />
      </span>
    </button>
  );
}
