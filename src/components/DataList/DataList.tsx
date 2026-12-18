import type { ReactNode } from "react";
import { cx, tv } from "tailwind-variants/lite";
import { Typography } from "../Typography/Typography";

export type DataItem = {
  /** Name/term — rendered as the label (left side in data-list, top in stacked). */
  label: ReactNode | string;
  /** Value/description — rendered as the description (right side in data-list, below in stacked). */
  value: ReactNode | string;
};

const dataList = tv({
  base: "flex flex-col",
  variants: {
    variant: {
      default: "gap-8",
      compact: "gap-4",
    },
  },
});

/**
 * Data list: a vertical list of name/value pairs.
 *
 * Each item renders as `<li><Typography label/><Typography value/></li>`.
 * Use `variant="compact"` for tighter spacing.
 */
export function DataList({
  items,
  variant = "default",
  className,
}: {
  items: DataItem[];
  variant?: "default" | "compact";
  className?: string;
}) {
  return (
    <ul className={cx(dataList({ variant }), className)}>
      {items.map((item, i) => (
        <li key={i}>
          <Typography preset="controlLabel" as="span">
            {item.label}
          </Typography>
          <Typography preset="intro" as="span">
            {item.value}
          </Typography>
        </li>
      ))}
    </ul>
  );
}
