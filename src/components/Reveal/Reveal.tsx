import type { ReactNode } from "react";
import { motion } from "motion/react";
import { revealRow, useReveal, motionReduced } from "../../lib/motion";

export type RevealProps = {
  /** Element to render (defaults to `div`). */
  as?: "div" | "span" | "h1" | "h2" | "h3" | "p" | "li";
  /** Optional motion variants (defaults to `revealRow`). */
  variants?: unknown;
  className?: string;
  /** Set to false to skip the enter/reveal entirely (static). */
  reveal?: boolean;
  children: ReactNode;
};

/**
 * Generic motion wrapper: renders a `motion` element with reveal-on-scroll
 * (450ms, ease-out), honouring prefers-reduced-motion and print.
 * Owned by design-system — sites never import `motion` directly.
 */
export function Reveal({
  as = "div",
  variants,
  className,
  reveal = true,
  children,
}: RevealProps) {
  const { ref, visible } = useReveal();
  const Tag = (motion as any)[as];
  const initial = reveal ? (visible ? "visible" : "hidden") : "visible";
  return (
    <Tag
      ref={ref}
      variants={variants ?? revealRow}
      initial={initial}
      animate="visible"
      className={className}
    >
      {children}
    </Tag>
  );
}
