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
      <Typography preset="stackLabel" fontVariant="mono" as="h2" id={id}>
        {title}
      </Typography>
      {children}
    </section>
  );
}
