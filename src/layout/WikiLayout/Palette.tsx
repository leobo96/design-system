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
  /** The index did not load. */
  failed?: boolean
  onRetry?: () => void
  searchEntries: (entries: any[], query: string, limit?: number) => any[]
  suggestions: string[]
  openEvent: string
  onOpen: () => void
}

/** Where a result lives: its type, then its plugin when it has one. */
const trail = (h: any) => [h.type, h.plugin].filter(Boolean).join(' / ')

/** The description, without the title the index repeats in front of it and
    the "Use when" every skill starts with: both push the answer off the row. */
const excerpt = (h: any) => {
  let text: string = h.text ?? ''
  if (h.title && text.startsWith(`${h.title} `)) text = text.slice(h.title.length + 1)
  const rest = text.replace(/^Use when /, '')
  return rest.charAt(0).toUpperCase() + rest.slice(1)
}

/** The text with the typed words marked, as React nodes (never as HTML). */
const marked = (text: string, query: string, onCard: boolean) => {
  const terms = query.toLowerCase().split(/[\s-]+/).filter(Boolean)
  if (!terms.length) return text
  const pattern = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')
  return text.split(new RegExp(`(${pattern})`, 'gi')).map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className={`bg-transparent font-semibold ${onCard ? 'text-text-primary underline' : 'text-accent-text-small'}`}>
        {part}
      </mark>
    ) : (
      part
    ),
  )
}

// Abstract search palette. All wiki-specific data is injected via props;
// this file imports nothing from outside the design system.
export function Palette({
  lang,
  basePath,
  t,
  entries,
  failed,
  onRetry,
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

  // Keyboard moves can leave the active row below the fold of the list.
  useEffect(() => {
    document.getElementById(`palette-opt-${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [active])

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
      className="m-auto mt-64 w-full max-w-measure rounded-8 border border-border-subtle bg-surface-page p-0 text-text-primary backdrop:bg-surface-dark/60 max-phone:m-0 max-phone:h-dvh max-phone:max-h-none max-phone:w-screen max-phone:max-w-none max-phone:rounded-none"
      onClose={() => {
        setQ('')
        setActive(0)
      }}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current?.close()
      }}
    >
      <div className="flex flex-col gap-12 p-16 max-phone:h-full">
        <div className="flex items-center gap-8">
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
          className="min-h-44 w-full rounded-8 border border-border-subtle bg-surface-page px-12 font-mono text-body text-text-primary"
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
        <button
          type="button"
          className="hidden min-h-44 rounded-8 border border-border-subtle bg-transparent px-12 max-phone:block"
          onClick={() => dialog.current?.close()}
        >
          <Typography preset="small" fontVariant="mono" as="span">
            {s.paletteClose ?? 'Close'}
          </Typography>
        </button>
        </div>
        <ul id="palette-results" role="listbox" aria-label={s.paletteLabel} className={`flex max-h-palette flex-col overflow-y-auto max-phone:max-h-none max-phone:min-h-0 ${hits.length > 0 ? 'max-phone:flex-1' : ''}`}>
          {hits.map((h, i) => (
            <li key={`${h.type}-${h.name}`} id={`palette-opt-${i}`} role="option" aria-selected={i === active} className="border-0 border-t border-solid border-border-subtle">
              <a
                tabIndex={-1}
                href={href(h)}
                className={`flex min-h-44 flex-col justify-center gap-2 px-8 py-8 no-underline ${i === active ? 'rounded-8 bg-surface-card' : ''}`}
              >
                <span className="flex items-baseline justify-between gap-12">
                  <span className="min-w-0 truncate">
                    <Typography preset="regular" fontVariant="mono" weight="semibold" as="span">
                      {marked(h.type === 'plugin' ? h.title : h.name, q, i === active)}
                    </Typography>
                  </span>
                  <span className="shrink-0 text-text-secondary">
                    <Typography preset="small" fontVariant="mono" tone="inherit" as="span">
                      {trail(h)}
                    </Typography>
                  </span>
                </span>
                <span className="truncate text-text-secondary">
                  <Typography preset="small" tone="inherit" as="span">
                    {marked(excerpt(h), q, i === active)}
                  </Typography>
                </span>
              </a>
            </li>
          ))}
        </ul>
        {q.trim() && !entries && !failed ? (
          <div aria-live="polite">
            <Typography preset="small" fontVariant="mono" as="p">
              {s.paletteLoading ?? 'Loading…'}
            </Typography>
          </div>
        ) : null}
        {!entries && failed ? (
          <div aria-live="polite" className="flex flex-wrap items-center gap-12">
            <Typography preset="small" fontVariant="mono" as="p">
              {s.paletteError ?? 'Search did not load.'}
            </Typography>
            <button type="button" className="min-h-44 rounded-8 border border-border-subtle bg-transparent px-12 text-text-primary" onClick={onRetry}>
              <Typography preset="small" fontVariant="mono" as="span">
                {s.paletteRetry ?? 'Try again'}
              </Typography>
            </button>
          </div>
        ) : null}
        {q.trim() && entries && hits.length === 0 ? (
          <div aria-live="polite" className="flex flex-col gap-8">
            <Typography preset="small" fontVariant="mono" as="p">
              {s.paletteEmpty}: "{q}"
            </Typography>
            <Typography preset="small" fontVariant="mono" as="p">
              {s.paletteSuggest}
            </Typography>
            <div className="flex flex-wrap gap-8">
              {suggestions.map((x) => (
                <button
                  key={x}
                  type="button"
                  className="min-h-44 rounded-8 border border-border-subtle bg-transparent px-12 text-text-primary"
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
        <div className="max-phone:hidden">
          <Typography preset="small" fontVariant="mono" as="p">
            {s.paletteHelp}
          </Typography>
        </div>
      </div>
    </dialog>
  )
}