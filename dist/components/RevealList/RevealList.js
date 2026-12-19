import { jsx as _jsx } from "react/jsx-runtime";
import { motion } from "motion/react";
import { revealRow, useReveal } from "../../lib/motion";
/**
 * Reveal list: a `<ul>` whose items reveal once when they scroll into view
 * (450ms, ease-out), honouring prefers-reduced-motion and print.
 * Items are rendered through `RevealList.Item`, which owns the `<motion.li>`.
 */
export function RevealList({ className, children }) {
    return _jsx("ul", { className: className, children: children });
}
/**
 * Reveal list item: renders `<motion.li>` with the reveal motion. Owned by
 * `RevealList` — never extracted as a standalone `<li>` component.
 */
export function RevealListItem({ className, children, }) {
    const { ref, visible } = useReveal();
    return (_jsx(motion.li, { ref: ref, variants: revealRow, initial: visible ? "visible" : "hidden", animate: "visible", className: className, children: children }));
}
RevealList.Item = RevealListItem;
//# sourceMappingURL=RevealList.js.map