import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Docs page layout: abstract shell for documentation pages.
// i18n `t`, `basePath`, `prevNext`, and `editBase` are injected via props,
// so this file imports nothing from outside the design system.
import { useRef } from 'react';
import { Breadcrumb } from '../../components/Breadcrumb/Breadcrumb.js';
import { OnThisPage } from '../../components/OnThisPage/OnThisPage.js';
import { PrevNext } from '../../components/PrevNext/PrevNext.js';
import { Sidebar } from '../Sidebar/Sidebar.js';
import { Chip } from '../../components/Chip/Chip.js';
import { Typography } from '../../components/Typography/Typography.js';
import { labelOf, hrefFor } from './docsSidebar.js';
import { PageFoot } from '../PageFoot/PageFoot.js';
const GROUP_LABEL = {
    overview: 'groupOverview',
    'get-started': 'groupGetStarted',
    guides: 'groupGuides',
    concepts: 'groupConcepts',
    reference: 'groupReference',
    agents: 'groupAgents',
    toolkit: 'groupToolkit',
    resources: 'groupResources',
};
export function DocsPageLayout({ lang, t, basePath, prevNext, sidebar, href, crumbs, type, guide, title, mono, updated, edit, editBase, tracked, headings, children, }) {
    const s = t(lang);
    const groups = sidebar.groups.map((g) => ({
        id: g.id,
        title: s[GROUP_LABEL[g.id]],
        items: g.items.map((i) => ({ label: labelOf(t, lang, i), href: hrefFor(basePath, lang, i.href), mono: i.mono })),
    }));
    const current = hrefFor(basePath, lang, href);
    const link = (i) => (i ? { label: labelOf(t, lang, i), href: hrefFor(basePath, lang, i.href), mono: i.mono } : null);
    const resolvedCrumbs = crumbs.map((c) => ({ ...c, href: c.href ? hrefFor(basePath, lang, c.href) : undefined }));
    const drawer = useRef(null);
    const { prev, next } = prevNext(sidebar.groups, href);
    const editHref = editBase && edit ? `${editBase}${edit}` : undefined;
    return (_jsxs("div", { className: "mx-auto flex w-full max-w-[1152px] gap-32 px-16", children: [_jsx("aside", { className: "hidden w-[256px] shrink-0 wide:block", children: _jsx("div", { className: "sticky top-[56px] max-h-screen overflow-y-auto py-24", children: _jsx(Sidebar, { label: s.sections, groups: groups, current: current }) }) }), _jsxs("div", { className: "flex min-w-0 flex-1 flex-col gap-24 max-phone:gap-12 py-24", children: [_jsx("div", { className: "flex items-center justify-between gap-16 wide:hidden", children: _jsx("button", { type: "button", onClick: () => drawer.current?.showModal(), className: "min-h-44 rounded-2 border border-border-subtle bg-transparent px-12", children: _jsx(Typography, { preset: "small", fontVariant: "mono", as: "span", children: s.sections }) }) }), _jsxs("dialog", { ref: drawer, "aria-label": s.sections, className: "m-0 h-screen max-h-screen w-[256px] max-w-full overflow-y-auto border-0 border-r border-border-subtle bg-surface-page p-16 text-text-primary backdrop:bg-surface-dark/60", onClick: (e) => {
                            if (e.target === drawer.current)
                                drawer.current?.close();
                        }, children: [_jsx("button", { type: "button", onClick: () => drawer.current?.close(), className: "mb-16 min-h-44 rounded-2 border border-border-subtle bg-transparent px-12", children: _jsx(Typography, { preset: "small", fontVariant: "mono", as: "span", children: s.closeSections }) }), _jsx(Sidebar, { label: s.sections, groups: groups, current: current })] }), _jsx(Breadcrumb, { label: s.breadcrumb, crumbs: resolvedCrumbs }), _jsxs("header", { className: "flex flex-col gap-12", children: [_jsx("span", { className: `flex items-center gap-8`, children: _jsx(Chip, { variant: guide ? 'guide' : 'default', children: type }) }), _jsx(Typography, { preset: "sectionHeading", weight: "semibold", as: "h1", id: "page-title", tabIndex: -1, children: title })] }), _jsx("div", { className: "wide:hidden", children: _jsx(OnThisPage, { label: s.onThisPage, headings: headings, variant: "dropdown" }) }), _jsx("article", { className: "flex min-w-0 flex-col gap-32", children: children }), _jsx(PageFoot, { lang: lang, t: t, updated: updated, editHref: editHref, tracked: tracked }), _jsx(PrevNext, { label: `${s.previous} / ${s.next}`, previousText: s.previous, nextText: s.next, prev: link(prev), next: link(next) })] }), headings.length > 1 ? (_jsx("div", { className: "hidden w-[192px] shrink-0 wide:block", children: _jsx("div", { className: "sticky top-[56px] py-24", children: _jsx(OnThisPage, { label: s.onThisPage, headings: headings, variant: "rail" }) }) })) : null] }));
}
//# sourceMappingURL=DocsPageLayout.js.map