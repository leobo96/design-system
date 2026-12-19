import { type ReactNode } from 'react'

export type Lang = 'en' | 'it'

export type FooterProps = {
  lang: Lang
  t: (lang: Lang) => Record<string, string>
  Ast: () => ReactNode
  siteName: string
  sourceUrl: string
}

// Abstract site footer. All wiki-specific data (translations, Ast logo, site
// name, source URL) is injected via props so this file imports nothing from
// outside the design system.
export function Footer({ lang, t, Ast, siteName, sourceUrl }: FooterProps) {
  const s = t(lang)
  return (
    <footer className="flex flex-wrap gap-x-32 gap-y-8 border-t border-border-subtle px-16 py-24 font-mono text-13 text-text-secondary">
      <span>
        {siteName}<Ast /> — {s.by}
      </span>
      <span>
        <a href={sourceUrl} target="_blank" rel="noreferrer">
          source
        </a>{' '}
        · MIT
      </span>
      <span>{s.container}</span>
    </footer>
  )
}
