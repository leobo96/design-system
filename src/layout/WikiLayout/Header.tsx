// Event name used by Header to open the Palette and by Palette to listen for it.
export const OPEN_EVENT = 'wiki:open-palette'

import { ThemeToggle } from '@leobo96/design-system/src/components/ThemeToggle'
import { useTheme } from './useTheme'
import { useEffect, useState, type ReactNode } from 'react'
import { Typography } from '../../components/Typography/Typography'

export type Lang = 'en' | 'it'

/** Target, i18n key, and the first path segments that mark it current. */
export type NavEntry = [string, string, string[]?]

export type HeaderProps = {
  lang: Lang
  seg: string[]
  basePath: () => string
  t: (lang: Lang) => Record<string, string>
  Ast: () => ReactNode
  navItems: NavEntry[]
  siteName: string
}

/** Nav link: no underline at rest, a 2px rule under the current section. */
const navLink = (on: boolean) =>
  `flex min-h-44 min-w-44 items-center justify-center px-8 max-phone:px-0 ${on ? 'underline decoration-2 decoration-text-primary underline-offset-8' : 'no-underline'}`

// One row only: it has room for one or two short nav items on a phone.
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
  const current = ([key, , sections]: NavEntry) => (sections ?? [key]).includes(section)
  const { theme, toggleTheme } = useTheme()
  // The browser chrome follows the chosen theme, not the operating system.
  useEffect(() => {
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', theme === 'dark' ? '#2D292E' : '#EDE6DA'))
  }, [theme])

  return (
    <>
      <header className="h-header sticky top-0 z-40 flex items-center gap-24 max-phone:gap-4 tiny:gap-4 border-b border-border-subtle bg-surface-page">
        <div className="mx-auto flex w-full max-w-page items-center gap-24 max-phone:gap-4 tiny:gap-4 tablet:gap-8 px-32 max-phone:px-16 tiny:px-8">
        <a
          href={`${basePath()}/${lang}`}
          aria-label={`${siteName} — wiki home`}
          className="flex min-h-44 shrink-0 items-center whitespace-nowrap no-underline"
        >
          <Typography preset="jobTitle" weight="semibold" fontVariant="serif" as="span">
            {siteName}<Ast />
          </Typography>
        </a>
        <nav aria-label={s.primaryNav} className="flex items-center gap-4">
          {navItems.map((entry) => (
            <a
              key={entry[0]}
              href={`${basePath()}/${lang}/${entry[0]}/`}
              aria-current={current(entry) ? 'page' : undefined}
              className={navLink(current(entry))}
            >
              <Typography preset="regular" fontVariant="mono" as="span">
                {s[entry[1]]}
              </Typography>
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-12 max-phone:gap-4">
          <button
            type="button"
            onClick={() => document.dispatchEvent(new Event(OPEN_EVENT))}
            className="flex min-h-44 items-center gap-8 rounded-8 border border-border-subtle bg-transparent px-12 tiny:px-4"
          >
            <Typography preset="small" fontVariant="mono" as="span">
              <span>{s.searchButton} </span>
              <span className="max-phone:hidden"><Typography preset="small" fontVariant="mono" tone="secondary" as="kbd">{s.searchHint}</Typography></span>
            </Typography>
          </button>
          <ThemeToggle theme={theme} onToggleTheme={toggleTheme} placement="bar" compactOnPhone labels={{ light: s.themeLight ?? 'Light', dark: s.themeDark ?? 'Dark', toggle: s.darkMode ?? 'Dark mode' }} />
          <a
            href={otherHref}
            hrefLang={otherLang}
            lang={otherLang}
            aria-label={`${s.languageLabel}: ${otherLang.toUpperCase()}`}
            className="flex min-h-44 min-w-44 items-center justify-center px-8"
          >
            <Typography preset="small" fontVariant="mono" as="span">{otherLang.toUpperCase()}</Typography>
          </a>
        </div>
        </div>
      </header>
    </>
  )
}