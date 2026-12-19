import type { ReactNode } from "react";
import { cx } from "tailwind-variants/lite";
import { motion } from "motion/react";
import { revealRow, useReveal } from "../../lib/motion";

export type RevealListProps = {
  className?: string;
  children: ReactNode;
};

/**
 * Reveal list: a `<ul>` whose items reveal once when they scroll into view
 * (450ms, ease-out), honouring prefers-reduced-motion and print.
 * Items are rendered through `RevealList.Item`, which owns the `<motion.li>`.
 */
export function RevealList({ className, children }: RevealListProps) {
  return <ul className={className}>{children}</ul>;
}

export type RevealListItemProps = {
  className?: string;
  children: ReactNode;
};

/**
 * Reveal list item: renders `<motion.li>` with the reveal motion. Owned by
 * `RevealList` — never extracted as a standalone `<li>` component.
 */
export function RevealListItem({
  className,
  children,
}: RevealListItemProps) {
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
}

RevealList.Item = RevealListItem;
