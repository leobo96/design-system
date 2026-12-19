import { jsx as _jsx } from "react/jsx-runtime";
import { motion } from "motion/react";
import { revealRow, useReveal } from "../../lib/motion";
/**
 * Generic motion wrapper: renders a `motion` element with reveal-on-scroll
 * (450ms, ease-out), honouring prefers-reduced-motion and print.
 * Owned by design-system — sites never import `motion` directly.
 */
export function Reveal({ as = "div", variants, className, reveal = true, children, }) {
    const { ref, visible } = useReveal();
    const Tag = motion[as];
    const initial = reveal ? (visible ? "visible" : "hidden") : "visible";
    return (_jsx(Tag, { ref: ref, variants: variants ?? revealRow, initial: initial, animate: "visible", className: className, children: children }));
}
//# sourceMappingURL=Reveal.js.map