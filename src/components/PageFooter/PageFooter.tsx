// Page footer: bordered footer container for link lists and colophon text.
// Used by both sites' page footers.

import type { ReactNode } from "react";

export type PageFooterProps = {
  children: ReactNode;
};

export function PageFooter({ children }: PageFooterProps) {
  return (
    <footer
      className="flex flex-wrap justify-between gap-x-32 gap-y-8 border-t border-border-subtle px-16 py-24 font-mono text-13 text-text-secondary"
    >
      {children}
    </footer>
  );
}
