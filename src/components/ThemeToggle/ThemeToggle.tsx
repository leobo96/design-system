// Theme toggle: hairline plate + square knob with the state word beside it.
// Fully self-contained — every value resolves to theme.css tokens, nothing
// site-specific. Works in both "rail" (vertical stack) and "bar" (horizontal
// row) placements.

import { cx, tv } from "tailwind-variants/lite";
import { Typography } from "../Typography/Typography";

export type Theme = "light" | "dark";

const toggle = tv({
  slots: {
    wrap: "inline-flex items-center gap-8 min-h-size-44",
    button:
      "group cursor-pointer border-0 border toggle-track border-toggle-track bg-transparent rounded-2 transition-colors duration-hover ease-out",
    inner: "flex h-full items-center gap-8 px-4 py-0",
    trackBox: "relative grid h-size-18 w-size-36 flex-none",
    track:
      "relative block h-full w-full rounded-2 border border-toggle-track",
    trackInner: "relative block h-full w-full",
    knobBox: "absolute top-2 left-2 grid h-size-12 w-size-14",
    knob:
      "rounded-1 bg-toggle-knob shadow-knob-edge transition-transform duration-hover ease-out",
    label: "font-mono text-controlLabel text-text-secondary",
  },
  variants: {
    bar: {
      true: {
        wrap: "hidden tablet:flex",
      },
      false: {
        wrap: "rail-collapsed:flex-col",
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
  const t = toggle({ bar });

  return (
    <span className={t.wrap()}>
      <button
        type="button"
        className={cx(t.button(), dark ? "border-toggle-track-on" : "")}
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
              <span className={cx(t.knob(), dark ? "translate-x-16 bg-toggle-knob-on shadow-none" : "")} />
            </span>
          </span>
          <span className={t.label()} aria-hidden="true">
            <Typography preset="controlLabel" as="span">
              {dark ? "Dark" : "Light"}
            </Typography>
          </span>
        </span>
      </button>
    </span>
  );
}
