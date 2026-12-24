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
import { Typography } from '../../components/Typography/Typography.js';
import { labelOf, hrefFor } from './docsSidebar.js';
import { PageFoot } from '../PageFoot/PageFoot.js';
const GROUP_LABEL = {
    overview: 'groupOverview',
    plugins: 'navPlugins',
    'get-started': 'groupGetStarted',
    guides: 'groupGuides',
    concepts: 'groupConcepts',
    reference: 'groupReference',
    agents: 'groupAgents',
    toolkit: 'groupToolkit',
    resources: 'groupResources',
};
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
    const toGroup = (g) => ({
        id: g.id,
        title: s[GROUP_LABEL[g.id]],
        items: g.items.map((i) => ({
            label: labelOf(t, lang, i),
            href: hrefFor(basePath, lang, i.href),
            mono: i.mono,
            sections: i.sections?.map(toGroup),
        })),
    });
    const groups = sidebar.groups.map(toGroup);
    const current = hrefFor(basePath, lang, href);
    const link = (i) => (i ? { label: labelOf(t, lang, i), href: hrefFor(basePath, lang, i.href), mono: i.mono } : null);
    const resolvedCrumbs = crumbs.map((c) => ({ ...c, href: c.href ? hrefFor(basePath, lang, c.href) : undefined }));
    const drawer = useRef(null);
    // Page loads reset the sidebar's own scroll: bring the current row into view.
    const scroller = useRef(null);
    useEffect(() => showCurrent(scroller.current), [current]);
    const { prev, next } = prevNext(sidebar.groups, href);
    const editHref = editBase && edit ? `${editBase}${edit}` : undefined;
    return (_jsxs("div", { className: "mx-auto flex w-full max-w-page gap-32 px-32 max-phone:px-16 tiny:px-8", children: [_jsx("aside", { className: "hidden w-sidebar shrink-0 wide:block", children: _jsx("div", { ref: scroller, className: "sticky top-header max-h-under-header overflow-y-auto pt-24 pb-64", children: _jsx(Sidebar, { label: s.sections, groups: groups, current: current }) }) }), _jsxs("div", { className: "mx-auto flex w-full min-w-0 max-w-measure flex-1 flex-col gap-40 max-phone:gap-24 py-40 wide:mx-0 wide:max-w-none wide:pt-12", children: [_jsx("div", { className: "flex items-center justify-between gap-16 wide:hidden", children: _jsx("button", { type: "button", onClick: () => {
                                drawer.current?.showModal();
                                showCurrent(drawer.current);
                            }, className: "min-h-44 rounded-8 border border-border-subtle bg-transparent px-12", children: _jsx(Typography, { preset: "small", fontVariant: "mono", as: "span", children: s.sections }) }) }), _jsxs("dialog", { ref: drawer, "aria-label": s.sections, className: "m-0 h-screen max-h-screen w-sidebar max-w-full overflow-y-auto border-0 border-r border-border-subtle bg-surface-page p-16 text-text-primary backdrop:bg-surface-dark/60", onClick: (e) => {
                            if (e.target === drawer.current)
                                drawer.current?.close();
                        }, children: [_jsx("button", { type: "button", onClick: () => drawer.current?.close(), className: "mb-16 min-h-44 rounded-8 border border-border-subtle bg-transparent px-12", children: _jsx(Typography, { preset: "small", fontVariant: "mono", as: "span", children: s.closeSections }) }), _jsx(Sidebar, { label: s.sections, groups: groups, current: current })] }), _jsx(Breadcrumb, { label: s.breadcrumb, crumbs: resolvedCrumbs }), _jsxs("header", { className: "flex flex-col gap-12", children: [title.toLowerCase().startsWith(type.toLowerCase()) ? null : (_jsx("span", { className: "text-accent-text-small", children: _jsx(Typography, { preset: "small", fontVariant: "mono", tone: "inherit", uppercase: true, spaced: true, as: "span", children: type }) })), _jsx(Typography, { preset: "sectionHeading", weight: "semibold", as: "h1", id: "page-title", tabIndex: -1, children: title })] }), headings.length > 1 ? (_jsx("div", { className: "mb-12 w-full max-w-measure wide:hidden", children: _jsx(OnThisPage, { label: s.onThisPage, headings: headings, variant: "dropdown" }) })) : null, _jsx("article", { className: "flex w-full min-w-0 max-w-measure flex-col gap-72 max-phone:gap-56", children: children }), _jsx(PageFoot, { lang: lang, t: t, updated: updated, editHref: editHref, tracked: tracked }), _jsx(PrevNext, { label: `${s.previous} / ${s.next}`, previousText: s.previous, nextText: s.next, prev: link(prev), next: link(next) })] }), _jsx("div", { "data-docs-rail": true, className: "hidden w-toc shrink-0 wide:block", children: _jsxs("div", { className: "sticky top-header flex max-h-under-header flex-col gap-24 overflow-y-auto pt-24 pb-64", children: [_jsx(OnThisPage, { label: s.onThisPage, headings: headings, variant: "rail" }), editHref ? (_jsx(ExternalLink, { className: "inline-flex min-h-44 items-center", href: editHref, children: _jsxs(Typography, { preset: "small", fontVariant: "mono", as: "span", children: [s.editPage, " \u2197"] }) })) : null] }) })] }));
}
//# sourceMappingURL=DocsPageLayout.js.map