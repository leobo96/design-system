// A full-width block (slab): a dark surface that wraps a section of content.
// Children provide their own padding and typography; Slab owns the background
// and the block framing. Uses only theme.css tokens.
import type { ReactNode } from "react";

export type SlabProps = {
  children: ReactNode;
};

export function Slab({ children }: SlabProps) {
  return <div className="bg-surface-dark text-text-on-dark">{children}</div>;
}
