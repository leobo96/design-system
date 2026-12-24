import { jsx as _jsx } from "react/jsx-runtime";
import { tv } from "tailwind-variants/lite";
const entryItem = tv({
    base: "border-0 border-t border-dotted border-border-subtle first:border-t-0",
    variants: {
        variant: {
            default: "",
            entry: "entry duration-ledger ease-out transition-border-top-color",
            book: "group/row book-row",
        },
        linked: {
            true: "group/entry hover:border-t-border-hover focus-within:border-t-border-hover",
            false: "",
        },
        compact: {
            true: "nth-2:border-t-0 max-phone:nth-2:border-t",
            false: "",
        },
        stack: {
            true: "stack-item group/stack border-t-0 border-b py-12 max-phone:py-8",
            false: "",
        },
    },
    compoundVariants: [
        { linked: true, stack: true, class: "hover:border-b-border-hover focus-within:border-b-border-hover" },
    ],
    defaultVariants: { variant: "default", linked: false, compact: false, stack: false },
});
const RevealListItem = ({ variant = "default", linked = false, compact = false, stack = false, children, }) => {
    return (_jsx("li", { className: entryItem({ variant, linked, compact, stack }), children: children }));
};
export const RevealList = Object.assign(({ as = "ul", children }) => {
    const Tag = as;
    return _jsx(Tag, { children: children });
}, { Item: RevealListItem });
//# sourceMappingURL=RevealList.js.map