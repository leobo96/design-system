import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "tailwind-variants/lite";
export function IndexSection({ title, id, className, children }) {
    return (_jsxs("section", { className: cx("flex flex-col gap-8", className), children: [_jsx("h2", { id: id, className: "scroll-mt-header font-mono text-14 font-normal uppercase tracking-120 text-text-secondary", children: title }), children] }));
}
//# sourceMappingURL=IndexSection.js.map