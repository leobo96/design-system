import type { ReactNode } from "react";
import { cx, tv } from "tailwind-variants/lite";
import { Typography, type Role } from "../Typography/Typography";

export type LinkItem = {
  href: string;
  label: ReactNode | string;
  description?: ReactNode | string;
  meta?: ReactNode | string;
  /** Extra classes on the <li>. */
  className?: string;
  /** Extra classes on the <a>. */
  aClassName?: string;
  /** Typography role for the title. Replaces titleClassName for type; layout
     classes still belong on titleClassName. */
  titlePreset?: Role;
  /** Extra classes on the title span (layout only — typography goes via titlePreset). */
  titleClassName?: string;
  /** Extra classes on the description span. */
  descriptionClassName?: string;
  /** Typography role for the meta. If metaPreset is provided, meta text is rendered via Typography with font-mono variant. */
  metaPreset?: Role;
};

const linkList = tv({
  base: "flex flex-col",
  variants: {
    variant: {
      default: "gap-4",
      card: "gap-8",
      tight: "gap-2",
      stacked: "gap-4",
    },
  },
});

const linkItem = tv({
  base: "",
  variants: {
    variant: {
      default: "",
      card: "",
      tight: "",
      stacked: "",
    },
  },
});

const linkAnchor = tv({
  base: "flex min-h-44 flex-col gap-4 border-b border-border-subtle py-12 text-text-primary no-underline hover:rounded-8 hover:bg-surface-card",
  variants: {
    variant: {
      default: "-mx-8 px-8 phone:flex-row phone:items-baseline phone:gap-16",
      card: "phone:flex-row phone:items-baseline phone:gap-16 p-16 bg-surface-card rounded-8",
      tight: "-mx-8 px-8 phone:flex-row phone:items-baseline phone:gap-8 py-8",
      stacked: "-mx-8 px-8",
    },
  },
});

const linkTitle = tv({
  base: "shrink-0",
  variants: {
    variant: {
      default: "font-mono text-regular font-semibold phone:w-name-col",
      card: "font-mono text-regular",
      tight: "",
      stacked: "font-mono text-regular",
    },
  },
});

const linkDescription = tv({
  base: "min-w-0 flex-1 text-text-secondary",
  variants: {
    variant: {
      default: "",
      card: "",
      tight: "",
      stacked: "max-w-measure text-body",
    },
  },
});

const linkMeta = tv({
  base: "shrink-0 font-mono",
  variants: {
    variant: {
      default: "text-text-secondary",
      card: "text-text-secondary",
      tight: "text-text-secondary",
      stacked: "text-text-secondary",
    },
  },
});

/**
 * Link list: a vertical list of link rows.
 *
 * Each item renders as `<li><a>...</a></li>` inside a `<ul>`.
 * Use `variant` to control density: `default` (gap-4), `card` (gap-8 + padded),
 * `tight` (gap-2), or `stacked` (description under the title at every width).
 */
export function LinkList({
  items,
  variant = "default",
}: {
  items: LinkItem[];
  variant?: "default" | "card" | "tight" | "stacked";
}) {
  return (
    <ul className={linkList({ variant })}>
      {items.map((item) => (
        <li key={item.href} className={linkItem({ variant })}>
          <a
            href={item.href}
            className={cx(linkAnchor({ variant }), item.aClassName)}
          >
            <span className={cx(linkTitle({ variant }), item.titleClassName)}>
              {item.titlePreset ? (
                <Typography preset={item.titlePreset} as="span">
                  {item.label}
                </Typography>
              ) : (
                item.label
              )}
            </span>
            {item.description ? (
              <span
                className={cx(
                  linkDescription({ variant }),
                  item.descriptionClassName,
                )}
              >
                {item.description}
              </span>
            ) : null}
            {item.meta ? (
              <span className={linkMeta({ variant })}>
                <Typography preset={item.metaPreset ?? "small"} fontVariant="mono" tone="secondary" as="span">
                  {item.meta}
                </Typography>
              </span>
            ) : null}
          </a>
        </li>
      ))}
    </ul>
  );
}