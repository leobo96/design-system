import { jsx as _jsx } from "react/jsx-runtime";
/** The rail's short list of sections or pages; the current one is filled. */
export function NavList({ label, items }) {
    return (_jsx("nav", { "aria-label": label, children: _jsx("ul", { className: "flex flex-col", children: items.map((i) => (_jsx("li", { children: _jsx("a", { href: i.href, "aria-current": i.current ? (i.href.startsWith("#") ? "true" : "page") : undefined, onClick: i.onClick, className: `flex min-h-44 items-center rounded-8 px-8 font-mono text-regular text-text-primary no-underline hover:bg-surface-card active:bg-surface-card ${i.current ? "bg-surface-card font-semibold" : ""}`, children: i.label }) }, i.href))) }) }));
}
//# sourceMappingURL=NavList.js.map