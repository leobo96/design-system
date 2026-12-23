import type { ButtonHTMLAttributes, ReactNode } from "react";
import { tv } from "tailwind-variants/lite";
import { Typography } from "../Typography/Typography";

const button = tv({
  base: "inline-flex min-h-44 items-center justify-center rounded-2 border border-border-subtle bg-transparent px-12 transition-colors hover:border-text-primary",
});

export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
  children: ReactNode;
};

export function Button({ children, ...props }: ButtonProps) {
  return (
    <button type="button" {...props} className={button()}>
      <Typography preset="small" fontVariant="mono" as="span">{children}</Typography>
    </button>
  );
}