// Index section: a heading plus a list block, used by wiki index pages.
// Consumers wrap their list items in <ul> or <ol> as children.

import type { ReactNode } from "react";
import { Typography } from "../Typography/Typography";

type IndexSectionProps = {
  title: string;
  /** Heading id for scroll targeting. */
  id?: string;
  children: ReactNode;
};

export function IndexSection({ title, id, children }: IndexSectionProps) {
  return (
    <section className="flex flex-col gap-8">
      <h2 id={id} className="m-0 scroll-mt-header text-regular font-normal uppercase tracking-120 text-text-secondary">
        <Typography preset="regular" fontVariant="mono" tone="inherit" as="span">
          {title}
        </Typography>
      </h2>
      {children}
    </section>
  );
}
