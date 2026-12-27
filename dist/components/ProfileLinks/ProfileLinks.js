import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Typography } from "../Typography/Typography.js";
export function ProfileLinks({ label, links }) {
    return (_jsxs("div", { className: "flex flex-col gap-12", children: [_jsx(Typography, { preset: "small", fontVariant: "mono", uppercase: true, as: "span", children: label }), _jsx("nav", { className: "flex flex-col gap-8", "aria-label": label, children: links.map((link) => (_jsxs("a", { href: link.href, className: "flex items-center gap-12 min-h-44", children: [_jsx("span", { className: "shrink-0", children: link.icon }), _jsx(Typography, { preset: "small", fontVariant: "mono", as: "span", children: link.short })] }, link.href))) })] }));
}
//# sourceMappingURL=ProfileLinks.js.map