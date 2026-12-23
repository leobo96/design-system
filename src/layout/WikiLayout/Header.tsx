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

/** Nav link: no underline at rest, a 2px rule under the current section. */
const navLink = (on: boolean) =>
  `flex min-h-44 items-center px-8 ${on ? 'underline decoration-2 decoration-text-primary underline-offset-8' : 'no-underline'}`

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
      <header className="h-[56px] sticky top-0 z-40 flex items-center gap-24 max-phone:gap-8 tablet:gap-8 border-b border-border-subtle bg-surface-page px-16">
        <a
          href={`${basePath()}/${lang}`}
          aria-label={`${siteName} — wiki home`}
          className="shrink-0 whitespace-nowrap no-underline"
        >
          <Typography preset="jobTitle" weight="semibold" fontVariant="serif" as="span">
            {siteName}<Ast />
          </Typography>
        </a>
        <nav aria-label={s.primaryNav} className="flex items-center gap-4 max-phone:hidden tablet:hidden">
          {navItems.map(([key, labelKey]) => (
            <a
              key={key}
              href={`${basePath()}/${lang}/${key}`}
              aria-current={current(key) ? 'page' : undefined}
              className={navLink(current(key))}
            >
              <Typography preset="regular" fontVariant="mono" as="span">
                {s[labelKey]}
              </Typography>
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-12 max-phone:gap-4">
          <button
            type="button"
            onClick={() => document.dispatchEvent(new Event(OPEN_EVENT))}
            className="flex min-h-44 items-center gap-8 rounded-2 border border-border-subtle bg-transparent px-12"
          >
            <Typography preset="small" fontVariant="mono" as="span">
              <span>{s.searchButton} </span>
              <span className="max-phone:hidden"><Typography preset="small" fontVariant="mono" tone="secondary" as="kbd">{s.searchHint}</Typography></span>
            </Typography>
          </button>
          <ThemeToggle theme={theme} onToggleTheme={toggleTheme} placement="bar" />
          <a
            href={otherHref}
            hrefLang={otherLang}
            lang={otherLang}
            aria-label={`${s.languageLabel}: ${otherLang.toUpperCase()}`}
            className="flex min-h-44 items-center px-8"
          >
            <Typography preset="small" fontVariant="mono" as="span">{otherLang.toUpperCase()}</Typography>
          </a>
        </div>
      </header>
      <div className="flex flex-wrap items-center gap-x-8 border-b border-border-subtle bg-surface-page px-8 hidden max-phone:flex tablet:flex">
        <nav aria-label={s.primaryNav} className="flex w-full min-w-0 flex-wrap items-center justify-between tablet:justify-start tablet:gap-8">
          {navItems.map(([key, labelKey]) => (
            <a
              key={key}
              href={`${basePath()}/${lang}/${key}`}
              aria-current={current(key) ? 'page' : undefined}
              className={`${navLink(current(key))} max-phone:min-w-44 max-phone:justify-center max-phone:px-0`}
            >
              <Typography preset="regular" fontVariant="mono" as="span">
                {s[labelKey]}
              </Typography>
            </a>
          ))}
        </nav>
      </div>
    </>
  )
}