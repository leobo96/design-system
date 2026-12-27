import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Typography } from "../Typography/Typography.js";
import { ExternalLink } from "../ExternalLink/ExternalLink.js";
const BOX = "relative flex h-full min-w-0 flex-col items-start gap-8 rounded-8";
const BESIDE = "phone:flex-row phone:gap-12";
const OUTLINED = "box-border min-h-64 border border-border-subtle p-12 phone:p-16";
const FILLED = "box-border min-h-64 bg-surface-card p-12 phone:p-16";
const PRESSABLE = "transition-colors duration-hover ease-out hover:border-accent-text-small hover:bg-surface-card active:border-text-primary active:bg-surface-card";
const TITLE = {
    default: { preset: "lead" },
    mono: { preset: "regular", fontVariant: "mono", weight: "semibold" },
    italic: { preset: "body", italic: true },
    large: { preset: "jobTitle", weight: "semibold" },
};
export function Card({ title, href, external = false, variant = "outlined", icon, line, meta, tag, links, titleStyle = "default", titleAs = "p", iconPlacement = "top", }) {
    const outlined = variant === "outlined";
    const flat = variant === "flat";
    const flatTitle = flat && titleStyle === "default" ? { preset: "body" } : TITLE[titleStyle];
    const mark = external ? _jsx("span", { "aria-hidden": "true", className: "font-mono text-regular", children: " \u2197" }) : null;
    const newTab = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return (_jsxs("div", { className: [BOX, outlined ? OUTLINED : flat ? "py-12" : FILLED, outlined && href ? PRESSABLE : "", iconPlacement === "beside" ? BESIDE : ""].filter(Boolean).join(" "), children: [icon ? (_jsx("span", { "aria-hidden": "true", className: "flex h-24 items-center text-text-secondary", children: icon })) : null, _jsxs("div", { className: "flex min-w-0 max-w-full flex-col items-start gap-8", children: [_jsx("span", { className: "min-w-0 max-w-full wrap-anywhere", children: _jsx(Typography, { ...flatTitle, as: titleAs, children: href ? (_jsxs("a", { href: href, ...newTab, className: `card-link text-text-primary ${flat ? "underline active:bg-surface-card" : "no-underline"}`, children: [title, mark] })) : (title) }) }), line ? _jsx(Typography, { preset: "body", tone: "secondary", children: line }) : null, tag ? (_jsx(Typography, { preset: "small", fontVariant: "mono", tone: "accent", weight: "semibold", as: "span", children: tag })) : null, meta ? (_jsx(Typography, { preset: "small", fontVariant: "mono", tone: "secondary", as: "span", children: meta })) : null, links?.length ? (_jsx("span", { className: "relative z-10 flex flex-wrap gap-x-20 font-mono text-small", children: links.map((l) => l.external ? (_jsx(ExternalLink, { href: l.href, className: "inline-flex min-h-44 items-center", children: `${l.label} ↗` }, l.href)) : (_jsx("a", { href: l.href, className: "inline-flex min-h-44 items-center", children: l.label }, l.href))) })) : null] })] }));
}
//# sourceMappingURL=Card.js.map