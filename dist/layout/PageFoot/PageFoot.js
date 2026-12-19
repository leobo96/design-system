import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Page footer for doc pages: last-updated, edit link, colophon.
// i18n `t` and the edit href are injected by the caller (DocsPageLayout),
// so this file has no wiki-specific deps.
import { ExternalLink } from '../../components/ExternalLink/ExternalLink';
import { Icon } from '../../components/Icon/Icon';
import { PageFooter } from '../../components/PageFooter/PageFooter';
export function PageFoot({ lang, t, updated, editHref, tracked = true }) {
    const s = t(lang);
    return (_jsxs(PageFooter, { children: [_jsx("span", { children: tracked ? (updated ? `${s.lastUpdated}: ${updated}` : s.notTracked) : null }), editHref ? (_jsx("span", { className: "inline-flex min-h-44 items-center", children: _jsxs(ExternalLink, { href: editHref, children: [s.editPage, " \u2197 ", _jsx(Icon, { id: "external" })] }) })) : null] }));
}
//# sourceMappingURL=PageFoot.js.map