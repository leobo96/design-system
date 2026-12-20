import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Icon } from "../Icon/Icon.js";
import { Typography } from "../Typography/Typography.js";
/* Product logo lockup in the entry head (Leonardo, 16 Dec 2026):
   every product mark is the same squircle tile before the serif
   title. Third-party marks render greyscale so brand colours never
   enter the palette; the 96* mark keeps its palette colours. */
export function EntryTitle({ entry, compact, linked, }) {
    const title = (_jsxs(Typography, { preset: compact ? "entryTitleCompact" : "entryTitle", as: "span", children: [entry.title, entry.logo === "asterisk" ? (_jsx(Typography, { preset: "accentMark", as: "span", "aria-hidden": "true", children: "*" })) : null, linked ? _jsx(Icon, { id: "external" }) : null] }));
    if (!entry.logo || entry.logo === "asterisk")
        return title;
    const img = (_jsx("span", { className: "grid shrink-0", children: _jsx("span", { className: logoMark({ mono: !entry.logo.colour }), children: _jsx("img", { className: "block object-contain", src: entry.logo.src, alt: entry.logo.alt, width: entry.logo.width, height: entry.logo.height, loading: "lazy", style: { width: entry.logo.width, height: entry.logo.height } }) }) }));
    return (_jsxs("span", { className: "inline-flex items-center gap-12 max-phone:flex-col max-phone:items-start max-phone:gap-8", children: [img, title] }));
}
function logoMark({ mono }) {
    return mono ? "filter-logo-mono" : "";
}
//# sourceMappingURL=EntryTitle.js.map