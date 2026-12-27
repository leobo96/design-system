// Static labels carry an i18n key; page titles (skill names, concept titles) stay as they are.
export const labelOf = (t, lang, item) => (item.key && t(lang)[item.key]) || item.title;
export const hrefFor = (basePath, lang, href) => `${basePath()}/${lang}/${href}`;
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
/** The nav groups with titles translated and hrefs resolved, for the docs rail and the phone menu. */
export const resolveGroups = (t, lang, basePath, groups) => groups.map((g) => ({
    id: g.id,
    title: t(lang)[GROUP_LABEL[g.id]],
    items: g.items.map((i) => ({
        label: labelOf(t, lang, i),
        href: hrefFor(basePath, lang, i.href),
        mono: i.mono,
        sections: i.sections ? resolveGroups(t, lang, basePath, i.sections) : undefined,
    })),
}));
//# sourceMappingURL=docsSidebar.js.map