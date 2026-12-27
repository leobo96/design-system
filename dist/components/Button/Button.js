import { jsx as _jsx } from "react/jsx-runtime";
import { tv } from "tailwind-variants/lite";
import { Typography } from "../Typography/Typography.js";
const button = tv({
    base: "inline-flex min-h-44 items-center justify-center rounded-8 border border-border-subtle bg-transparent px-12 text-text-primary transition-colors hover:border-text-primary active:bg-surface-card data-copied:border-accent-primary data-copied:text-accent-text-small",
});
export function Button({ children, ...props }) {
    return (_jsx("button", { type: "button", ...props, className: button(), children: _jsx(Typography, { preset: "small", fontVariant: "mono", tone: "inherit", as: "span", children: children }) }));
}
//# sourceMappingURL=Button.js.map