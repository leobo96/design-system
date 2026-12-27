import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

// Header, menu and rail each call the hook: a change reaches every instance.
const listeners = new Set<(theme: Theme) => void>()

// storageKey defaults to 'wiki-theme' for backwards compatibility with the wiki.
export function useTheme({ storageKey = 'wiki-theme' }: { storageKey?: string } = {}) {
  const [theme, setTheme] = useState<Theme>('light')
  // The boot script has already set data-theme: the hook only reads the saved
  // choice back, so the page never flashes the other theme.
  useEffect(() => {
    try {
      if (localStorage.getItem(storageKey) === 'dark') setTheme('dark')
    } catch {}
  }, [storageKey])
  useEffect(() => {
    listeners.add(setTheme)
    return () => {
      listeners.delete(setTheme)
    }
  }, [])
  // Only a click saves: writing from the effect would overwrite the saved choice on load.
  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    listeners.forEach((listener) => listener(next))
    if (typeof document !== 'undefined') document.documentElement.dataset.theme = next
    try {
      localStorage.setItem(storageKey, next)
    } catch {}
  }
  return { theme, toggleTheme } as const
}
