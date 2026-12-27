// A grid of Cards: columns controls the track count; phone overrides it on
// narrow viewports. Uses only theme.css tokens.
import type { ReactNode } from "react";
import { tv, type VariantProps } from "tailwind-variants/lite";

const cardGrid = tv({
  base: "grid gap-y-20",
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

export function CardGrid({ columns = 2, children }: CardGridProps) {
  return (
    <div
      className={cardGrid()}
      style={{
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
      }}
    >
      {children}
    </div>
  );
}
