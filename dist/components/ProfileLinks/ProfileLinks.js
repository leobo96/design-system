import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { tv } from "tailwind-variants/lite";
import { ExternalLink } from "../ExternalLink/ExternalLink.js";
const list = tv({
    base: "flex font-mono text-small",
    variants: { direction: { row: "flex-wrap gap-x-20", column: "flex-col rail-collapsed:items-center" } },
});
export function ProfileLinks({ label, links, direction = "row" }) {
    const column = direction === "column";
    return (_jsx("nav", { "aria-label": label, children: _jsx("ul", { className: list({ direction }), children: links.map((l) => (_jsx("li", { children: _jsxs(ExternalLink, { href: l.href, className: `inline-flex min-h-44 items-center gap-8 ${column ? "rail-collapsed:min-w-44 rail-collapsed:justify-center" : ""}`, children: [l.icon ? _jsx("span", { "aria-hidden": "true", className: "flex flex-none", children: l.icon }) : null, _jsx("span", { className: column && l.icon ? "rail-collapsed:sr-only" : undefined, children: `${(column && l.short) || l.label} ↗` })] }) }, l.href))) }) }));
}
//# sourceMappingURL=ProfileLinks.js.map