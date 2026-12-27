import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Typography } from '../../components/Typography/Typography.js';
// Abstract site footer. All wiki-specific data (translations, Ast logo, site
// name, source URL) is injected via props so this file imports nothing from
// outside the design system.
export function Footer({ lang, t, siteName, sourceUrl, flush = false }) {
    const s = t(lang);
    return (_jsx("footer", { className: "border-t border-border-subtle py-24", children: _jsxs("div", { className: `mx-auto flex w-full max-w-page flex-wrap items-center gap-x-32 gap-y-8 ${flush ? '' : 'px-32 max-phone:px-20 tiny:px-8'}`, children: [_jsxs(Typography, { preset: "small", fontVariant: "mono", as: "span", children: [siteName, "* \u2014 ", s.by] }), _jsxs(Typography, { preset: "small", fontVariant: "mono", as: "span", children: [_jsxs("a", { className: "inline-flex min-h-44 items-center", href: sourceUrl, target: "_blank", rel: "noreferrer", children: [s.source, " \u2197"] }), ' ', "\u00B7 MIT"] }), _jsx(Typography, { preset: "small", fontVariant: "mono", as: "span", children: s.container })] }) }));
}
//# sourceMappingURL=Footer.js.map