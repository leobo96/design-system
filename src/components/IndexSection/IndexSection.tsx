// Index section: a heading plus a list block, used by wiki index pages.
// Consumers wrap their list items in <ul> or <ol> as children.

import type { ReactNode } from "react";
import { cx } from "tailwind-variants/lite";

type IndexSectionProps = {
  title: string;
  /** Heading id for scroll targeting. */
  id?: string;
  /** Extra classes on the section container. */
  className?: string;
  children: ReactNode;
};

export function IndexSection({ title, id, className, children }: IndexSectionProps) {
  return (
    <section className={cx("flex flex-col gap-8", className)}>
      <h2 id={id} className="scroll-mt-header font-mono text-14 font-normal uppercase tracking-120 text-text-secondary">
        {title}
      </h2>
      {children}
    </section>
  );
}
