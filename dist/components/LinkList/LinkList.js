import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx, tv } from "tailwind-variants/lite";
import { Typography } from "../Typography/Typography.js";
const linkList = tv({
    base: "flex flex-col",
    variants: {
        variant: {
            default: "gap-4",
            card: "gap-8",
            tight: "gap-2",
            stacked: "gap-4",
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
            stacked: "",
        },
    },
});
const linkAnchor = tv({
    base: "flex min-h-44 flex-col gap-4 border-b border-border-subtle py-12 text-text-primary no-underline hover:rounded-8 hover:bg-surface-card",
    variants: {
        variant: {
            default: "-mx-8 px-8 phone:flex-row phone:items-baseline phone:gap-16",
            card: "phone:flex-row phone:items-baseline phone:gap-16 p-16 bg-surface-card rounded-8",
            tight: "-mx-8 px-8 phone:flex-row phone:items-baseline phone:gap-8 py-8",
            stacked: "-mx-8 px-8",
        },
    },
});
const linkTitle = tv({
    base: "shrink-0",
    variants: {
        variant: {
            default: "font-mono text-regular font-semibold phone:w-name-col",
            card: "font-mono text-regular",
            tight: "",
            stacked: "font-mono text-regular",
        },
    },
});
const linkDescription = tv({
    base: "min-w-0 flex-1 text-text-secondary",
    variants: {
        variant: {
            default: "",
            card: "",
            tight: "",
            stacked: "max-w-measure text-body",
        },
    },
});
const linkMeta = tv({
    base: "shrink-0 font-mono",
    variants: {
        variant: {
            default: "text-text-secondary",
            card: "text-text-secondary",
            tight: "text-text-secondary",
            stacked: "text-text-secondary",
        },
    },
});
/**
 * Link list: a vertical list of link rows.
 *
 * Each item renders as `<li><a>...</a></li>` inside a `<ul>`.
 * Use `variant` to control density: `default` (gap-4), `card` (gap-8 + padded),
 * `tight` (gap-2), or `stacked` (description under the title at every width).
 */
export function LinkList({ items, variant = "default", }) {
    return (_jsx("ul", { className: linkList({ variant }), children: items.map((item) => (_jsx("li", { className: linkItem({ variant }), children: _jsxs("a", { href: item.href, className: cx(linkAnchor({ variant }), item.aClassName), children: [_jsx("span", { className: cx(linkTitle({ variant }), item.titleClassName), children: item.titlePreset ? (_jsx(Typography, { preset: item.titlePreset, as: "span", children: item.label })) : (item.label) }), item.description ? (_jsx("span", { className: cx(linkDescription({ variant }), item.descriptionClassName), children: item.description })) : null, item.meta ? (_jsx("span", { className: linkMeta({ variant }), children: _jsx(Typography, { preset: item.metaPreset ?? "small", fontVariant: "mono", tone: "secondary", as: "span", children: item.meta }) })) : null] }) }, item.href))) }));
}
//# sourceMappingURL=LinkList.js.map