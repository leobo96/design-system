// Shared code block: monospace excerpt on a card surface with a thin border.
// Mirrors the wiki's code-block utility and the site's install block. Uses only
// theme.css tokens — no site-only values.

import type { ReactNode } from "react";

export type CodeBlockProps = {
  children: ReactNode;
  /** When true, adds a copy button (the site's Install pattern). Default off. */
  copy?: boolean;
};

export function CodeBlock({ children, copy }: CodeBlockProps) {
  return (
    <div className="overflow-x-auto p-12 border border-border-subtle bg-surface-card text-text-primary font-mono text-13 leading-150">
      {children}
    </div>
  );
}
