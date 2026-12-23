import { jsx as _jsx } from "react/jsx-runtime";
import { tv } from "tailwind-variants/lite";
import { Typography } from "../Typography/Typography.js";
const chip = tv({
    base: "inline-block rounded-2 border border-border-subtle px-8 py-2 text-small uppercase tracking-80 text-text-secondary",
    variants: {
        variant: {
            default: "",
            guide: "border-current text-accent-text-small",
        },
    },
    defaultVariants: { variant: "default" },
});
export function Chip({ variant, children }) {
    return (_jsx("span", { className: chip({ variant }), children: _jsx(Typography, { preset: "small", fontVariant: "mono", tone: "inherit", as: "span", children: children }) }));
}
//# sourceMappingURL=Chip.js.map