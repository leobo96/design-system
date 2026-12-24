// Container for the search palette: owns data fetching via useSearchIndex
// and the open/close lifecycle, then delegates rendering to presentational
// Palette. No UI markup lives here.
import { useCallback, useState } from 'react'
import { useSearchIndex } from './useSearchIndex'
import { Palette, type PaletteProps } from './Palette'

export type Lang = 'en' | 'it'

export type PaletteContainerProps = {
  lang: Lang
  basePath: () => string
  t: (lang: Lang) => Record<string, string>
  searchEntries: (entries: any[], query: string, limit?: number) => any[]
  suggestions: string[]
  openEvent: string
}

// Container: data concern (fetching search index) + open/close lifecycle.
// Presentational concern delegated to Palette.
export function PaletteContainer({
  lang,
  basePath,
  t,
  searchEntries,
  suggestions,
  openEvent,
}: PaletteContainerProps) {
  const { entries, failed, load } = useSearchIndex(basePath)
  const [isOpen, setIsOpen] = useState(false)

  const onOpen = useCallback(() => {
    if (!entries) load()
    setIsOpen(true)
  }, [entries, load])

  const paletteProps: PaletteProps = {
    lang,
    basePath,
    t,
    entries,
    failed,
    onRetry: load,
    searchEntries,
    suggestions,
    openEvent,
    onOpen,
  }

  return <Palette {...paletteProps} />
}
