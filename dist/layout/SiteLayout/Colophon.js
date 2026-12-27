import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Page footer: contacts and colophon under a hairline. No signature here: the
// page's one magenta mark lives at its top. All data is injected via props.
import { ProfileLinks } from "../../components/ProfileLinks/ProfileLinks.js";
import { MilanTime } from "../../components/MilanTime/MilanTime.js";
export function Colophon({ aboutLinks, footerColophon, linksLabel = "Elsewhere", city }) {
    return (_jsx("footer", { className: "border-0 border-t border-solid border-border-subtle", children: _jsxs("div", { className: "flex w-full flex-col gap-8 py-32 font-mono text-small text-text-secondary", children: [_jsx(ProfileLinks, { label: linksLabel, links: aboutLinks }), _jsxs("p", { children: [_jsx("span", { className: "font-serif italic", children: footerColophon }), " ", _jsx(MilanTime, { place: "footer", city: city })] })] }) }));
}
//# sourceMappingURL=Colophon.js.map