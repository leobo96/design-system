import { Fragment, useRef, useState } from "react"
import { Typography } from "../Typography/Typography"
import { Button } from "../Button/Button"

export type InstallCommandProps = {
  /** The command to copy (e.g. `npm install @leobo96/design-system`). */
  command: string
  /** Label shown while copied. Default: "copied". */
  copiedLabel?: string
  /** Label shown normally. Default: "copy". */
  copyLabel?: string
  /** Shown when the clipboard refuses; the command is selected. */
  failedLabel?: string
  /** Shell prompt before the text; "" for text that is not a command. */
  prompt?: string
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
  failedLabel = "Copy failed. Select the command and copy it.",
  prompt = "$",
}: InstallCommandProps) {
  const [copied, setCopied] = useState(false)
  const [failed, setFailed] = useState(false)
  const code = useRef<HTMLSpanElement>(null)
  return (
    <div className="flex flex-col gap-8">
    <div className="overflow-x-auto rounded-8 bg-surface-dark print:bg-transparent">
    <div data-theme="dark" className="flex items-center gap-12 rounded-8 border border-border-subtle px-16 py-12 text-text-primary">
      {/* The prompt sits on the first line of a command that wraps. */}
      <div className="flex min-w-0 items-baseline gap-12">
        {prompt ? (
          <Typography preset="small" as="span" aria-hidden="true">
            {prompt}
          </Typography>
        ) : null}
        <span ref={code} className="min-w-0 text-regular">
          <Typography preset="regular" fontVariant="mono" as="code">
            {/* Lines break between words; a word splits only when it is longer than the line. */}
            {command.split(" ").map((word, i) => (
              <Fragment key={i}>
                {i > 0 ? " " : null}
                <span className={word.startsWith("-") ? "whitespace-nowrap" : "inline-block max-w-full wrap-anywhere"}>{word}</span>
              </Fragment>
            ))}
          </Typography>
        </span>
      </div>
      <div className="ml-auto shrink-0">
        <Button
          aria-live="polite"
          data-copied={copied ? "" : undefined}
          onClick={async () => {
          try {
            await navigator.clipboard.writeText(command)
            setFailed(false)
            setCopied(true)
            setTimeout(() => setCopied(false), 1400)
          } catch {
            setFailed(true)
            if (code.current) window.getSelection()?.selectAllChildren(code.current)
          }
        }}
        >
          {/* Both labels share one cell, so copying never widens the button. */}
          <span className="grid">
            <span className={`col-start-1 row-start-1 ${copied ? "invisible" : ""}`}>{copyLabel}</span>
            <span className={`col-start-1 row-start-1 ${copied ? "" : "invisible"}`}>{copiedLabel} <span aria-hidden="true">✓</span></span>
          </span>
        </Button>
      </div>
    </div>
    </div>
    <div aria-live="polite">
      {failed ? <Typography preset="small" fontVariant="mono" as="p">{failedLabel}</Typography> : null}
    </div>
    </div>
  )
}
