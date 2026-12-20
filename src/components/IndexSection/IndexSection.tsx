// Index section: a heading plus a list block, used by wiki index pages.
// Consumers wrap their list items in <ul> or <ol> as children.

import type { ReactNode } from "react";

type IndexSectionProps = {
  title: string;
  /** Heading id for scroll targeting. */
  id?: string;
  children: ReactNode;
};

export function IndexSection({ title, id, children }: IndexSectionProps) {
  return (
    <section className="flex flex-col gap-8">
      <h2 id={id} className="scroll-mt-[var(--spacing-72)] font-mono text-14 font-normal uppercase tracking-120 text-text-secondary">
        {title}
      </h2>
      {children}
    </section>
  );
}
