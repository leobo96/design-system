import { jsx as _jsx } from "react/jsx-runtime";
/**
 * External link: opens in a new tab with safety attributes applied.
 */
export function ExternalLink({ children, ...props }) {
    return (_jsx("a", { ...props, target: "_blank", rel: "noopener noreferrer", children: children }));
}
//# sourceMappingURL=ExternalLink.js.map