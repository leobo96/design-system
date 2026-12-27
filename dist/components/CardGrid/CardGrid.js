import { jsx as _jsx } from "react/jsx-runtime";
import { Children, isValidElement } from "react";
import { tv } from "tailwind-variants/lite";
const grid = tv({
    base: "grid",
    variants: {
        phone: { 1: "grid-cols-1", 2: "grid-cols-2" },
        columns: { 2: "phone:grid-cols-2", 3: "phone:grid-cols-3" },
        variant: {
            outlined: "gap-8",
            flat: "gap-x-16 gap-y-8 phone:gap-x-32 phone:gap-y-16",
        },
    },
});
export function CardGrid({ children, columns = 3, phone = 2, variant = "outlined", label }) {
    return (_jsx("ul", { className: grid({ phone, columns, variant }), "aria-label": label, children: Children.toArray(children).map((child, i) => (_jsx("li", { className: "min-w-0", children: child }, isValidElement(child) ? child.key : i))) }));
}
//# sourceMappingURL=CardGrid.js.map