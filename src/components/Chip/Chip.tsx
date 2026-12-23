import type { ReactNode } from "react";
import { tv, type VariantProps } from "tailwind-variants/lite";
import { Typography } from "../Typography/Typography";

const chip = tv({
  base: "inline-block rounded-2 border border-border-subtle px-8 py-2 text-small uppercase tracking-80 text-text-secondary",
  variants: {
    variant: {
      default: "",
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
      <Typography preset="small" fontVariant="mono" tone="inherit" as="span">{children}</Typography>
    </span>
  );
}