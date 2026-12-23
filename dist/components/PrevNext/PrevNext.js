import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Typography } from "../Typography/Typography.js";
/**
 * Previous / next page links at the foot of a docs page. Renders nothing when
 * both are missing. Texts (`label`, `previousText`, `nextText`) come in already
 * translated; hrefs come in already resolved.
 */
export function PrevNext({ label, previousText, nextText, prev, next, }) {
    if (!prev && !next)
        return null;
    return (_jsxs("nav", { "aria-label": label, className: "flex flex-wrap justify-between gap-16 border-t border-border-subtle pt-24", children: [prev ? (_jsxs("a", { href: prev.href, rel: "prev", className: "flex min-h-44 flex-col text-accent-text-small no-underline", children: [_jsx("span", { className: "text-small tracking-40", children: _jsxs(Typography, { preset: "small", fontVariant: "mono", tone: "secondary", as: "span", children: ["\u2190 ", previousText] }) }), _jsx(Typography, { preset: "regular", fontVariant: prev.mono ? "mono" : "inherit", tone: "inherit", as: "span", children: prev.label })] })) : (_jsx("span", {})), next ? (_jsxs("a", { href: next.href, rel: "next", className: "flex min-h-44 flex-col items-end text-right text-accent-text-small no-underline", children: [_jsx("span", { className: "text-small tracking-40", children: _jsxs(Typography, { preset: "small", fontVariant: "mono", tone: "secondary", as: "span", children: [nextText, " \u2192"] }) }), _jsx(Typography, { preset: "regular", fontVariant: next.mono ? "mono" : "inherit", tone: "inherit", as: "span", children: next.label })] })) : null] }));
}
//# sourceMappingURL=PrevNext.js.map