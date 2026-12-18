import { jsx as _jsx } from "react/jsx-runtime";
import { tv } from "tailwind-variants/lite";
const button = tv({
    base: "inline-flex min-h-44 items-center justify-center rounded-2 border border-border-subtle px-12 font-mono text-13 text-text-primary transition-colors hover:border-text-primary",
});
export function Button({ children, ...props }) {
    return (_jsx("button", { type: "button", ...props, className: button(), children: children }));
}
//# sourceMappingURL=Button.js.map