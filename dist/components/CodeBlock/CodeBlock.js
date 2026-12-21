import { jsx as _jsx } from "react/jsx-runtime";
import { Typography } from "../Typography/Typography.js";
export function CodeBlock({ children, copy }) {
    return (_jsx("div", { className: "overflow-x-auto p-12 border border-border-subtle bg-surface-card text-text-primary", children: _jsx(Typography, { preset: "small", fontVariant: "mono", as: "pre", children: children }) }));
}
//# sourceMappingURL=CodeBlock.js.map