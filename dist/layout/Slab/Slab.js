import { jsx as _jsx } from "react/jsx-runtime";
/**
 * The dark chapter: a Carbone surface for the story and the code. It sets
 * `data-theme="dark"` inside itself, so every token inside takes its dark value
 * and no component needs an on-dark variant. It paints no padding and no
 * width: the caller lays out inside it.
 */
export function Slab({ children, as = "div", ...props }) {
    const Tag = as;
    return (_jsx(Tag, { ...props, className: "h-full border-0 border-y border-solid border-border-on-dark-strong bg-surface-dark", children: _jsx("div", { "data-theme": "dark", className: "h-full text-text-primary", children: children }) }));
}
//# sourceMappingURL=Slab.js.map