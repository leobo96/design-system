// Docs page layout: abstract shell for documentation pages.
// i18n `t`, `basePath`, `prevNext`, and `editBase` are injected via props,
// so this file imports nothing from outside the design system.
import { useEffect, useRef, type ReactNode } from 'react'
import { ExternalLink } from '../../components/ExternalLink/ExternalLink'
import { Breadcrumb, type Crumb } from '../../components/Breadcrumb/Breadcrumb'
import { OnThisPage, type Heading } from '../../components/OnThisPage/OnThisPage'
import { PrevNext } from '../../components/PrevNext/PrevNext'
import { Sidebar, type SidebarGroup } from '../Sidebar/Sidebar'
import { Typography } from '../../components/Typography/Typography'
import { labelOf, hrefFor, type NavGroup, type NavItem } from './docsSidebar'
import { PageFoot } from '../PageFoot/PageFoot'

export type Lang = 'en' | 'it'

export type DocsPageLayoutProps = {
  lang: Lang
  t: (lang: Lang) => Record<string, string>
  basePath: () => string
  prevNext: (groups: NavGroup[], href: string) => { prev: NavItem | null; next: NavItem | null }
  sidebar: { groups: NavGroup[] }
  href: string // language-relative href of this page, e.g. plugins/qa/
  crumbs: Crumb[]
  type: string // chip text
  where: Array<[string, string]>
  title: string
  mono?: boolean
  updated?: string | null
  edit?: string // path appended to editBase
  editBase?: string // base URL prepended to edit
  tracked?: boolean
  headings: Heading[]
  children: ReactNode
}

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

/** Scrolls `box`, never the page, until its current row is in view. */
function showCurrent(box: HTMLElement | null) {
  const row = box?.querySelector('[aria-current="page"]')
  if (!box || !row) return
  const offset = row.getBoundingClientRect().top - box.getBoundingClientRect().top
  if (offset < 0 || offset > box.clientHeight - 88) box.scrollTop += offset - box.clientHeight / 3
}

export function DocsPageLayout({
  lang,
  t,
  basePath,
  prevNext,
  sidebar,
  href,
  crumbs,
  type,
  title,
  mono,
  updated,
  edit,
  editBase,
  tracked,
  headings,
  children,
}: DocsPageLayoutProps) {
  const s = t(lang)
  const toGroup = (g: NavGroup): SidebarGroup => ({
    id: g.id,
    title: s[GROUP_LABEL[g.id]] as string,
    items: g.items.map((i) => ({
      label: labelOf(t, lang, i),
      href: hrefFor(basePath, lang, i.href),
      mono: i.mono,
      sections: i.sections?.map(toGroup),
    })),
  })
  const groups = sidebar.groups.map(toGroup)
  const current = hrefFor(basePath, lang, href)
  const link = (i: NavItem | null) => (i ? { label: labelOf(t, lang, i), href: hrefFor(basePath, lang, i.href), mono: i.mono } : null)
  const resolvedCrumbs = crumbs.map((c) => ({ ...c, href: c.href ? hrefFor(basePath, lang, c.href) : undefined }))
  const drawer = useRef<HTMLDialogElement>(null)
  // Page loads reset the sidebar's own scroll: bring the current row into view.
  const scroller = useRef<HTMLDivElement>(null)
  useEffect(() => showCurrent(scroller.current), [current])
  const { prev, next } = prevNext(sidebar.groups, href)
  const editHref = editBase && edit ? `${editBase}${edit}` : undefined
  return (
    <div className="mx-auto flex w-full max-w-page gap-32 px-32 max-phone:px-16 tiny:px-8">
      <aside className="hidden w-sidebar shrink-0 wide:block">
        <div ref={scroller} className="sticky top-header max-h-under-header overflow-y-auto pt-24 pb-64">
          <Sidebar label={s.sections} groups={groups} current={current} />
        </div>
      </aside>
      <div className="mx-auto flex w-full min-w-0 max-w-measure flex-1 flex-col gap-40 max-phone:gap-24 py-40 wide:mx-0 wide:max-w-none wide:pt-12">
        <div className="flex items-center justify-between gap-16 wide:hidden">
          <button
            type="button"
            onClick={() => {
              drawer.current?.showModal()
              showCurrent(drawer.current)
            }}
            className="min-h-44 rounded-8 border border-border-subtle bg-transparent px-12"
          >
            <Typography preset="small" fontVariant="mono" as="span">
              {s.sections}
            </Typography>
          </button>
        </div>
        <dialog
          ref={drawer}
          aria-label={s.sections}
          className="m-0 h-screen max-h-screen w-sidebar max-w-full overflow-y-auto border-0 border-r border-border-subtle bg-surface-page p-16 text-text-primary backdrop:bg-surface-dark/60"
          onClick={(e) => {
            if (e.target === drawer.current) drawer.current?.close()
          }}
        >
          <button
            type="button"
            onClick={() => drawer.current?.close()}
            className="mb-16 min-h-44 rounded-8 border border-border-subtle bg-transparent px-12"
          >
            <Typography preset="small" fontVariant="mono" as="span">
              {s.closeSections}
            </Typography>
          </button>
          <Sidebar label={s.sections} groups={groups} current={current} />
        </dialog>
        <Breadcrumb label={s.breadcrumb} crumbs={resolvedCrumbs} />
        <header className="flex flex-col gap-12">
          {/* No eyebrow that only repeats the title. */}
          {title.toLowerCase().startsWith(type.toLowerCase()) ? null : (
            <span className="text-accent-text-small">
              <Typography preset="small" fontVariant="mono" tone="inherit" uppercase spaced as="span">
                {type}
              </Typography>
            </span>
          )}
          <Typography preset="sectionHeading" weight="semibold" as="h1" id="page-title" tabIndex={-1}>
            {title}
          </Typography>
        </header>
        {headings.length > 1 ? (
          <div className="mb-12 w-full max-w-measure wide:hidden">
            <OnThisPage label={s.onThisPage} headings={headings} variant="dropdown" />
          </div>
        ) : null}
        <article className="flex w-full min-w-0 max-w-measure flex-col gap-72 max-phone:gap-56">{children}</article>
        <PageFoot lang={lang} t={t} updated={updated} editHref={editHref} tracked={tracked} />
        <PrevNext label={`${s.previous} / ${s.next}`} previousText={s.previous} nextText={s.next} prev={link(prev)} next={link(next)} />
      </div>
      {/* Always reserved, so the article keeps its width from page to page. */}
      <div data-docs-rail className="hidden w-toc shrink-0 wide:block">
        <div className="sticky top-header flex max-h-under-header flex-col gap-24 overflow-y-auto pt-24 pb-64">
          <OnThisPage label={s.onThisPage} headings={headings} variant="rail" />
          {editHref ? (
            <ExternalLink className="inline-flex min-h-44 items-center" href={editHref}>
              <Typography preset="small" fontVariant="mono" as="span">{s.editPage} ↗</Typography>
            </ExternalLink>
          ) : null}
        </div>
      </div>
    </div>
  )
}