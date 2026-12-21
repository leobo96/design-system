// Typography roles for the site and the wiki. Every role maps to a single
// `--text-<role>` token which carries font-size; `--text-<role>--leading`
// carries line-height. Tailwind's `text-<role>` utility applies both.
//
// Size buckets (all roles within a bucket share one leading value):
//   tiny     12px   leading 1.2
//   small    13px   leading 1.3
//   regular  14px   leading 1.35
//   medium   16px   leading 1.45
//   large    17px   leading 1.5
//   xlarge   20px   leading 1.3
//   huge     24px   leading 1.25
//   gigantic 28px   leading 1.1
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
// Color is carried by the role's text-* utility (text-text-primary,
// text-text-secondary, etc.); layout classes stay on the wrapper.

import { cx, tv, type VariantProps } from "tailwind-variants/lite";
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
      tiny: "text-tiny text-text-primary",
      small: "text-small text-text-primary",
      regular: "text-regular text-text-primary",
      medium: "text-medium text-text-primary",
      large: "text-large text-text-primary",
      xlarge: "text-xlarge text-text-primary",
      huge: "text-huge text-text-primary",
      gigantic: "text-gigantic text-text-primary",

      // Fluid / clamped sizes
      body: "text-body text-text-primary",
      jobTitle: "text-jobTitle text-text-primary",
      sectionHeading: "text-sectionHeading text-text-primary",
      name: "text-name text-text-primary",
    },
  },
  compoundVariants: [
    { italic: true, class: "italic" },
    { uppercase: true, class: "uppercase" },
  ],
});

export type Role = NonNullable<VariantProps<typeof typography>["role"]>;

/** The role's classes, used internally by the Typography component. Not exported: consumers render `<Typography preset="role">` instead of applying role classes to a plain element. */
const typeRole = (role: Role) => typography({ role });

export type TypographyProps<T extends ElementType = "p"> = {
  preset: Role;
  /** Font family: serif (default), mono, or inherit. */
  fontVariant?: "serif" | "mono" | "inherit";
  /** Render text in italics. Orthogonal to role and fontVariant. */
  italic?: boolean;
  /** Render text in uppercase. Orthogonal to role and fontVariant. */
  uppercase?: boolean;
  /** Render on a dark surface in light theme: overrides the role's colour to `text-text-on-dark`. */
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
  as,
  ...props
}: TypographyProps<T>) {
  const Tag: ElementType = as ?? "p";
  return (
    <Tag
      {...props}
      className={cx(
        typography({ fontVariant, italic, uppercase, role: preset }),
        light && "text-text-on-dark",
      )}
    />
  );
}
