import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/** Jump links to each typed section of a long page: two per row on a phone. */
export function TypeNav({ label, items }) {
    return (_jsx("nav", { "aria-label": label, children: _jsx("ul", { className: "grid grid-cols-2 gap-8 phone:grid-cols-4", children: items.map((i) => (_jsx("li", { children: _jsxs("a", { href: i.href, className: "box-border flex min-h-44 items-center justify-between gap-8 rounded-8 border border-border-subtle px-12 font-mono text-small text-text-primary no-underline hover:border-accent-text-small active:bg-surface-card", children: [_jsx("span", { children: i.label }), i.count === undefined ? null : _jsx("span", { className: "text-text-secondary", children: i.count })] }) }, i.href))) }) }));
}
//# sourceMappingURL=TypeNav.js.map