import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx, tv } from "tailwind-variants/lite";
import { Typography } from "../Typography/Typography";
const linkList = tv({
    base: "flex flex-col",
    variants: {
        variant: {
            default: "gap-4",
            card: "gap-8",
            tight: "gap-2",
        },
    },
});
const linkItem = tv({
    base: "",
    variants: {
        variant: {
            default: "",
            card: "",
            tight: "",
        },
    },
});
const linkAnchor = tv({
    base: "flex min-h-44 flex-col gap-4 border-b border-border-subtle py-12 text-text-primary no-underline",
    variants: {
        variant: {
            default: "phone:flex-row phone:items-baseline phone:gap-16",
            card: "phone:flex-row phone:items-baseline phone:gap-16 p-16 bg-surface-card rounded-2",
            tight: "phone:flex-row phone:items-baseline phone:gap-8 py-8",
        },
    },
});
const linkTitle = tv({
    base: "shrink-0 font-mono text-14 break-words",
    variants: {
        variant: {
            default: "phone:w-sidebar",
            card: "phone:w-sidebar",
            tight: "",
        },
    },
});
const linkDescription = tv({
    base: "flex-1 text-text-secondary",
    variants: {
        variant: {
            default: "",
            card: "",
            tight: "",
        },
    },
});
const linkMeta = tv({
    base: "shrink-0 font-mono text-13 text-text-secondary",
    variants: {
        variant: {
            default: "",
            card: "",
            tight: "",
        },
    },
});
/**
 * Link list: a vertical list of link rows.
 *
 * Each item renders as `<li><a>...</a></li>` inside a `<ul>`.
 * Use `variant` to control density: `default` (gap-4), `card` (gap-8 + padded),
 * or `tight` (gap-2).
 */
export function LinkList({ items, variant = "default", className, }) {
    return (_jsx("ul", { className: cx(linkList({ variant }), className), children: items.map((item) => (_jsx("li", { className: linkItem({ variant }), children: _jsxs("a", { href: item.href, className: cx(linkAnchor({ variant }), item.aClassName), children: [_jsx("span", { className: cx(linkTitle({ variant }), item.titleClassName), children: item.titlePreset ? (_jsx(Typography, { preset: item.titlePreset, as: "span", children: item.label })) : (item.label) }), item.description ? (_jsx("span", { className: cx(linkDescription({ variant }), item.descriptionClassName), children: item.description })) : null, item.meta ? (_jsx("span", { className: cx(linkMeta({ variant }), item.metaClassName), children: item.meta })) : null] }) }, item.href))) }));
}
//# sourceMappingURL=LinkList.js.map