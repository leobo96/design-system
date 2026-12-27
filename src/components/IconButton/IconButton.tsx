import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";

/** The bordered 44px box every header and rail control sits in. */
export const CONTROL_BOX =
  "inline-flex h-44 min-w-44 flex-none cursor-pointer items-center justify-center gap-8 rounded-8 border border-border-subtle bg-transparent px-8 font-mono text-small text-text-primary transition-colors duration-hover ease-out hover:border-text-primary active:bg-surface-card";

export type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "aria-label"> & {
  /** Accessible name, already translated. */
  label: string;
  /** The glyph, e.g. `<Icon id="search" />`. */
  children: ReactNode;
  ref?: Ref<HTMLButtonElement>;
};

export function IconButton({ label, children, ...props }: IconButtonProps) {
  return (
    <button type="button" aria-label={label} title={label} {...props} className={CONTROL_BOX}>
      {children}
    </button>
  );
}
