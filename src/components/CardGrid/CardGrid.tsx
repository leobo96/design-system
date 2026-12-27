// A grid of Cards: columns controls the desktop track count; phone overrides
// it on narrow viewports. Uses only theme.css tokens.
import type { ReactNode } from "react";
import { cx, tv, type VariantProps } from "tailwind-variants/lite";

const cardGrid = tv({
  base: "grid",
  variants: {
    variant: {
      flat: "gap-y-16",
    },
  },
  defaultVariants: { variant: "flat" },
});

export type CardGridProps = VariantProps<typeof cardGrid> & {
  columns?: 1 | 2;
  phone?: 1 | 2;
  children: ReactNode;
};

export function CardGrid({ columns = 2, phone = 1, children }: CardGridProps) {
  return (
    <div
      className={cx(
        cardGrid({ variant: "flat" }),
        `grid-cols-${phone} md:grid-cols-${columns}`,
      )}
    >
      {children}
    </div>
  );
}
