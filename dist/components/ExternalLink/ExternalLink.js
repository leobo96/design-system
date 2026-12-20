import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function ExternalLink({ children, href, className, ...props }) {
    return (_jsxs("a", { href: href, target: "_blank", rel: "noopener noreferrer", className: `inline-flex items-center gap-1 ${className || ""}`, children: [children, _jsx("span", { className: "inline-block", "aria-hidden": "true", children: "\u2197" })] }));
}
//# sourceMappingURL=ExternalLink.js.map