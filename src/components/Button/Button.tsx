import type { ButtonHTMLAttributes, ReactNode } from "react";
import { tv } from "tailwind-variants/lite";

const button = tv({
  base: "inline-flex min-h-44 items-center justify-center rounded-2 border border-border-subtle px-12 font-mono text-13 text-text-primary transition-colors hover:border-text-primary",
});

export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
  children: ReactNode;
};

export function Button({ children, ...props }: ButtonProps) {
  return (
    <button type="button" {...props} className={button()}>
      {children}
    </button>
  );
}
