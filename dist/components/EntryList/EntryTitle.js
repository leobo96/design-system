import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Typography } from "../Typography/Typography.js";
/* Product logo lockup in the entry head (Leonardo, 16 Dec 2026):
   every product mark is the same squircle tile before the serif
   title. Third-party marks render greyscale so brand colours never
   enter the palette; the 96* mark keeps its palette colours. */
export function EntryTitle({ entry, linked, }) {
    const title = (_jsxs(Typography, { preset: "jobTitle", as: "span", children: [linked ? (_jsx("span", { className: "underline decoration-accent-primary decoration-1 underline-offset-3", children: entry.title })) : (entry.title), entry.logo === "asterisk" ? (_jsx("span", { className: "text-vivid-once", "aria-hidden": "true", children: "*" })) : null, linked ? (_jsx("span", { className: "ml-4", "aria-hidden": "true", children: _jsx(Typography, { preset: "small", fontVariant: "mono", tone: "inherit", as: "span", children: "\u2197" }) })) : null] }));
    if (!entry.logo || entry.logo === "asterisk")
        return title;
    const img = (_jsx("span", { className: "grid shrink-0 overflow-hidden rounded-8 ring-1 ring-border-subtle", children: _jsx("span", { className: logoMark({ mono: !entry.logo.colour }), children: _jsx("img", { className: "block object-contain", src: entry.logo.src, alt: entry.logo.alt, width: entry.logo.width, height: entry.logo.height, loading: "lazy", style: { width: entry.logo.width, height: entry.logo.height } }) }) }));
    return (_jsxs("span", { className: "inline-flex items-center gap-12", children: [img, title] }));
}
function logoMark({ mono }) {
    return mono ? "filter-logo-mono" : "";
}
//# sourceMappingURL=EntryTitle.js.map