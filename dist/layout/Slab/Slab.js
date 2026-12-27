import { jsx as _jsx } from "react/jsx-runtime";
/**
 * The inverse block: dark on a light page, light on a dark one, for the toolkit
 * story and its code. It sets `data-theme="inverse"` inside itself, so every
 * token inside takes the opposite theme's value and no component needs a
 * variant. It sits inside the column, and on a phone runs to both edges of a
 * `LandingFrame`. It paints no padding: the caller lays out inside it.
 */
export function Slab({ children, as = "div", ...props }) {
    const Tag = as;
    return (_jsx(Tag, { ...props, className: "h-full max-phone:-mx-20", children: _jsx("div", { "data-theme": "inverse", className: "h-full rounded-8 bg-surface-page text-text-primary max-phone:rounded-none", children: children }) }));
}
//# sourceMappingURL=Slab.js.map