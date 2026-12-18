// Shared Skip Link: visually hidden until focused, then jumps to the given id.
// The focus style is the component's own look — no outline around the whole page.
// Pass `className` to override focus styling; pass `children` for custom link text.

import type { ReactNode } from "react";

export type SkipLinkProps = {
  children?: ReactNode;
  /** Target id to skip to. Defaults to "main". */
  to?: string;
  /** Extra classes merged onto the link. */
  className?: string;
};

export function SkipLink({ children, to = "main", className }: SkipLinkProps) {
  return (
    <a
      href={`#${to}`}
      className={`clip-hidden z-bar focus:clip-none focus:absolute focus:top-4 focus:left-4 focus:p-8 focus:font-mono focus:text-13 focus:leading-120 focus:text-text-primary focus:uppercase focus:underline focus:decoration-accent-primary focus:underline-thickness-hairline focus:underline-offset-link ${className ?? ""}`}
    >
      {children ?? "Skip to main content"}
    </a>
  );
}
