import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "tailwind-variants/lite";
import { Typography } from "../Typography/Typography";
export function SectionGroup({ label, className, headingClassName, children, }) {
    return (_jsxs("div", { className: cx("mt-28 first-of-type:mt-8", className), children: [_jsx("h3", { className: cx("mb-2", headingClassName), children: _jsx(Typography, { preset: "groupLabel", as: "span", children: label }) }), children] }));
}
//# sourceMappingURL=SectionGroup.js.map