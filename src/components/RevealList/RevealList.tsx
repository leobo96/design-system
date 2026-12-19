import type { ReactNode } from "react";
import { cx, tv } from "tailwind-variants/lite";
import { motion } from "motion/react";
import { revealRow, useReveal } from "../../lib/motion";

export type RevealListProps = {
  /** Underlying list element: `"ul"` (default) or `"ol"` for ordered lists. */
  as?: "ul" | "ol";
  children: ReactNode;
};

export type RevealListItemProps = {
  /** Look variant: `"default"` (plain), `"entry"` (ledger entry with hover), `"book"` (reading row). */
  variant?: "default" | "entry" | "book";
  /** Entry hover state: darkens the top border on hover/focus. */
  linked?: boolean;
  /** Compact entry: removes the top border on the 2nd item in a row. */
  compact?: boolean;
  /** Stack layout: item group with padding and last-column span. */
  stack?: boolean;
  children: ReactNode;
};

export type RevealListComponent = {
  (props: RevealListProps): ReactNode;
  Item: (props: RevealListItemProps) => ReactNode;
};

const entryItem = tv({
  base: "border-0 border-t border-dotted border-border-subtle first:border-t-0",
  variants: {
    variant: {
      default: "",
      entry: "entry duration-ledger ease-out transition-border-top-color",
      book: "group/row book-row",
    },
    linked: {
      true: "group/entry hover:border-t-border-hover focus-within:border-t-border-hover",
      false: "",
    },
    compact: {
      true: "nth-2:border-t-0 max-phone:nth-2:border-t",
      false: "",
    },
    stack: {
      true: "stack-item group/stack py-12 max-phone:py-8 max-phone:last:col-span-full",
      false: "",
    },
  },
  defaultVariants: { variant: "default", linked: false, compact: false, stack: false },
});

const RevealListItem = ({
  variant = "default",
  linked = false,
  compact = false,
  stack = false,
  children,
}: RevealListItemProps) => {
  const { ref, visible } = useReveal<HTMLLIElement>();
  return (
    <motion.li
      ref={ref}
      variants={revealRow}
      initial={visible ? "visible" : "hidden"}
      animate="visible"
      className={entryItem({ variant, linked, compact })}
    >
      {children}
    </motion.li>
  );
};

export const RevealList: RevealListComponent = Object.assign(
  ({ as = "ul", children }: RevealListProps) => {
    const Tag = as;
    return <Tag>{children}</Tag>;
  },
  { Item: RevealListItem }
);
