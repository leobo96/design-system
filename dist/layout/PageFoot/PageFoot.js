import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Page footer for doc pages: last-updated, edit link, colophon.
// i18n `t` and the edit href are injected by the caller (DocsPageLayout),
// so this file has no wiki-specific deps.
import { ExternalLink } from '../../components/ExternalLink/ExternalLink.js';
import { Icon } from '../../components/Icon/Icon.js';
import { PageFooter } from '../../components/PageFooter/PageFooter.js';
import { Typography } from '../../components/Typography/Typography.js';
export function PageFoot({ lang, t, updated, editHref, tracked = true }) {
    const s = t(lang);
    return (_jsxs(PageFooter, { children: [_jsx(Typography, { preset: "small", fontVariant: "mono", tone: "inherit", as: "span", children: tracked ? (updated ? `${s.lastUpdated}: ${updated}` : s.notTracked) : null }), editHref ? (_jsx("span", { className: "inline-flex min-h-44 items-center", children: _jsx(ExternalLink, { href: editHref, className: "text-accent-text-small", children: _jsxs(Typography, { preset: "small", fontVariant: "mono", tone: "inherit", as: "span", children: [s.editPage, " \u2197 ", _jsx(Icon, { id: "external" })] }) }) })) : null] }));
}
//# sourceMappingURL=PageFoot.js.map