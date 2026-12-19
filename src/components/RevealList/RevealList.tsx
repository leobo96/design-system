import type { ReactNode } from "react";
import { cx } from "tailwind-variants/lite";
import { motion } from "motion/react";
import { revealRow, useReveal } from "../../lib/motion";

export type RevealListProps = {
  /** Underlying list element: `"ul"` (default) or `"ol"` for ordered lists. */
  as?: "ul" | "ol";
  className?: string;
  children: ReactNode;
};

export type RevealListItemProps = {
  className?: string;
  children: ReactNode;
};

export type RevealListComponent = {
  (props: RevealListProps): ReactNode;
  Item: (props: RevealListItemProps) => ReactNode;
};

const RevealListItem = ({ className, children }: RevealListItemProps) => {
  const { ref, visible } = useReveal();
  return (
    <motion.li
      ref={ref}
      variants={revealRow}
      initial={visible ? "visible" : "hidden"}
      animate="visible"
      className={className}
    >
      {children}
    </motion.li>
  );
};

export const RevealList: RevealListComponent = Object.assign(
  ({ as = "ul", className, children }: RevealListProps) => {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  },
  { Item: RevealListItem }
);
