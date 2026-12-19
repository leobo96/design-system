import type { ReactNode } from "react";
import { cx } from "tailwind-variants/lite";
import { motion } from "motion/react";
import { revealRow, useReveal } from "../../lib/motion";

export type RevealListProps = {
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
  ({ className, children }: RevealListProps) => (
    <ul className={className}>{children}</ul>
  ),
  { Item: RevealListItem }
);
