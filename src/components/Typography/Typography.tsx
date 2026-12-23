// Typography roles for the site and the wiki. Every role maps to a single
// `--text-<role>` token which carries font-size; `--text-<role>--line-height`
// carries line-height. Tailwind's `text-<role>` utility applies both.
//
// Size buckets (all roles within a bucket share one leading value):
//   tiny     12px   leading 1.2
//   small    13px   leading 1.3
//   regular  14px   leading 1.35
//
// Fluid / clamped sizes:
//   body         clamp(18px, 4vw, 19px)   leading 1.5
//   jobTitle     clamp(21px, 2.6vw, 26px) leading 1.1
//   sectionHeading clamp(27px, 4vw, 30px) leading 1.1
//   name         clamp(44px, 6vw, 64px)   leading 1.0
//
// Font family is orthogonal: fontVariant prop (serif / mono / inherit).
// Style modifiers are orthogonal: italic prop, uppercase prop.
// The only override is `light`: text on a dark surface in light theme.
// Color comes from the tone prop (inherit leaves it to the wrapper);
// layout classes stay on the wrapper.

import { tv, type VariantProps } from "tailwind-variants/lite";
import type { ComponentPropsWithRef, ElementType } from "react";

const LABEL_CURRENT =
  "text-text-primary child-span:underline child-span:decoration-accent-primary child-span:underline-thickness-current child-span:underline-offset-current";

const LABEL_HOVER =
  "text-text-secondary hover:text-accent-text-small hover:child-span:underline hover:child-span:decoration-accent-primary hover:child-span:underline-thickness-hairline hover:child-span:underline-offset-link";

const RAIL_LINK_TEXT =
  "rail-640:whitespace-nowrap rail-compact:whitespace-nowrap";

const typography = tv({
  variants: {
    fontVariant: {
      serif: "font-serif",
      mono: "font-mono",
      inherit: "",
    },
    italic: {
      true: "italic",
    },
    uppercase: {
      true: "uppercase",
    },
    role: {
      // Size buckets
      tiny: "text-tiny",
      small: "text-small",
      regular: "text-regular",

      // Fluid / clamped sizes
      body: "text-body",
      jobTitle: "text-jobTitle",
      sectionHeading: "text-sectionHeading",
      name: "text-name",
    },
    tone: {
      primary: "text-text-primary",
      secondary: "text-text-secondary",
      inherit: "",
      onDark: "text-text-on-dark",
    },
  },
  compoundVariants: [
    { italic: true, class: "italic" },
    { uppercase: true, class: "uppercase" },
  ],
});

export type Role = NonNullable<VariantProps<typeof typography>["role"]>;

export type TypographyProps<T extends ElementType = "p"> = {
  preset: Role;
  /** Font family: serif (default), mono, or inherit. */
  fontVariant?: "serif" | "mono" | "inherit";
  /** Render text in italics. Orthogonal to role and fontVariant. */
  italic?: boolean;
  /** Render text in uppercase. Orthogonal to role and fontVariant. */
  uppercase?: boolean;
  /** Text colour: primary (default), secondary, or inherit from the wrapper (links, chips). */
  tone?: "primary" | "secondary" | "inherit";
  /** Render on a dark surface in light theme: overrides `tone` with `text-text-on-dark`. */
  light?: boolean;
  /** The element to render: a semantic tag (p, h1-h6, span, a, li, nav...). */
  as?: T;
} & Omit<ComponentPropsWithRef<T>, "as" | "className" | "preset">;

/**
 * Every textual element without a box of its own renders here: the role carries
 * size and line-height. Font-family comes from fontVariant; style from italic/
 * uppercase; colour from the role's text-* utility. It takes no className and
 * no layout: wrap it in an element that carries the layout.
 */
export function Typography<T extends ElementType = "p">({
  preset,
  fontVariant = "serif",
  italic = false,
  uppercase = false,
  light = false,
  tone = "primary",
  as,
  ...props
}: TypographyProps<T>) {
  const Tag: ElementType = as ?? "p";
  return (
    <Tag
      {...props}
      className={typography({
        fontVariant,
        italic,
        uppercase,
        role: preset,
        tone: light ? "onDark" : tone,
      })}
    />
  );
}
