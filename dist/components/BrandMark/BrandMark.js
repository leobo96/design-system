import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Typography } from "../Typography/Typography.js";
export function BrandMark({ mark, href, label, underline = true, onClick }) {
    return (_jsxs("a", { href: href, "aria-label": label, onClick: onClick, className: "inline-flex min-h-44 min-w-44 flex-col items-start justify-center gap-4 whitespace-nowrap text-text-primary no-underline", children: [_jsx(Typography, { preset: "jobTitle", weight: "semibold", as: "span", children: mark }), underline ? _jsx("span", { "aria-hidden": "true", className: "h-3 w-28 rounded-2 bg-vivid-once" }) : null] }));
}
//# sourceMappingURL=BrandMark.js.map