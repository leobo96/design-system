import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Page footer for doc pages: last-updated, edit link, colophon.
// i18n `t` and the edit href are injected by the caller (DocsPageLayout),
// so this file has no wiki-specific deps.
import { ExternalLink } from '../../components/ExternalLink/ExternalLink.js';
import { PageFooter } from '../../components/PageFooter/PageFooter.js';
export function PageFoot({ lang, t, updated, editHref, tracked = true }) {
    const s = t(lang);
    const date = tracked && updated ? `${s.lastUpdated}: ${updated}` : null;
    if (!date && !editHref)
        return null;
    // On wide screens the edit link sits in the right column, so a footer
    // without a date has nothing left to show there.
    return (_jsx("div", { className: date ? undefined : 'wide:hidden', children: _jsxs(PageFooter, { children: [_jsx("span", { children: date }), editHref ? (_jsx("span", { className: "wide:hidden", children: _jsxs(ExternalLink, { className: "inline-flex min-h-44 items-center", href: editHref, children: [s.editPage, " \u2197"] }) })) : null] }) }));
}
//# sourceMappingURL=PageFoot.js.map