import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Typography } from "../Typography/Typography.js";
export function IndexSection({ title, id, children }) {
    return (_jsxs("section", { className: "flex flex-col gap-8", children: [_jsx("h2", { id: id, className: "m-0 scroll-mt-header text-regular font-normal uppercase tracking-120 text-text-secondary", children: _jsx(Typography, { preset: "regular", fontVariant: "mono", tone: "inherit", as: "span", children: title }) }), children] }));
}
//# sourceMappingURL=IndexSection.js.map