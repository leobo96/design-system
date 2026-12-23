import { jsx as _jsx } from "react/jsx-runtime";
import { motion } from "motion/react";
import { motionReduced } from "../../lib/motion.js";
/**
 * Generic motion wrapper: renders a `motion` element whose entrance is owned
 * by design-system. Honours `prefers-reduced-motion` and print (renders
 * static, no enter animation). Sites never import `motion` directly.
 */
export function Reveal({ as = "div", variants, initial = "hidden", animate = "visible", children, ...rest }) {
    const reduced = motionReduced();
    const Tag = motion[as];
    return (_jsx(Tag, { ...rest, variants: variants, initial: reduced ? "visible" : initial, animate: animate, children: children }));
}
//# sourceMappingURL=Reveal.js.map