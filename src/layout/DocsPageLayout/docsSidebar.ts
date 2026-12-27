import type { SidebarGroup } from '../Sidebar/Sidebar'
// Docs sidebar helpers: label resolution and href construction.
// Pure functions; i18n `t` and `basePath` are injected by the caller
// (DocsPageLayout receives them as props), so this file has no wiki deps.
export type NavItem = { title: string; key?: string; href: string; mono?: boolean; sections?: NavGroup[] }
export type NavGroup = { id: string; title: string; items: NavItem[] }

// Static labels carry an i18n key; page titles (skill names, concept titles) stay as they are.
export const labelOf = <T extends string>(t: (lang: T) => Record<string, string>, lang: T, item: NavItem) =>
  ((item.key && (t(lang) as any)[item.key]) as string) || item.title

export const hrefFor = <T extends string>(basePath: () => string, lang: T, href: string) =>
  `${basePath()}/${lang}/${href}`

const GROUP_LABEL: Record<string, string> = {
  overview: 'groupOverview',
  plugins: 'navPlugins',
  'get-started': 'groupGetStarted',
  guides: 'groupGuides',
  concepts: 'groupConcepts',
  reference: 'groupReference',
  agents: 'groupAgents',
  toolkit: 'groupToolkit',
  resources: 'groupResources',
}

/** The nav groups with titles translated and hrefs resolved, for the docs rail and the phone menu. */
export const resolveGroups = <T extends string>(t: (lang: T) => Record<string, string>, lang: T, basePath: () => string, groups: NavGroup[]): SidebarGroup[] =>
  groups.map((g) => ({
    id: g.id,
    title: t(lang)[GROUP_LABEL[g.id]!] as string,
    items: g.items.map((i) => ({
      label: labelOf(t, lang, i),
      href: hrefFor(basePath, lang, i.href),
      mono: i.mono,
      sections: i.sections ? resolveGroups(t, lang, basePath, i.sections) : undefined,
    })),
  }))
