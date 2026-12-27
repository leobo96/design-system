import { jsx as _jsx } from "react/jsx-runtime";
import { Typography } from "../../components/Typography/Typography.js";
export function SkipLink({ children, to = "main" }) {
    return (_jsx("a", { href: `#${to}`, className: "clip-hidden z-50 focus:clip-none focus:bg-surface-page focus:absolute focus:top-4 focus:left-4 focus:flex focus:min-h-44 focus:items-center focus:px-8 active:bg-surface-card", children: _jsx(Typography, { preset: "small", fontVariant: "mono", as: "span", light: false, children: children ?? "Skip to main content" }) }));
}
//# sourceMappingURL=SkipLink.js.map