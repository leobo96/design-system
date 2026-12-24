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
