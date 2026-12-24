import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Page footer: contacts and colophon under a hairline. No signature here: the
// page's one magenta mark lives at its top. All data is injected via props.
import { ExternalLink } from "../../components/ExternalLink/ExternalLink.js";
import { MilanTime } from "../../components/MilanTime/MilanTime.js";
export function Colophon({ aboutLinks, footerColophon }) {
    return (_jsx("footer", { className: "border-0 border-t border-solid border-border-subtle", children: _jsxs("div", { className: "mx-auto flex w-full max-w-page flex-col gap-8 px-48 py-32 font-mono text-small text-text-secondary max-phone:px-20", children: [_jsx("nav", { className: "flex flex-wrap gap-x-28 gap-y-4", "aria-label": "Elsewhere", children: aboutLinks.map((link) => (_jsxs(ExternalLink, { href: link.href, className: "inline-flex min-h-44 items-center gap-4", children: [_jsx("span", { children: link.label }), _jsx("span", { "aria-hidden": "true", children: "\u2197" })] }, link.href))) }), _jsxs("p", { children: [_jsx("span", { className: "font-serif italic", children: footerColophon }), " ", _jsx(MilanTime, { place: "footer" })] })] }) }));
}
//# sourceMappingURL=Colophon.js.map