import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Typography } from "../Typography/Typography.js";
/**
 * Breadcrumb trail. Links are plain anchors with a 44px target; the last crumb
 * without an href is the current page. `label` is the nav's accessible name,
 * passed in already translated.
 */
export function Breadcrumb({ label, crumbs }) {
    return (_jsx("nav", { "aria-label": label, className: "text-text-secondary", children: _jsx("ol", { className: "flex flex-wrap items-center gap-x-8", children: crumbs.map((c, i) => (_jsxs("li", { className: "flex items-center gap-8", children: [c.href ? (_jsx("a", { href: c.href, className: "inline-flex min-h-44 items-center text-accent-text-small", children: _jsx(Typography, { preset: "small", fontVariant: "mono", tone: "inherit", as: "span", children: c.title }) })) : (_jsx(Typography, { preset: "small", fontVariant: "mono", tone: "inherit", as: "span", "aria-current": i === crumbs.length - 1 ? "page" : undefined, children: c.title })), i < crumbs.length - 1 ? (_jsx(Typography, { preset: "small", fontVariant: "mono", tone: "inherit", as: "span", "aria-hidden": "true", children: "/" })) : null] }, `${c.title}-${i}`))) }) }));
}
//# sourceMappingURL=Breadcrumb.js.map