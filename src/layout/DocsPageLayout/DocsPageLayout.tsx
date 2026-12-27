// Docs page layout: abstract shell for documentation pages.
// i18n `t`, `basePath`, `prevNext`, and `editBase` are injected via props,
// so this file imports nothing from outside the design system.
import { useEffect, useRef, type ReactNode } from 'react'
import { ExternalLink } from '../../components/ExternalLink/ExternalLink'
import { Breadcrumb, type Crumb } from '../../components/Breadcrumb/Breadcrumb'
import { OnThisPage, type Heading } from '../../components/OnThisPage/OnThisPage'
import { PrevNext } from '../../components/PrevNext/PrevNext'
import { Sidebar } from '../Sidebar/Sidebar'
import { Rail } from '../Rail/Rail'
import { useWikiChrome } from '../WikiLayout/chrome'
import { Typography } from '../../components/Typography/Typography'
import { labelOf, hrefFor, resolveGroups, type NavGroup, type NavItem } from './docsSidebar'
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
  const groups = resolveGroups(t, lang, basePath, sidebar.groups)
  const chrome = useWikiChrome()
  const current = hrefFor(basePath, lang, href)
  const link = (i: NavItem | null) => (i ? { label: labelOf(t, lang, i), href: hrefFor(basePath, lang, i.href), mono: i.mono } : null)
  // Every trail ends on the current page: a last crumb without a link already
  // names it, under whatever label.
  const linked = crumbs.map((c) => ({ ...c, href: c.href ? hrefFor(basePath, lang, c.href) : undefined }))
  const last = linked.at(-1)
  const trail = last && !last.href ? linked : [...linked, { title }]
  const scroller = useRef<HTMLDivElement>(null)
  useEffect(() => showCurrent(scroller.current?.closest<HTMLElement>('[data-rail-scroll]') ?? null), [current])
  const { prev, next } = prevNext(sidebar.groups, href)
  const editHref = editBase && edit ? `${editBase}${edit}` : undefined
  return (
    <div className="mx-auto flex w-full max-w-page gap-32 px-32 max-phone:px-20 tiny:px-8">
      <Rail side="left" labels={{ aside: s.sidebar ?? 'Sidebar' }} head={chrome ? <div className="flex flex-col gap-12">{chrome.brand}<div className="flex items-center gap-4">{chrome.controls}</div></div> : null}>
        <div ref={scroller}>
          <Sidebar label={s.sections} groups={groups} current={current} />
        </div>
      </Rail>
      <div className="mx-auto flex w-full min-w-0 max-w-measure flex-1 flex-col gap-40 max-phone:gap-24 py-40 xwide:mx-0 xwide:max-w-none xwide:pt-44">
        <div className="hidden wide:block">
          <Breadcrumb label={s.breadcrumb} crumbs={trail} />
        </div>
        <header className="flex flex-col gap-12">
          {/* No eyebrow that only repeats the title. */}
          {title.toLowerCase().startsWith(type.toLowerCase()) ? null : (
            <span className="text-accent-text-small wide:hidden">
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
          <div className="mb-12 w-full max-w-measure xwide:hidden">
            <OnThisPage label={s.onThisPage} headings={headings} variant="dropdown" />
          </div>
        ) : null}
        <article className="flex w-full min-w-0 max-w-measure flex-col gap-72 max-phone:gap-56">{children}</article>
        <PageFoot lang={lang} t={t} updated={updated} editHref={editHref} tracked={tracked} />
        <PrevNext label={`${s.previous} / ${s.next}`} previousText={s.previous} nextText={s.next} prev={link(prev)} next={link(next)} />
      </div>
      {/* Always reserved, so the article keeps its width from page to page. */}
      <div data-docs-rail className="hidden w-toc shrink-0 xwide:block">
        <div className="sticky top-0 flex max-h-screen flex-col gap-24 overflow-y-auto pt-44 pb-64">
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