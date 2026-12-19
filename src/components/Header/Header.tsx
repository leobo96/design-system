// Event name used by Header to open the Palette and by Palette to listen for it.
export const OPEN_EVENT = 'wiki:open-palette'

import { Link } from '@tanstack/react-router'
import { ThemeToggle } from '@leobo96/design-system/src/components/ThemeToggle'
import { useTheme } from '../../lib/useTheme'
import { useEffect, useState, type ReactNode } from 'react'

export type Lang = 'en' | 'it'

export type HeaderProps = {
  lang: Lang
  seg: string[]
  basePath: () => string
  t: (lang: Lang) => Record<string, string>
  Ast: () => ReactNode
  navItems: Array<[string, string]>
  siteName: string
}

// Abstract header. All wiki-specific data (nav items, site name, translations,
// base path, Ast logo) is injected via props so this file imports nothing from
// outside the design system.
export function Header({
  lang,
  seg,
  basePath,
  t,
  Ast,
  navItems,
  siteName,
}: HeaderProps) {
  const s = t(lang)
  const section = seg[1] || ''
  const otherLang: Lang = lang === 'en' ? 'it' : 'en'
  const rest = seg.slice(1).join('/')
  const otherHref = `${basePath()}/${otherLang}/${rest}${rest ? '/' : ''}`
  const current = (key: string) => section === key.split('/')[0] || (key === 'skills' && section === 'agents')

  const { theme, toggleTheme } = useTheme()
  return (
    <>
    <header className="h-header sticky top-0 z-40 flex items-center gap-24 border-b border-border-subtle bg-surface-page px-16">
      <Link
        to="/$lang"
        params={{ lang } as any}
        aria-label={`${siteName} — wiki home`}
        className="font-serif text-24 font-semibold tracking-neg-5 text-text-primary no-underline"
      >
        {siteName}<Ast />
      </Link>
      <nav aria-label={s.primaryNav} className="hidden items-center gap-4 font-mono text-14 phone:flex">
        {navItems.map(([key, labelKey]) => (
          <Link
            key={key}
            to={`/$lang/${key}` as any}
            params={{ lang } as any}
            aria-current={current(key) ? 'page' : undefined}
            className={`flex min-h-44 items-center px-8 no-underline ${current(key) ? 'text-text-primary underline decoration-2 underline-offset-4' : 'text-text-secondary'}`}
          >
            {s[labelKey]}
          </Link>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-12">
        <button
          type="button"
          onClick={() => document.dispatchEvent(new Event(OPEN_EVENT))}
          className="flex min-h-44 items-center gap-8 rounded-2 border border-border-subtle px-12 font-mono text-13 text-text-secondary"
        >
          <span>{s.searchButton}</span>
          <kbd className="font-mono text-13">{s.searchHint}</kbd>
        </button>
        <span className="hidden phone:inline">
          <ThemeToggle theme={theme} onToggleTheme={toggleTheme} placement="bar" />
        </span>
        <a
          href={otherHref}
          hrefLang={otherLang}
          lang={otherLang}
          aria-label={`${s.languageLabel}: ${otherLang.toUpperCase()}`}
          className="flex min-h-44 items-center px-8 font-mono text-13 text-text-secondary"
        >
          {otherLang.toUpperCase()}
        </a>
      </div>
    </header>
      <div className="flex items-center gap-8 overflow-x-auto border-b border-border-subtle bg-surface-page px-16 font-mono text-14 phone:hidden">
        <nav aria-label={s.primaryNav} className="flex items-center gap-4">
          {navItems.map(([key, labelKey]) => (
            <Link
              key={key}
              to={`/$lang/${key}` as any}
              params={{ lang } as any}
              aria-current={current(key) ? 'page' : undefined}
              className={`flex min-h-44 items-center px-8 no-underline ${current(key) ? 'text-text-primary underline decoration-2 underline-offset-4' : 'text-text-secondary'}`}
            >
              {s[labelKey]}
            </Link>
          ))}
        </nav>
        <ThemeToggle theme={theme} onToggleTheme={toggleTheme} placement="bar" />
      </div>
    </>
  )
}
