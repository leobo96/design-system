import type { ReactNode } from "react";
import { motion } from "motion/react";
import { motionReduced } from "../../lib/motion";

export type RevealProps = {
  /** Element to render (defaults to `div`). */
  as?: "div" | "span" | "h1" | "h2" | "h3" | "p";
  /** Motion variants (e.g. `heroContainer` / `heroChild`). */
  variants?: unknown;
  /** Initial motion state (defaults to `"hidden"`). */
  initial?: string;
  /** Target motion state (defaults to `"visible"`). */
  animate?: string;
  className?: string;
  children: ReactNode;
};

/**
 * Generic motion wrapper: renders a `motion` element whose entrance is owned
 * by design-system. Honours `prefers-reduced-motion` and print (renders
 * static, no enter animation). Sites never import `motion` directly.
 */
export function Reveal({
  as = "div",
  variants,
  initial = "hidden",
  animate = "visible",
  className,
  children,
}: RevealProps) {
  const reduced = motionReduced();
  const Tag = (motion as any)[as];
  return (
    <Tag
      variants={variants}
      initial={reduced ? "visible" : initial}
      animate={animate}
      className={className}
    >
      {children}
    </Tag>
  );
}
