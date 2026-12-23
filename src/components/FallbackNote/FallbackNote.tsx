import { Typography } from "../Typography/Typography"

export type FallbackNoteProps = {
  /** The fallback note text (e.g. "not yet translated — showing English"). */
  text: string
}

/**
 * Fallback note: italic control-label text with a left accent border.
 * Used for translated-content fallbacks and similar notes.
 */
export function FallbackNote({ text }: FallbackNoteProps) {
  return (
    <div className="border-l-2 border-accent-text-small px-12 py-8">
      <Typography preset="small" fontVariant="mono" tone="secondary">{text}</Typography>
    </div>
  )
}
