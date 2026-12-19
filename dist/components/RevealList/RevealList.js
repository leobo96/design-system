import { jsx as _jsx } from "react/jsx-runtime";
import { motion } from "motion/react";
import { revealRow, useReveal } from "../../lib/motion";
const RevealListItem = ({ className, children }) => {
    const { ref, visible } = useReveal();
    return (_jsx(motion.li, { ref: ref, variants: revealRow, initial: visible ? "visible" : "hidden", animate: "visible", className: className, children: children }));
};
export const RevealList = Object.assign(({ as = "ul", className, children }) => {
    const Tag = as;
    return _jsx(Tag, { className: className, children: children });
}, { Item: RevealListItem });
//# sourceMappingURL=RevealList.js.map