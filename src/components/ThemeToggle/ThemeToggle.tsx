// Theme toggle: hairline plate + square knob with the state word beside it.
// Needs theme.css plus rail.css (off-scale sizes); nothing site-specific. Works in both "rail" (vertical stack) and "bar" (horizontal
// row) placements.

import { tv } from "tailwind-variants/lite";

export type Theme = "light" | "dark";

const toggle = tv({
  slots: {
    wrap: "inline-flex items-center gap-8 min-h-44",
    button:
      "group cursor-pointer border-0 bg-transparent font-mono text-small tracking-40",
    inner: "flex h-full items-center gap-8 px-4 py-0",
    trackBox: "relative grid h-18 w-36 flex-none",
    track:
      "relative block h-full w-full rounded-2 border",
    trackInner: "relative block h-full w-full",
    knobBox: "absolute top-2 left-2 grid h-12 w-14",
    knob:
      "rounded-1 transition-transform duration-hover ease-out",
  },
  variants: {
    bar: {
      true: {
        wrap: "hidden tablet:flex",
      },
      false: {
        wrap: "rail-collapsed:flex-col",
        inner:
          "rail-collapsed:flex-col rail-collapsed:items-start rail-collapsed:p-0",
      },
    },
    dark: {
      true: {
        track: "border-accent-primary",
        knob: "translate-x-16 bg-accent-on-dark shadow-none",
      },
      false: {
        track: "border-text-secondary",
        knob: "bg-surface-page shadow-knob-edge",
      },
    },
  },
});

export type ThemeToggleProps = {
  theme: Theme;
  onToggleTheme: () => void;
  placement?: "rail" | "bar";
};

export function ThemeToggle({
  theme,
  onToggleTheme,
  placement = "rail",
}: ThemeToggleProps) {
  const bar = placement === "bar";
  const dark = theme === "dark";
  const t = toggle({ bar, dark });

  return (
    <span className={t.wrap()}>
      <button
        type="button"
        className={t.button()}
        role="switch"
        aria-checked={dark}
        aria-label="Dark mode"
        title={
          dark ? "Dark theme — switch to light" : "Light theme — switch to dark"
        }
        onClick={onToggleTheme}
      >
        <span className={t.inner()}>
          <span className={t.trackBox()} aria-hidden="true">
            <span className={t.track()}>
              <span className={t.trackInner()} />
            </span>
            <span className={t.knobBox()}>
              <span className={t.knob()} />
            </span>
          </span>
          <span aria-hidden="true">
            <span className="text-text-primary">{dark ? "Dark" : "Light"}</span>
          </span>
        </span>
      </button>
    </span>
  );
}
