import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "tailwind-variants/lite";
import { ExternalLink } from "../ExternalLink/ExternalLink.js";
import { Typography } from "../Typography/Typography.js";
export function Segments({ segments, tall, }) {
    return (_jsx(_Fragment, { children: segments.map((segment) => segment.href ? (_jsx("span", { className: cx("inline-block -mx-4 px-4", tall ? "-my-12 py-12" : "-my-8 py-8"), children: _jsxs(ExternalLink, { href: segment.href, children: [segment.text, _jsx("span", { className: "ml-2", "aria-hidden": "true", children: _jsx(Typography, { preset: "small", fontVariant: "mono", tone: "inherit", as: "span", children: "\u2197" }) })] }) }, `${segment.href}`)) : (_jsx("span", { children: segment.text }, segment.text))) }));
}
//# sourceMappingURL=Segments.js.map