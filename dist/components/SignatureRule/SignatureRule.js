import { jsx as _jsx } from "react/jsx-runtime";
import { tv } from "tailwind-variants/lite";
const rule = tv({
    slots: {
        box: "grid h-size-3 w-size-28 flex-none",
        line: "origin-left animate-rule-draw rounded-2 bg-vivid-once motion-reduce:animate-none print:animate-none",
    },
    variants: {
        intro: { true: { line: "animation-delay-step-1" } },
    },
});
/**
 * Animated magenta rule — draws in once; caller places it. No-JS reduced-motion
 * users see it drawn immediately.
 */
export function SignatureRule(props) {
    const { box, line } = rule(props);
    return (_jsx("span", { className: box(), "data-draw": props.intro ? "" : undefined, "aria-hidden": "true", children: _jsx("span", { className: line() }) }));
}
//# sourceMappingURL=SignatureRule.js.map