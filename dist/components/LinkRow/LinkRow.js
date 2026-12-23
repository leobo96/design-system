import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "tailwind-variants/lite";
import { Typography } from "../Typography/Typography.js";
export function LinkRow({ href, title, description, meta, titlePreset, descriptionClassName, phone = true, }) {
    return (_jsxs("a", { href: href, className: "flex min-h-44 flex-col gap-4 border-b border-border-subtle py-12 text-text-primary no-underline", children: [_jsx("span", { className: "shrink-0", children: titlePreset ? (_jsx(Typography, { preset: titlePreset, as: "span", children: title })) : (title) }), description ? (_jsx("span", { className: cx("flex-1", descriptionClassName), children: description })) : null, meta ? (_jsx(Typography, { preset: "small", fontVariant: "mono", as: "span", children: meta })) : null] }));
}
//# sourceMappingURL=LinkRow.js.map