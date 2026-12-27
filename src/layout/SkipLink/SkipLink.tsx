// Shared Skip Link: visually hidden until focused, then jumps to the given id.
// The focus style is the component's own look — no outline around the whole page.
// Pass `className` to override focus styling; pass `children` for custom link text.

import type { ReactNode } from "react";
import { Typography } from "../../components/Typography/Typography";

export type SkipLinkProps = {
  children?: ReactNode;
  /** Target id to skip to. Defaults to "main". */
  to?: string;
};

export function SkipLink({ children, to = "main" }: SkipLinkProps) {
  return (
    <a href={`#${to}`} className="clip-hidden z-50 focus:clip-none focus:bg-surface-page focus:absolute focus:top-4 focus:left-4 focus:flex focus:min-h-44 focus:items-center focus:px-8 active:bg-surface-card">
      <Typography
        preset="small"
        fontVariant="mono"
        as="span"
        light={false}
      >
        {children ?? "Skip to main content"}
      </Typography>
    </a>
  );
}