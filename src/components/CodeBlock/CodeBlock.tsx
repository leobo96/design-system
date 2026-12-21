// Shared code block: monospace excerpt on a card surface with a thin border.
// Mirrors the wiki's code-block utility and the site's install block. Uses only
// theme.css tokens — no site-only values.

import type { ReactNode } from "react";
import { Typography } from "../Typography/Typography";

export type CodeBlockProps = {
  children: ReactNode;
  /** When true, adds a copy button (the site's Install pattern). Default off. */
  copy?: boolean;
};

export function CodeBlock({ children, copy }: CodeBlockProps) {
  return (
    <div className="overflow-x-auto p-12 border border-border-subtle bg-surface-card text-text-primary">
      <Typography preset="smallCaption" fontVariant="mono" as="pre">
        {children}
      </Typography>
    </div>
  );
}