import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Theme toggle: hairline plate + square knob with the state word beside it.
// Fully self-contained — every value resolves to theme.css tokens, nothing
// site-specific. Works in both "rail" (vertical stack) and "bar" (horizontal
// row) placements.
import { cx, tv } from "tailwind-variants/lite";
import { Typography } from "../Typography/Typography";
const toggle = tv({
    slots: {
        wrap: "inline-flex items-center gap-8 min-h-size-44",
        button: "group cursor-pointer border-0 border toggle-track border-toggle-track bg-transparent rounded-2 transition-colors duration-hover ease-out",
        inner: "flex h-full items-center gap-8 px-4 py-0",
        trackBox: "relative grid h-size-18 w-size-36 flex-none",
        track: "relative block h-full w-full rounded-2 border border-toggle-track",
        trackInner: "relative block h-full w-full",
        knobBox: "absolute top-2 left-2 grid h-size-12 w-size-14",
        knob: "rounded-1 bg-toggle-knob shadow-knob-edge transition-transform duration-hover ease-out",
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
export function ThemeToggle({ theme, onToggleTheme, placement = "rail", }) {
    const bar = placement === "bar";
    const dark = theme === "dark";
    const t = toggle({ bar });
    return (_jsx("span", { className: t.wrap(), children: _jsx("button", { type: "button", className: cx(t.button(), dark ? "border-toggle-track-on" : ""), role: "switch", "aria-checked": dark, "aria-label": "Dark mode", title: dark ? "Dark theme — switch to light" : "Light theme — switch to dark", onClick: onToggleTheme, children: _jsxs("span", { className: t.inner(), children: [_jsxs("span", { className: t.trackBox(), "aria-hidden": "true", children: [_jsx("span", { className: t.track(), children: _jsx("span", { className: t.trackInner() }) }), _jsx("span", { className: t.knobBox(), children: _jsx("span", { className: cx(t.knob(), dark ? "translate-x-16 bg-toggle-knob-on shadow-none" : "") }) })] }), _jsx("span", { className: t.label(), "aria-hidden": "true", children: _jsx(Typography, { preset: "controlLabel", as: "span", children: dark ? "Dark" : "Light" }) })] }) }) }));
}
//# sourceMappingURL=ThemeToggle.js.map