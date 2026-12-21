import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "tailwind-variants/lite";
import { Typography } from "../../components/Typography/Typography.js";
export function SectionGroup({ label, headingClassName, children, }) {
    return (_jsxs("div", { className: "mt-28 first-of-type:mt-8", children: [_jsx("h3", { className: cx("mb-2", headingClassName), children: _jsx(Typography, { preset: "regular", uppercase: true, as: "span", children: label }) }), children] }));
}
//# sourceMappingURL=SectionGroup.js.map