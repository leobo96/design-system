import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Page footer: signature + contacts + colophon, aligned to the reading column
// (not centred). Desktop: hairline + colophon on the page surface — no slab,
// no signature fragment, contacts stay in the rail's Elsewhere. At <=1024px
// the slab returns with the full LB signature above the contacts. Sits above
// the fixed rail, whose height reserves the footer (z-60).
// All data is injected via props; no import from outside the design system.
import { cx } from "tailwind-variants/lite";
import { ExternalLink } from "../../components/ExternalLink/ExternalLink.js";
import { MilanTime } from "../../components/MilanTime/MilanTime.js";
import { SignatureRule } from "../../components/SignatureRule/SignatureRule.js";
import { Typography } from "../../components/Typography/Typography.js";
export function Colophon({ signature, aboutLinks, footerColophon, }) {
    return (_jsx("footer", { className: "relative z-footer", children: _jsx("div", { className: "border-t border-border-subtle bg-surface-page max-rail:border-border-on-dark max-rail:bg-surface-dark max-rail**:focus-visible:outline-focus-ring-on-dark rail:dark:border-border-on-dark-strong rail:dark:bg-surface-dark print:bg-transparent", children: _jsx("div", { className: "py-16 max-rail:pt-28 max-rail:pb-32", children: _jsx("div", { className: "mx-auto grid max-w-size-page-max grid-cols-page justify-center gap-page-gap px-28 max-rail:block max-rail:max-w-size-page-bar-max max-phone:max-w-size-page-phone-max max-phone:px-20 rail-compact:px-24 print:block", children: _jsxs("div", { className: "col-start-1 min-w-size-0", children: [_jsxs("p", { className: "mb-12 flex flex-col items-start rail:hidden print:flex", "aria-hidden": "true", children: [_jsx(Typography, { preset: "sectionHeading", as: "span", children: signature.mark }), _jsx("span", { className: "mt-8", children: _jsx(SignatureRule, {}) }), _jsx("span", { className: "mt-4", children: _jsx(Typography, { preset: "body", italic: true, as: "span", children: signature.note }) })] }), _jsx("nav", { className: cx("hidden max-rail:flex flex-wrap gap-x-28 gap-y-4 max-phone:gap-x-16 print:flex"), "aria-label": "Elsewhere", children: aboutLinks.map((link) => (_jsxs(ExternalLink, { href: link.href, className: "inline-flex min-h-size-44 items-center text-accent-on-dark decoration-accent-on-dark hover:text-text-on-dark max-phone:whitespace-nowrap", children: [_jsx(Typography, { preset: "small", as: "span", children: link.label }), _jsx(Typography, { preset: "body", fontVariant: "mono", as: "span", "aria-hidden": "true", children: "\u2197" })] }))) }), _jsxs("p", { className: "max-rail:mt-8", children: [_jsx(Typography, { preset: "regular", as: "span", children: footerColophon }), _jsx(MilanTime, { place: "footer" })] })] }) }) }) }) }));
}
//# sourceMappingURL=Colophon.js.map