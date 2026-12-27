import { jsx as _jsx } from "react/jsx-runtime";
import { cx, tv } from "tailwind-variants/lite";
const cardGrid = tv({
    base: "grid",
    variants: {
        variant: {
            flat: "gap-y-16",
        },
    },
    defaultVariants: { variant: "flat" },
});
export function CardGrid({ columns = 2, phone = 1, children }) {
    return (_jsx("div", { className: cx(cardGrid({ variant: "flat" }), `grid-cols-${phone} md:grid-cols-${columns}`), children: children }));
}
//# sourceMappingURL=CardGrid.js.map