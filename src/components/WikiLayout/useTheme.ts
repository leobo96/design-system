import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

// Resolves the shared theme's dark: variant follows [data-theme=\"dark\"] only,
// so Auto is resolved here from the OS preference.
function applyChoice(choice: 'light' | 'dark' | 'auto') {
  const dark = window.matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.dataset.theme = choice === 'auto' ? (dark ? 'dark' : 'light') : choice
}

// storageKey defaults to 'wiki-theme' for backwards compatibility with the wiki.
export function useTheme({ storageKey = 'wiki-theme' }: { storageKey?: string } = {}) {
  const [theme, setTheme] = useState<Theme>('light')
  useEffect(() => {
    try {
      const v = localStorage.getItem(storageKey)
      if (v === 'light' || v === 'dark') setTheme(v)
    } catch {}
    applyChoice(theme)
  }, [theme, storageKey])
  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))
  return { theme, toggleTheme } as const
}
