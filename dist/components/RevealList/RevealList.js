import { jsx as _jsx } from "react/jsx-runtime";
import { tv } from "tailwind-variants/lite";
import { motion } from "motion/react";
import { revealRow, useReveal } from "../../lib/motion.js";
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
            true: "stack-item group/stack py-12 max-phone:py-8 max-phone:last:col-span-full",
            false: "",
        },
    },
    defaultVariants: { variant: "default", linked: false, compact: false, stack: false },
});
const RevealListItem = ({ variant = "default", linked = false, compact = false, stack = false, children, }) => {
    const { ref, visible } = useReveal();
    return (_jsx(motion.li, { ref: ref, variants: revealRow, initial: visible ? "visible" : "hidden", animate: "visible", className: entryItem({ variant, linked, compact }), children: children }));
};
export const RevealList = Object.assign(({ as = "ul", children }) => {
    const Tag = as;
    return _jsx(Tag, { children: children });
}, { Item: RevealListItem });
//# sourceMappingURL=RevealList.js.map