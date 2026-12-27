// The wiki's chrome, built from shared parts: the phone header up to 1023px and
// the brand and controls a rail shows from 1024px. All wiki data is injected.
export const OPEN_EVENT = 'wiki:open-palette'

import { useEffect, type ReactNode } from 'react'
import { BrandMark } from '../../components/BrandMark/BrandMark'
import { Icon } from '../../components/Icon/Icon'
import { IconButton } from '../../components/IconButton/IconButton'
import { LanguageSwitch, type LanguageSwitchProps } from '../../components/LanguageSwitch/LanguageSwitch'
import { ThemeToggle, type ThemeToggleProps } from '../../components/ThemeToggle/ThemeToggle'
import { PhoneHeader, type MenuGroup } from '../PhoneHeader/PhoneHeader'
import { useTheme } from './useTheme'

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
  /** Every group and link of the docs, for the menu. Default: `navItems`. */
  menuGroups?: MenuGroup[]
  sourceUrl?: string
  openEvent?: string
}

const LANGUAGES = [
  ['en', 'English'],
  ['it', 'Italiano'],
] as const

/** The rail items for `navItems`, with the current one marked. */
export function navLinks({ lang, seg, basePath, t, navItems }: Pick<HeaderProps, 'lang' | 'seg' | 'basePath' | 't' | 'navItems'>) {
  const s = t(lang)
  return navItems.map(([key, labelKey, sections]) => ({
    label: s[labelKey] ?? labelKey,
    href: `${basePath()}/${lang}/${key}/`,
    current: (sections ?? [key]).includes(seg[1] || ''),
  }))
}

/** Brand, theme, search and language, wired to the wiki's state. */
export function useWikiControls({ lang, seg, basePath, t, Ast, siteName, openEvent = OPEN_EVENT }: Omit<HeaderProps, 'navItems' | 'menuGroups' | 'sourceUrl'>) {
  const s = t(lang)
  const rest = seg.slice(1).join('/')
  const { theme, toggleTheme } = useTheme()
  // The browser chrome follows the chosen theme, not the operating system.
  useEffect(() => {
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', theme === 'dark' ? '#2D292E' : '#EDE6DA'))
  }, [theme])

  const themeProps: ThemeToggleProps = {
    theme,
    onToggleTheme: toggleTheme,
    labels: { light: s.themeLight ?? 'Light', dark: s.themeDark ?? 'Dark', toggle: s.darkMode ?? 'Dark mode' },
  }
  const language: LanguageSwitchProps = {
    label: `${s.languageLabel}: ${LANGUAGES.find(([code]) => code === lang)![1]}`,
    current: lang,
    options: LANGUAGES.map(([code, label]) => ({ code, label, href: `${basePath()}/${code}/${rest}${rest ? '/' : ''}` })),
  }
  const search = { label: s.searchButton ?? 'Search', onClick: () => document.dispatchEvent(new Event(openEvent)) }
  const brand = (
    <BrandMark href={`${basePath()}/${lang}`} label={`${siteName} — ${s.homeLabel ?? 'wiki home'}`} underline={false} mark={<>{siteName}<Ast /></>} />
  )
  const controls = (
    <>
      <ThemeToggle {...themeProps} />
      <IconButton label={search.label} onClick={search.onClick}>
        <Icon id="search" />
      </IconButton>
      <LanguageSwitch {...language} />
    </>
  )
  return { brand, controls, theme: themeProps, language, search }
}

/** The header up to 1023px. */
export function Header({ navItems, menuGroups, sourceUrl, ...props }: HeaderProps) {
  const s = props.t(props.lang)
  const { brand, theme, language, search } = useWikiControls(props)
  const current = `${props.basePath()}/${props.lang}/${props.seg.slice(1).join('/')}/`
  const mark = (groups: MenuGroup[]): MenuGroup[] =>
    groups.map((g) => ({
      ...g,
      items: g.items.map((i) => ({ ...i, current: i.current ?? i.href === current, sections: i.sections && mark(i.sections) })),
    }))
  return (
    <PhoneHeader
      brand={brand}
      theme={theme}
      search={search}
      language={language}
      menu={{
        label: s.menu ?? 'Menu',
        closeLabel: s.closeMenu ?? 'Close menu',
        navLabel: s.primaryNav ?? 'Primary',
        themeRowLabel: s.theme ?? 'Theme',
        languageRowLabel: s.languageLabel ?? 'Language',
        groups: menuGroups ? mark(menuGroups) : [{ id: 'primary', items: navLinks({ ...props, navItems }) }],
        footer: sourceUrl ? (
          <a className="inline-flex min-h-44 items-center font-mono text-small" href={sourceUrl} target="_blank" rel="noreferrer">
            {s.source} ↗
          </a>
        ) : null,
      }}
    />
  )
}
