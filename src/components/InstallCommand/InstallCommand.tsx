import { useState } from "react"
import { Typography } from "../Typography/Typography"
import { Button } from "../Button/Button"

export type InstallCommandProps = {
  /** The command to copy (e.g. `npm install @leobo96/design-system`). */
  command: string
  /** Label shown while copied. Default: "copied". */
  copiedLabel?: string
  /** Label shown normally. Default: "copy". */
  copyLabel?: string
}

/**
 * Command line with a copy-to-clipboard button. The command renders in a
 * monospace box on a card surface; the button flips to "copied" for 1.4s
 * after a successful write. All look comes from theme.css tokens.
 */
export function InstallCommand({
  command,
  copiedLabel = "copied",
  copyLabel = "copy",
}: InstallCommandProps) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="flex items-center gap-12 overflow-x-auto border border-border-subtle bg-surface-card px-16 py-12">
      <span className="text-small tracking-40">
        <Typography preset="small" fontVariant="mono" tone="secondary" as="span" aria-hidden="true">
          $
        </Typography>
      </span>
      <span className="whitespace-nowrap text-regular">
        <Typography preset="regular" fontVariant="mono" as="code">
          {command}
        </Typography>
      </span>
      <div className="ml-auto shrink-0">
        <Button
          aria-live="polite"
          onClick={async () => {
          try {
            await navigator.clipboard.writeText(command)
            setCopied(true)
            setTimeout(() => setCopied(false), 1400)
          } catch {}
        }}
        >
          {copied ? copiedLabel : copyLabel}
        </Button>
      </div>
    </div>
  )
}