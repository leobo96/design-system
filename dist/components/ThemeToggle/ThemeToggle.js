import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Theme toggle: hairline plate + square knob with the state word beside it.
// Needs theme.css plus rail.css (off-scale sizes); nothing site-specific. Works in both "rail" (vertical stack) and "bar" (horizontal
// row) placements.
import { tv } from "tailwind-variants/lite";
const toggle = tv({
    slots: {
        wrap: "inline-flex items-center gap-8 min-h-44",
        button: "group min-h-44 cursor-pointer border-0 bg-transparent font-mono text-small tracking-40",
        inner: "flex h-full items-center gap-8 px-4 py-0",
        trackBox: "relative grid h-18 w-36 flex-none",
        track: "relative block h-full w-full rounded-8 border",
        trackInner: "relative block h-full w-full",
        knobBox: "absolute top-2 left-2 grid h-12 w-14",
        knob: "rounded-4 transition-transform duration-hover ease-out",
    },
    variants: {
        bar: {
            true: {
                wrap: "flex",
            },
            false: {
                wrap: "rail-collapsed:flex-col",
                inner: "rail-collapsed:flex-col rail-collapsed:items-start rail-collapsed:p-0",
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
export function ThemeToggle({ theme, onToggleTheme, placement = "rail", labels = { light: "Light", dark: "Dark", toggle: "Dark mode" }, compactOnPhone = false, }) {
    const bar = placement === "bar";
    const dark = theme === "dark";
    const t = toggle({ bar, dark });
    return (_jsx("span", { className: t.wrap(), children: _jsx("button", { type: "button", className: t.button(), role: "switch", "aria-checked": dark, "aria-label": labels.toggle, title: labels.toggle, onClick: onToggleTheme, children: _jsxs("span", { className: t.inner(), children: [_jsxs("span", { className: t.trackBox(), "aria-hidden": "true", children: [_jsx("span", { className: t.track(), children: _jsx("span", { className: t.trackInner() }) }), _jsx("span", { className: t.knobBox(), children: _jsx("span", { className: t.knob() }) })] }), _jsx("span", { "aria-hidden": "true", className: compactOnPhone ? "max-phone:hidden" : undefined, children: _jsx("span", { className: "text-text-primary", children: dark ? labels.dark : labels.light }) })] }) }) }));
}
//# sourceMappingURL=ThemeToggle.js.map