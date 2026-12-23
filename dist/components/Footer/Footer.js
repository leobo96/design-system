import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Abstract site footer. All wiki-specific data (translations, Ast logo, site
// name, source URL) is injected via props so this file imports nothing from
// outside the design system.
export function Footer({ lang, t, Ast, siteName, sourceUrl }) {
    const s = t(lang);
    return (_jsxs("footer", { className: "flex flex-wrap gap-x-32 gap-y-8 border-t border-border-subtle px-16 py-24 font-mono text-13 text-text-secondary", children: [_jsxs("span", { children: [siteName, _jsx(Ast, {}), " \u2014 ", s.by] }), _jsxs("span", { children: [_jsx("a", { href: sourceUrl, target: "_blank", rel: "noreferrer", children: "source" }), ' ', "\u00B7 MIT"] }), _jsx("span", { children: s.container })] }));
}
//# sourceMappingURL=Footer.js.map