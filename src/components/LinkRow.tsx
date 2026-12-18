// Link row: title / description / meta in a bordered link block.
// Used by wiki index lists (plugins, skills, agents, concepts). Title font and
// extra classes are overridable per call site.

import type { ReactNode } from "react";
import { cx } from "tailwind-variants/lite";

type LinkRowProps = {
  href: string;
  title: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
  /** Extra classes on the link container. */
  className?: string;
  /** Extra classes on the title span. */
  titleClassName?: string;
  /** Extra classes on the description span. */
  descriptionClassName?: string;
  /** Extra classes on the meta span. */
  metaClassName?: string;
  /** Phone layout: row on small viewports. Default true. */
  phone?: boolean;
};

export function LinkRow({
  href,
  title,
  description,
  meta,
  className,
  titleClassName,
  descriptionClassName,
  metaClassName,
  phone = true,
}: LinkRowProps) {
  return (
    <a
      href={href}
      className={cx(
        "flex min-h-44 flex-col gap-4 border-b border-border-subtle py-12 text-text-primary no-underline",
        phone && "phone:flex-row phone:items-baseline phone:gap-16",
        className,
      )}
    >
      <span className={cx("shrink-0", titleClassName)}>{title}</span>
      {description ? (
        <span className={cx("flex-1", descriptionClassName)}>{description}</span>
      ) : null}
      {meta ? (
        <span className={cx("shrink-0 font-mono text-13 text-text-secondary", metaClassName)}>
          {meta}
        </span>
      ) : null}
    </a>
  );
}
