import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { tv } from "tailwind-variants/lite";
import { Typography } from "../../components/Typography/Typography.js";
const link = tv({
    base: "flex min-h-44 items-center border-l-2 px-12 no-underline",
    variants: {
        current: {
            true: "border-accent-text-small font-semibold text-accent-text-small",
            false: "border-border-subtle text-text-primary",
        },
    },
});
/**
 * Grouped docs navigation. Each group is a <details>; the group holding the
 * current page (or a group of one item) starts open. `label`, group titles and
 * item labels come in already translated; hrefs already resolved. `current` is
 * the href of the current page.
 */
export function Sidebar({ label, groups, current, }) {
    return (_jsx("nav", { "aria-label": label, className: "flex flex-col gap-16", children: groups.map((g) => (_jsxs("details", { open: g.items.some((i) => i.href === current) || g.items.length < 2, children: [_jsx("summary", { className: "flex min-h-44 cursor-pointer items-center text-small tracking-120 text-text-secondary", children: _jsx(Typography, { preset: "small", uppercase: true, fontVariant: "mono", tone: "inherit", as: "span", children: g.title }) }), _jsx("ul", { className: "flex flex-col", children: g.items.map((i) => {
                        const on = i.href === current;
                        return (_jsx("li", { children: _jsx("a", { href: i.href, "aria-current": on ? "page" : undefined, className: link({ current: on }), children: _jsx(Typography, { preset: "regular", fontVariant: i.mono ? "mono" : "inherit", tone: "inherit", as: "span", children: i.label }) }) }, i.href));
                    }) })] }, g.id))) }));
}
//# sourceMappingURL=Sidebar.js.map