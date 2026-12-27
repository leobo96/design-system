import type { ElementType, ReactNode } from "react";

export type SlabProps = {
  children: ReactNode;
  /** Semantic element; "div" by default. */
  as?: "div" | "section" | "header" | "aside";
  id?: string;
  "aria-labelledby"?: string;
};

/**
 * The inverse block: dark on a light page, light on a dark one, for the toolkit
 * story and its code. It sets `data-theme="inverse"` inside itself, so every
 * token inside takes the opposite theme's value and no component needs a
 * variant. It sits inside the column, and on a phone runs to both edges of a
 * `LandingFrame`. It paints no padding: the caller lays out inside it.
 */
export function Slab({ children, as = "div", ...props }: SlabProps) {
  const Tag: ElementType = as;
  return (
    <Tag {...props} className="h-full max-phone:-mx-20">
      <div data-theme="inverse" className="h-full rounded-8 bg-surface-page text-text-primary max-phone:rounded-none">
        {children}
      </div>
    </Tag>
  );
}
