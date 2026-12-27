import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Theme switch: a square knob in a track, inside a bordered button. The same in
// every header and rail; a menu row, which has its own label, shows the state
// word instead of the border. Nothing site-specific.
import { tv } from "tailwind-variants/lite";
import { CONTROL_BOX } from "../IconButton/IconButton.js";
const knob = tv({
    slots: {
        track: "relative block h-18 w-36 flex-none rounded-8 border",
        knob: "absolute top-2 left-2 h-12 w-14 rounded-4 transition-transform duration-hover ease-out",
    },
    variants: {
        dark: {
            true: { track: "border-accent-primary", knob: "translate-x-16 bg-accent-primary" },
            false: { track: "border-text-secondary", knob: "bg-surface-page shadow-knob-edge" },
        },
    },
});
export function ThemeToggle({ theme, onToggleTheme, labels = { light: "Light", dark: "Dark", toggle: "Dark mode" }, showWord = false, }) {
    const dark = theme === "dark";
    const look = knob({ dark });
    return (_jsxs("button", { type: "button", className: showWord ? "inline-flex min-h-44 cursor-pointer items-center gap-8 border-0 bg-transparent px-4 font-mono text-small text-text-primary" : `${CONTROL_BOX} min-w-56`, role: "switch", "aria-checked": dark, "aria-label": labels.toggle, title: labels.toggle, onClick: onToggleTheme, children: [showWord ? _jsx("span", { "aria-hidden": "true", children: dark ? labels.dark : labels.light }) : null, _jsx("span", { className: look.track(), "aria-hidden": "true", children: _jsx("span", { className: look.knob() }) })] }));
}
//# sourceMappingURL=ThemeToggle.js.map