import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { tv } from "tailwind-variants/lite";
import { Typography } from "../../components/Typography/Typography.js";
const link = tv({
    base: "flex min-h-44 items-center rounded-8 px-8 py-4 no-underline active:bg-surface-card",
    variants: {
        current: {
            true: "bg-surface-card font-semibold text-text-primary",
            false: "text-text-primary hover:bg-surface-card",
        },
    },
});
function Rows({ items, current }) {
    return (_jsx("ul", { className: "flex flex-col", children: items.map((i) => {
            const on = i.href === current;
            return (_jsxs("li", { children: [_jsx("a", { href: i.href, "aria-current": on ? "page" : undefined, className: link({ current: on }), children: _jsx(Typography, { preset: "small", fontVariant: "mono", tone: "inherit", as: "span", children: i.label }) }), i.sections ? (_jsx("div", { className: "flex flex-col gap-16 py-16 pl-16", children: i.sections.map((part) => (_jsxs("div", { "data-group-part": part.id, className: "flex flex-col gap-8", children: [part.items.length === 1 && part.items[0].label === part.title ? null : (_jsx(Typography, { preset: "small", fontVariant: "mono", tone: "secondary", uppercase: true, spaced: true, as: "p", children: part.title })), _jsx(Rows, { items: part.items, current: current })] }, part.id))) })) : null] }, i.href));
        }) }));
}
/**
 * Docs navigation: every group open under its heading, as docs sidebars do. A
 * row may carry `sections`, shown under it. `label`, titles and item labels
 * come in already translated; hrefs already resolved. `current` is the href of
 * the current page.
 */
export function Sidebar({ label, groups, current, }) {
    return (_jsx("nav", { "aria-label": label, className: "flex flex-col gap-32", children: groups.map((g) => (_jsxs("div", { "data-group": g.id, className: "flex flex-col gap-8", children: [_jsx(Typography, { preset: "small", fontVariant: "mono", tone: "secondary", uppercase: true, spaced: true, as: "p", children: g.title }), _jsx(Rows, { items: g.items, current: current })] }, g.id))) }));
}
//# sourceMappingURL=Sidebar.js.map