import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { tv } from "tailwind-variants/lite";
import { Typography } from "../Typography/Typography.js";
const dataList = tv({
    base: "flex flex-col",
    variants: {
        variant: {
            default: "gap-12",
            compact: "gap-4",
        },
    },
});
/**
 * Data list: a vertical list of name/value pairs.
 *
 * Each item renders as `<li><Typography label/><Typography value/></li>`.
 * Use `variant="compact"` for tighter spacing.
 */
export function DataList({ items, variant = "default", }) {
    return (_jsx("ul", { className: dataList({ variant }), children: items.map((item, i) => (_jsxs("li", { className: "flex flex-col", children: [_jsx(Typography, { preset: "small", fontVariant: "mono", tone: "secondary", as: "span", children: item.label }), _jsx(Typography, { preset: "body", as: "span", children: item.value })] }, i))) }));
}
//# sourceMappingURL=DataList.js.map