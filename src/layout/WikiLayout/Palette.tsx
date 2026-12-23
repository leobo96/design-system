// Presentational search palette on a native <dialog>.
// Receives all data (entries, searchEntries, translations) as props;
// owns only UI state (query, active selection, dialog ref).
// No data fetching happens here.
import { useEffect, useRef, useState } from 'react'
import { Typography } from '../../components/Typography/Typography'

export type Lang = 'en' | 'it'

export type PaletteProps = {
  lang: Lang
  basePath: () => string
  t: (lang: Lang) => Record<string, string>
  entries: any[] | null
  searchEntries: (entries: any[], query: string, limit?: number) => any[]
  suggestions: string[]
  openEvent: string
  onOpen: () => void
}

// Abstract search palette. All wiki-specific data is injected via props;
// this file imports nothing from outside the design system.
export function Palette({
  lang,
  basePath,
  t,
  entries,
  searchEntries,
  suggestions,
  openEvent,
  onOpen,
}: PaletteProps) {
  const s = t(lang)
  const dialog = useRef<HTMLDialogElement>(null)
  const inputEl = useRef<HTMLInputElement>(null)
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)

  const open = () => {
    if (!dialog.current?.open) dialog.current?.showModal()
    inputEl.current?.focus()
    onOpen()
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLElement | null
      const typing = !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable)
      if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        open()
      } else if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault()
        open()
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener(openEvent, open)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener(openEvent, open)
    }
  }, [openEvent, onOpen])

  const hits: any[] = q.trim() && entries ? searchEntries(entries, q, 8) : []
  const href = (h: any) => `${basePath()}/${lang}/${h.path}`
  const go = (h: any) => {
    dialog.current?.close()
    window.location.href = href(h)
  }

  return (
    <dialog
      ref={dialog}
      aria-label={s.paletteLabel}
      className="m-auto mt-64 w-full max-w-measure rounded-4 border border-border-subtle bg-surface-page p-0 text-text-primary backdrop:bg-surface-dark/60"
      onClose={() => {
        setQ('')
        setActive(0)
      }}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current?.close()
      }}
    >
      <div className="flex flex-col gap-12 p-16">
        <input
          ref={inputEl}
          type="search"
          role="combobox"
          aria-expanded={hits.length > 0}
          aria-controls="palette-results"
          aria-activedescendant={hits.length > 0 ? `palette-opt-${active}` : undefined}
          aria-label={s.paletteLabel}
          placeholder={s.palettePlaceholder}
          value={q}
          className="min-h-44 w-full rounded-2 border border-border-subtle bg-surface-page px-12 font-mono text-regular text-text-primary"
          onChange={(e) => {
            setQ(e.target.value)
            setActive(0)
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault()
              setActive((a) => Math.min(a + 1, Math.max(hits.length - 1, 0)))
            } else if (e.key === 'ArrowUp') {
              e.preventDefault()
              setActive((a) => Math.max(a - 1, 0))
            } else if (e.key === 'Enter' && hits[active]) {
              e.preventDefault()
              go(hits[active])
            }
          }}
        />
        <ul id="palette-results" role="listbox" aria-label={s.paletteLabel} className="flex flex-col">
          {hits.map((h, i) => (
            <li key={`${h.type}-${h.name}`} id={`palette-opt-${i}`} role="option" aria-selected={i === active}>
              <a
                tabIndex={-1}
                href={href(h)}
                className={`flex min-h-44 items-baseline justify-between gap-16 px-8 py-8 no-underline ${i === active ? 'bg-surface-card' : ''}`}
              >
                <Typography preset="regular" fontVariant="mono" as="span">
                  {h.type === 'plugin' ? h.title : h.name}
                </Typography>
                <Typography preset="small" fontVariant="mono" tone="secondary" as="span">
                  {h.type}
                  {h.plugin && h.type === 'skill' ? ` · ${h.plugin}` : ''}
                </Typography>
              </a>
            </li>
          ))}
        </ul>
        {q.trim() && entries && hits.length === 0 ? (
          <div aria-live="polite" className="flex flex-col gap-8">
            <Typography preset="small" fontVariant="mono" tone="secondary" as="p">
              {s.paletteEmpty}: "{q}"
            </Typography>
            <Typography preset="small" fontVariant="mono" tone="secondary" as="p">
              {s.paletteSuggest}
            </Typography>
            <div className="flex flex-wrap gap-8">
              {suggestions.map((x) => (
                <button
                  key={x}
                  type="button"
                  className="min-h-44 rounded-2 border border-border-subtle px-12"
                  onClick={() => setQ(x)}
                >
                  <Typography preset="small" fontVariant="mono" as="span">
                    {x}
                  </Typography>
                </button>
              ))}
            </div>
          </div>
        ) : null}
        <Typography preset="small" fontVariant="mono" tone="secondary" as="p">
          {s.paletteHelp}
        </Typography>
      </div>
    </dialog>
  )
}