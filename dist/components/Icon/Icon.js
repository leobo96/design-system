import { jsx as _jsx } from "react/jsx-runtime";
// General icon component keyed by `id`. Each supported icon is a mono glyph in
// an inline-block box, so no underline runs through it.
const ICONS = {
    external: "↗",
};
export function Icon({ id }) {
    const glyph = ICONS[id];
    if (!glyph)
        return null;
    return (_jsx("span", { className: "inline-block", "aria-hidden": "true", children: glyph }));
}
//# sourceMappingURL=Icon.js.map