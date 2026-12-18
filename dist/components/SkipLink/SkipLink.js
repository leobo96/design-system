import { jsx as _jsx } from "react/jsx-runtime";
export function SkipLink({ children, to = "main", className }) {
    return (_jsx("a", { href: `#${to}`, className: `clip-hidden z-bar focus:clip-none focus:absolute focus:top-4 focus:left-4 focus:p-8 focus:font-mono focus:text-13 focus:leading-120 focus:text-text-primary focus:uppercase focus:underline focus:decoration-accent-primary focus:underline-thickness-hairline focus:underline-offset-link ${className ?? ""}`, children: children ?? "Skip to main content" }));
}
//# sourceMappingURL=SkipLink.js.map