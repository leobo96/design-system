import { jsx as _jsx } from "react/jsx-runtime";
import { Typography } from "../Typography/Typography.js";
export function CodeBlock({ children, copy }) {
    return (_jsx("div", { "data-theme": "dark", className: "overflow-x-auto p-12 rounded-8 border border-border-subtle bg-surface-dark text-text-primary print:bg-transparent", children: _jsx(Typography, { preset: "small", fontVariant: "mono", as: "pre", children: children }) }));
}
//# sourceMappingURL=CodeBlock.js.map