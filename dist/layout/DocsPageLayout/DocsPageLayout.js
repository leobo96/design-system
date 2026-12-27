import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Docs page layout: abstract shell for documentation pages.
// i18n `t`, `basePath`, `prevNext`, and `editBase` are injected via props,
// so this file imports nothing from outside the design system.
import { useEffect, useRef } from 'react';
import { ExternalLink } from '../../components/ExternalLink/ExternalLink.js';
import { Breadcrumb } from '../../components/Breadcrumb/Breadcrumb.js';
import { OnThisPage } from '../../components/OnThisPage/OnThisPage.js';
import { PrevNext } from '../../components/PrevNext/PrevNext.js';
import { Sidebar } from '../Sidebar/Sidebar.js';
import { Rail } from '../Rail/Rail.js';
import { useWikiChrome } from '../WikiLayout/chrome.js';
import { Typography } from '../../components/Typography/Typography.js';
import { labelOf, hrefFor, resolveGroups } from './docsSidebar.js';
import { PageFoot } from '../PageFoot/PageFoot.js';
/** Scrolls `box`, never the page, until its current row is in view. */
function showCurrent(box) {
    const row = box?.querySelector('[aria-current="page"]');
    if (!box || !row)
        return;
    const offset = row.getBoundingClientRect().top - box.getBoundingClientRect().top;
    if (offset < 0 || offset > box.clientHeight - 88)
        box.scrollTop += offset - box.clientHeight / 3;
}
export function DocsPageLayout({ lang, t, basePath, prevNext, sidebar, href, crumbs, type, title, mono, updated, edit, editBase, tracked, headings, children, }) {
    const s = t(lang);
    const groups = resolveGroups(t, lang, basePath, sidebar.groups);
    const chrome = useWikiChrome();
    const current = hrefFor(basePath, lang, href);
    const link = (i) => (i ? { label: labelOf(t, lang, i), href: hrefFor(basePath, lang, i.href), mono: i.mono } : null);
    // Every trail ends on the current page: a last crumb without a link already
    // names it, under whatever label.
    const linked = crumbs.map((c) => ({ ...c, href: c.href ? hrefFor(basePath, lang, c.href) : undefined }));
    const last = linked.at(-1);
    const trail = last && !last.href ? linked : [...linked, { title }];
    const scroller = useRef(null);
    useEffect(() => showCurrent(scroller.current?.closest('[data-rail-scroll]') ?? null), [current]);
    const { prev, next } = prevNext(sidebar.groups, href);
    const editHref = editBase && edit ? `${editBase}${edit}` : undefined;
    return (_jsxs("div", { className: "mx-auto flex w-full max-w-page gap-32 px-32 max-phone:px-20 tiny:px-8", children: [_jsx(Rail, { side: "left", labels: { aside: s.sidebar ?? 'Sidebar' }, head: chrome ? _jsxs("div", { className: "flex flex-col gap-12", children: [chrome.brand, _jsx("div", { className: "flex items-center gap-4", children: chrome.controls })] }) : null, children: _jsx("div", { ref: scroller, children: _jsx(Sidebar, { label: s.sections, groups: groups, current: current }) }) }), _jsxs("div", { className: "mx-auto flex w-full min-w-0 max-w-measure flex-1 flex-col gap-40 max-phone:gap-24 py-40 xwide:mx-0 xwide:max-w-none xwide:pt-44", children: [_jsx("div", { className: "hidden wide:block", children: _jsx(Breadcrumb, { label: s.breadcrumb, crumbs: trail }) }), _jsxs("header", { className: "flex flex-col gap-12", children: [title.toLowerCase().startsWith(type.toLowerCase()) ? null : (_jsx("span", { className: "text-accent-text-small wide:hidden", children: _jsx(Typography, { preset: "small", fontVariant: "mono", tone: "inherit", uppercase: true, spaced: true, as: "span", children: type }) })), _jsx(Typography, { preset: "sectionHeading", weight: "semibold", as: "h1", id: "page-title", tabIndex: -1, children: title })] }), headings.length > 1 ? (_jsx("div", { className: "mb-12 w-full max-w-measure xwide:hidden", children: _jsx(OnThisPage, { label: s.onThisPage, headings: headings, variant: "dropdown" }) })) : null, _jsx("article", { className: "flex w-full min-w-0 max-w-measure flex-col gap-72 max-phone:gap-56", children: children }), _jsx(PageFoot, { lang: lang, t: t, updated: updated, editHref: editHref, tracked: tracked }), _jsx(PrevNext, { label: `${s.previous} / ${s.next}`, previousText: s.previous, nextText: s.next, prev: link(prev), next: link(next) })] }), _jsx("div", { "data-docs-rail": true, className: "hidden w-toc shrink-0 xwide:block", children: _jsxs("div", { className: "sticky top-0 flex max-h-screen flex-col gap-24 overflow-y-auto pt-44 pb-64", children: [_jsx(OnThisPage, { label: s.onThisPage, headings: headings, variant: "rail" }), editHref ? (_jsx(ExternalLink, { className: "inline-flex min-h-44 items-center", href: editHref, children: _jsxs(Typography, { preset: "small", fontVariant: "mono", as: "span", children: [s.editPage, " \u2197"] }) })) : null] }) })] }));
}
//# sourceMappingURL=DocsPageLayout.js.map