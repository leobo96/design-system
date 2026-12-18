import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "tailwind-variants/lite";
export function LinkRow({ href, title, description, meta, className, titleClassName, descriptionClassName, metaClassName, phone = true, }) {
    return (_jsxs("a", { href: href, className: cx("flex min-h-44 flex-col gap-4 border-b border-border-subtle py-12 text-text-primary no-underline", phone && "phone:flex-row phone:items-baseline phone:gap-16", className), children: [_jsx("span", { className: cx("shrink-0", titleClassName), children: title }), description ? (_jsx("span", { className: cx("flex-1", descriptionClassName), children: description })) : null, meta ? (_jsx("span", { className: cx("shrink-0 font-mono text-13 text-text-secondary", metaClassName), children: meta })) : null] }));
}
//# sourceMappingURL=LinkRow.js.map