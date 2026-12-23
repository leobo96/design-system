// Event name used by Header to open the Palette and by Palette to listen for it.
export const OPEN_EVENT = 'wiki:open-palette'

import { ThemeToggle } from '@leobo96/design-system/src/components/ThemeToggle'
import { useTheme } from './useTheme'
import { useEffect, useState, type ReactNode } from 'react'
import { Typography } from '../../components/Typography/Typography'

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
      <header className="h-[56px] sticky top-0 z-40 flex items-center gap-24 border-b border-border-subtle bg-surface-page px-16">
        <a
          href={`${basePath()}/${lang}`}
          aria-label={`${siteName} — wiki home`}
          className="font-semibold text-text-primary no-underline"
        >
          <Typography preset="jobTitle" tone="inherit" as="span">
            {siteName}<Ast />
          </Typography>
        </a>
        <nav aria-label={s.primaryNav} className="hidden items-center gap-4 phone:flex">
          {navItems.map(([key, labelKey]) => (
            <a
              key={key}
              href={`${basePath()}/${lang}/${key}`}
              aria-current={current(key) ? 'page' : undefined}
              className={`flex min-h-44 items-center px-8 no-underline ${current(key) ? 'text-text-primary underline decoration-2 underline-offset-4' : 'text-text-secondary'}`}
            >
              <Typography preset="regular" fontVariant="mono" tone="inherit" as="span">
                {s[labelKey]}
              </Typography>
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-12">
          <button
            type="button"
            onClick={() => document.dispatchEvent(new Event(OPEN_EVENT))}
            className="flex min-h-44 items-center gap-8 rounded-2 border border-border-subtle px-12"
          >
            <Typography preset="small" fontVariant="mono" tone="secondary" as="span">{s.searchButton}</Typography>
            <Typography preset="small" fontVariant="mono" tone="secondary" as="kbd">{s.searchHint}</Typography>
          </button>
          <span className="hidden phone:inline">
            <ThemeToggle theme={theme} onToggleTheme={toggleTheme} placement="bar" />
          </span>
          <a
            href={otherHref}
            hrefLang={otherLang}
            lang={otherLang}
            aria-label={`${s.languageLabel}: ${otherLang.toUpperCase()}`}
            className="flex min-h-44 items-center px-8"
          >
            <Typography preset="small" fontVariant="mono" tone="secondary" as="span">{otherLang.toUpperCase()}</Typography>
          </a>
        </div>
      </header>
      <div className="flex items-center gap-8 overflow-x-auto border-b border-border-subtle bg-surface-page px-16 phone:hidden">
        <nav aria-label={s.primaryNav} className="flex items-center gap-4">
          {navItems.map(([key, labelKey]) => (
            <a
              key={key}
              href={`${basePath()}/${lang}/${key}`}
              aria-current={current(key) ? 'page' : undefined}
              className={`flex min-h-44 items-center px-8 no-underline ${current(key) ? 'text-text-primary underline decoration-2 underline-offset-4' : 'text-text-secondary'}`}
            >
              <Typography preset="regular" fontVariant="mono" tone="inherit" as="span">
                {s[labelKey]}
              </Typography>
            </a>
          ))}
        </nav>
        <ThemeToggle theme={theme} onToggleTheme={toggleTheme} placement="bar" />
      </div>
    </>
  )
}