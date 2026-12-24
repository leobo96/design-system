import type { ReactNode } from "react";
import { tv, type VariantProps } from "tailwind-variants/lite";
import { Typography } from "../Typography/Typography";

const chip = tv({
  base: "inline-flex rounded-8 border border-border-subtle px-8 py-2",
  variants: {
    variant: {
      default: "text-text-secondary",
      guide: "border-current text-accent-text-small",
    },
  },
  defaultVariants: { variant: "default" },
});

export type ChipProps = VariantProps<typeof chip> & {
  children: ReactNode;
};

export function Chip({ variant, children }: ChipProps) {
  return (
    <span className={chip({ variant })}>
      <Typography preset="small" fontVariant="mono" uppercase spaced tone="inherit" as="span">{children}</Typography>
    </span>
  );
}