import { Typography } from '../../components/Typography/Typography'

export type Lang = 'en' | 'it'

export type FooterProps = {
  lang: Lang
  t: (lang: Lang) => Record<string, string>
  siteName: string
  sourceUrl: string
  /** Inside a `LandingFrame`, whose column already sets the edges. */
  flush?: boolean
}

// Abstract site footer. All wiki-specific data (translations, Ast logo, site
// name, source URL) is injected via props so this file imports nothing from
// outside the design system.
export function Footer({ lang, t, siteName, sourceUrl, flush = false }: FooterProps) {
  const s = t(lang)
  return (
    <footer className="border-t border-border-subtle py-24">
      <div className={`mx-auto flex w-full max-w-page flex-wrap items-center gap-x-32 gap-y-8 ${flush ? '' : 'px-32 max-phone:px-20 tiny:px-8'}`}>
      <Typography preset="small" fontVariant="mono" as="span">
        {siteName}* — {s.by}
      </Typography>
      <Typography preset="small" fontVariant="mono" as="span">
        <a className="inline-flex min-h-44 items-center" href={sourceUrl} target="_blank" rel="noreferrer">
          {s.source} ↗
        </a>{' '}
        · MIT
      </Typography>
      <Typography preset="small" fontVariant="mono" as="span">{s.container}</Typography>
      </div>
    </footer>
  )
}