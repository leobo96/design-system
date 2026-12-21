import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Typography } from "../Typography/Typography.js";
export function IndexSection({ title, id, children }) {
    return (_jsxs("section", { className: "flex flex-col gap-8", children: [_jsx(Typography, { preset: "regular", fontVariant: "mono", as: "h2", id: id, children: title }), children] }));
}
//# sourceMappingURL=IndexSection.js.map