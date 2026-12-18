import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx, tv } from "tailwind-variants/lite";
import { Typography } from "../Typography/Typography";
const dataList = tv({
    base: "flex flex-col",
    variants: {
        variant: {
            default: "gap-8",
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
export function DataList({ items, variant = "default", className, }) {
    return (_jsx("ul", { className: cx(dataList({ variant }), className), children: items.map((item, i) => (_jsxs("li", { children: [_jsx(Typography, { preset: "controlLabel", as: "span", children: item.label }), _jsx(Typography, { preset: "intro", as: "span", children: item.value })] }, i))) }));
}
//# sourceMappingURL=DataList.js.map