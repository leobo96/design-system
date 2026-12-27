import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { tv } from "tailwind-variants/lite";
import { Typography } from "../Typography/Typography.js";
const card = tv({
    base: "border border-border-subtle rounded-2 bg-surface-card p-20 flex flex-col gap-12",
    variants: {
        variant: {
            flat: "border border-border-subtle bg-surface-card p-20",
        },
    },
    defaultVariants: { variant: "flat" },
});
const iconPlacement = {
    beside: "flex items-start gap-16",
};
export function Card({ variant, titleAs = "h3", titleStyle, icon, title, meta, iconPlacement: placement, href, external, line, links, }) {
    const classes = card({ variant });
    const Heading = {
        h2: "h2",
        h3: "h3",
        h4: "h4",
    };
    const TitleTag = Heading[titleAs];
    const titleNode = title ? (_jsx(TitleTag, { className: "m-0", children: _jsx(Typography, { preset: titleStyle === "mono"
                ? "small"
                : titleStyle === "large"
                    ? "sectionHeading"
                    : "body", fontVariant: titleStyle === "mono" ? "mono" : undefined, italic: titleStyle === "italic", as: "span", children: title }) })) : null;
    const metaNode = meta ? (_jsx(Typography, { preset: "small", fontVariant: "mono", as: "span", children: meta })) : null;
    const lineNode = line ? (_jsx(Typography, { preset: "small", fontVariant: "mono", as: "span", children: line })) : null;
    const head = (_jsxs("div", { className: `flex flex-col gap-8 ${placement === "beside" ? iconPlacement.beside : ""}`, children: [icon && _jsx("div", { className: "shrink-0", children: icon }), _jsx("div", { children: titleNode }), metaNode] }));
    const linksNode = links ? (_jsx("div", { className: "mt-8 flex flex-col gap-8", children: links.map((l) => (_jsx("a", { href: l.href, target: l.external ? "_blank" : undefined, rel: l.external ? "noopener noreferrer" : undefined, className: "flex items-center gap-12 min-h-44", children: _jsx(Typography, { preset: "small", fontVariant: "mono", as: "span", children: l.label }) }, l.href))) })) : null;
    const content = (_jsxs(_Fragment, { children: [head, lineNode && _jsx("div", { className: "mt-4", children: lineNode }), linksNode] }));
    if (href) {
        return (_jsx("a", { href: href, target: external ? "_blank" : undefined, rel: external ? "noopener noreferrer" : undefined, className: classes, children: content }));
    }
    return _jsx("article", { className: classes, children: content });
}
//# sourceMappingURL=Card.js.map