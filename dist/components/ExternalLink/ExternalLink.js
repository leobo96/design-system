import { jsx as _jsx } from "react/jsx-runtime";
export function ExternalLink({ children, href, className, ...props }) {
    return (_jsx("a", { href: href, target: "_blank", rel: "noopener noreferrer", className: className || "", children: children }));
}
//# sourceMappingURL=ExternalLink.js.map