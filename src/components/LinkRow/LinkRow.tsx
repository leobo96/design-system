// Link row: title / description / meta in a bordered link block.
// Used by wiki index lists (plugins, skills, agents, concepts). Title font and
// extra classes are overridable per call site.

import type { ReactNode } from "react";
import { cx } from "tailwind-variants/lite";
import { Typography, type Role } from "../Typography/Typography";

type LinkRowProps = {
  href: string;
  title: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
  /** Typography role for the title. Replaces titleClassName for type; layout
     classes still belong on titlePreset. */
  titlePreset?: Role;
  /** Extra classes on the description span. */
  descriptionClassName?: string;
  /** Phone layout: row on small viewports. Default true. */
  phone?: boolean;
};

export function LinkRow({
  href,
  title,
  description,
  meta,
  titlePreset,
  descriptionClassName,
  phone = true,
}: LinkRowProps) {
  return (
    <a
      href={href}
      className="flex min-h-44 flex-col gap-4 border-b border-border-subtle py-12 text-text-primary no-underline"
    >
      <span className="shrink-0">
        {titlePreset ? (
          <Typography preset={titlePreset} as="span">
            {title}
          </Typography>
        ) : (
          title
        )}
      </span>
      {description ? (
        <span className={cx("flex-1", descriptionClassName)}>{description}</span>
      ) : null}
      {meta ? (
        <Typography preset="smallCaption" fontVariant="mono" as="span">{meta}</Typography>
      ) : null}
    </a>
  );
}