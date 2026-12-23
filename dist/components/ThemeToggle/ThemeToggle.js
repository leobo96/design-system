import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Theme toggle: hairline plate + square knob with the state word beside it.
// Fully self-contained — every value resolves to theme.css tokens, nothing
// site-specific. Works in both "rail" (vertical stack) and "bar" (horizontal
// row) placements.
import { cx, tv } from "tailwind-variants/lite";
const toggle = tv({
    slots: {
        wrap: "inline-flex items-center gap-8 min-h-44",
        button: "group cursor-pointer border-0 bg-transparent font-mono text-small tracking-40",
        inner: "flex h-full items-center gap-8 px-4 py-0 rail-collapsed:flex-col rail-collapsed:items-start rail-collapsed:p-0",
        trackBox: "relative grid h-18 w-36 flex-none",
        track: "relative block h-full w-full rounded-2 border border-text-secondary",
        trackInner: "relative block h-full w-full",
        knobBox: "absolute top-2 left-2 grid h-12 w-14",
        knob: "rounded-1 bg-surface-page shadow-knob-edge transition-transform duration-hover ease-out",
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
    return (_jsx("span", { className: t.wrap(), children: _jsx("button", { type: "button", className: t.button(), role: "switch", "aria-checked": dark, "aria-label": "Dark mode", title: dark ? "Dark theme — switch to light" : "Light theme — switch to dark", onClick: onToggleTheme, children: _jsxs("span", { className: t.inner(), children: [_jsxs("span", { className: t.trackBox(), "aria-hidden": "true", children: [_jsx("span", { className: cx(t.track(), dark ? "border-accent-primary" : ""), children: _jsx("span", { className: t.trackInner() }) }), _jsx("span", { className: t.knobBox(), children: _jsx("span", { className: cx(t.knob(), dark ? "translate-x-16 bg-accent-on-dark shadow-none" : "") }) })] }), _jsx("span", { "aria-hidden": "true", children: _jsx("span", { className: "text-text-primary", children: dark ? "Dark" : "Light" }) })] }) }) }));
}
//# sourceMappingURL=ThemeToggle.js.map