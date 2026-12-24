// Page footer for doc pages: last-updated, edit link, colophon.
// i18n `t` and the edit href are injected by the caller (DocsPageLayout),
// so this file has no wiki-specific deps.
import { ExternalLink } from '../../components/ExternalLink/ExternalLink'
import { PageFooter } from '../../components/PageFooter/PageFooter'

export type PageFootProps<T extends string = string> = {
  lang: T
  t: (lang: T) => Record<string, string>
  updated?: string | null
  editHref?: string // full URL for the edit link
  tracked?: boolean
}

export function PageFoot<T extends string = string>({ lang, t, updated, editHref, tracked = true }: PageFootProps<T>) {
  const s = t(lang)
  const date = tracked && updated ? `${s.lastUpdated}: ${updated}` : null
  if (!date && !editHref) return null
  // On wide screens the edit link sits in the right column, so a footer
  // without a date has nothing left to show there.
  return (
    <div className={date ? undefined : 'wide:hidden'}>
      <PageFooter>
        <span>{date}</span>
        {editHref ? (
          <span className="wide:hidden">
            <ExternalLink className="inline-flex min-h-44 items-center" href={editHref}>
              {s.editPage} ↗
            </ExternalLink>
          </span>
        ) : null}
      </PageFooter>
    </div>
  )
}
