import { jsx as _jsx } from "react/jsx-runtime";
import { tv } from "tailwind-variants/lite";
const cardGrid = tv({
    base: "grid gap-y-20",
    variants: {
        variant: {
            flat: "gap-y-16",
        },
    },
    defaultVariants: { variant: "flat" },
});
export function CardGrid({ columns = 2, children }) {
    return (_jsx("div", { className: cardGrid(), style: {
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        }, children: children }));
}
//# sourceMappingURL=CardGrid.js.map