// Page footer for doc pages: last-updated, edit link, colophon.
// i18n `t` and the edit href are injected by the caller (DocsPageLayout),
// so this file has no wiki-specific deps.
import { ExternalLink } from '../../components/ExternalLink/ExternalLink'
import { Icon } from '../../components/Icon/Icon'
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
  return (
    <PageFooter>
      <span>{tracked ? (updated ? `${s.lastUpdated}: ${updated}` : s.notTracked) : null}</span>
      {editHref ? (
        <span className="inline-flex min-h-44 items-center">
          <ExternalLink href={editHref}>
            {s.editPage} ↗ <Icon id="external" />
          </ExternalLink>
        </span>
      ) : null}
    </PageFooter>
  )
}
