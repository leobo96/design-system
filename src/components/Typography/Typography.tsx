// Shared Typography roles. Each role maps to utilities built on the
// `--text-<role>` tokens in theme.css. Call sites pass a role and (optionally)
// the tag; they never pass size, weight or colour. A new look is a new role,
// not an override.

import type { ComponentPropsWithRef, ElementType } from "react";
import { tv, type VariantProps } from "tailwind-variants/lite";

// Roles defined in theme.css (@leobo96/design-system). Site-specific roles
// (--text-name, --text-heroLine, --text-stackName, ...) live in the site's own
// typography and are not part of the shared component library.
const typography = tv({
  variants: {
    role: {
      sectionHeading:
        "font-serif text-sectionHeading text-text-primary max-phone:text-sectionHeading-phone",
      body: "font-serif text-body text-text-primary",
      intro: "font-serif text-intro text-text-secondary",
      teaser: "font-serif text-teaser text-text-secondary",
      entryTitle: "font-serif text-entryTitle text-text-primary",
      entryTitleCompact: "font-serif text-entryTitleCompact text-text-primary",
      noteTitle: "font-serif text-noteTitle italic text-text-secondary",
      groupLabel: "font-mono text-groupLabel uppercase text-text-secondary",
      metaLabel: "font-mono text-metaLabel uppercase text-text-secondary",
      caption: "font-serif text-caption text-text-secondary max-phone:text-caption-phone",
      controlLabel: "font-mono text-controlLabel text-text-secondary",
      colophon: "font-serif text-colophon italic text-text-secondary",
    },
  },
});

export type Role = NonNullable<VariantProps<typeof typography>["role"]>;

/** The role's classes, used internally by the Typography component. Not exported. */
const typeRole = (role: Role) => typography({ role });

export type TypographyProps<T extends ElementType> = {
  preset: Role;
  /** The element to render: a semantic tag (p, h1-h6, span, a, li, nav...). */
  as?: T;
} & Omit<ComponentPropsWithRef<T>, "as" | "className" | "preset">;

/**
 * Every textual element without a box of its own renders here: the role carries
 * font, size, leading, tracking, case, decoration and text colour. It takes no
 * className and no layout: wrap it in an element that carries the layout.
 */
export function Typography<T extends ElementType = "p">({
  preset,
  as,
  ...props
}: TypographyProps<T>) {
  const Tag: ElementType = as ?? "p";
  return <Tag {...props} className={typeRole(preset)} />;
}
