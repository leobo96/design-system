// Typography roles for the site and the wiki. Each role maps to utilities
// built on the `--text-<role>` tokens: the shared ones come from
// @leobo96/design-system/theme.css, the site-specific ones from the site's
// site.css (loaded alongside the theme). Call sites pass a role and
// (optionally) the tag; they never pass size, weight or colour. A new look
// is a new role, not an override. Typography takes no className and no
// layout: wrap it in an element that carries the layout.
//
// Font family is a variant (serif / mono / inherit), not part of the role.
// The only override is `light`: text on a dark surface in light theme,
// which overrides the role's colour to `text-text-on-dark`.

import { cx, tv, type VariantProps } from "tailwind-variants/lite";
import type { ComponentPropsWithRef, ElementType } from "react";

const LABEL_CURRENT =
  "text-text-primary child-span:underline child-span:decoration-accent-primary child-span:underline-thickness-current child-span:underline-offset-current";

const LABEL_HOVER =
  "text-text-secondary hover:text-accent-text-small hover:child-span:underline hover:child-span:decoration-accent-primary hover:child-span:underline-thickness-hairline hover:child-span:underline-offset-link";

const RAIL_LINK_TEXT =
  "rail-640:whitespace-nowrap rail-compact:whitespace-nowrap";
/* The stack-name link and its static twin share one set of type classes. */
const STACK_NAME_TEXT =
  "underline-offset-link font-mono text-14 __leading-[0.04em] text-text-primary max-phone:text-13 max-phone:tracking-[-0.01em]";

const typography = tv({
  variants: {
    fontVariant: {
      serif: "font-serif",
      mono: "font-mono",
      inherit: "",
    },
    role: {
      // Shared roles (theme.css tokens)
      sectionHeading:
        "text-sectionHeading text-text-primary max-phone:text-sectionHeading-phone",
      body: "text-body text-text-primary",
      intro: "text-intro text-text-secondary",
      teaser: "text-teaser text-text-secondary",
      entryTitle: "text-entryTitle",
      entryTitleCompact: "text-entryTitleCompact",
      noteTitle: "italic text-noteTitle text-text-secondary",
      groupLabel: "text-groupLabel uppercase text-text-secondary",
      metaLabel: "text-metaLabel uppercase text-text-secondary",
      caption:
        "text-caption text-text-secondary max-phone:text-caption-phone",
      controlLabel: "text-controlLabel text-text-secondary",
      colophon: "italic text-colophon text-text-secondary",

      // Site-specific roles (site.css tokens)
      name: "text-name text-text-primary",
      jobTitle: "text-jobTitle text-text-primary",
      jobTitleSegment: "whitespace-nowrap",
      heroLine:
        "text-heroLine text-text-secondary max-phone:text-heroLine-phone",
      stackName: "text-stackName max-phone:text-stackName-phone",
      inlineLink: "",
      inventoryTitle: "text-inventoryTitle italic text-text-primary",
      inventoryTool: "text-inventoryTool text-text-secondary",
      bookTitle: "text-bookTitle",
      bookMeta: "text-bookMeta text-text-secondary",
      extIcon:
        "align-icon text-15 leading-[1] tracking-[0] icon-lead no-underline",
      extIconEntry:
        "align-icon text-15 leading-[1] tracking-[0] icon-lead no-underline group-hover/entry:text-accent-text-small group-focus-within/entry:text-accent-text-small",
      navItem:
        "font-normal text-size-inherit leading-[1] tracking-[0] __leading-[1.2] whitespace-nowrap narrow:tracking-[-0.05em] tiny:text-12 tiny:tracking-[-0.11em]",
      elsewhereLink:
        "font-normal text-size-inherit leading-[1] tracking-[0]",
      railHeading:
        "text-railHeading uppercase text-accent-text-small",
      clockLabel: "text-clockLabel text-text-secondary",
      clockTime: "text-clockTime text-text-primary",
      signatureMark: "text-signatureMark text-text-secondary",
      signatureNote: "italic text-signatureNote text-text-secondary",
      railMark: "text-railMark text-text-primary",
      railNote: "italic text-railNote text-text-secondary",

      // Utility presets: bare size/weight/color tuples without font family
      // (font-family comes from the fontVariant prop). Used when a component
      // needs a plain text size/colour and the semantic presets carry too
      // much baggage.
      microCaption: "text-12 text-text-primary",
      metaCaption: "text-13 text-text-primary",
      smallMeta: "text-13 text-text-secondary",
      label: "text-14 text-text-primary",
      labelMuted: "text-14 text-text-secondary",
      linkLabel: "text-16 text-text-primary",
      stackLabel: "text-14 uppercase text-text-secondary",
      chipLabel: "text-13 uppercase text-text-secondary",
      stackTitle: "text-24 font-semibold text-text-primary",

      // Block roles: the type context of a wrapper whose child carries the role proper.
      // They keep the wrapper's own line box (strut), so a wrapper never takes the
      // role's size by accident.
      flow: "",
      secondaryFlow: "text-text-secondary",
      sectionHeadingBlock: "text-sectionHeading text-text-primary",
      signatureNoteBlock:
        "text-16 text-text-secondary italic",
      jobTitleBlock: "text-jobTitle text-text-primary",
      heroLineBlock:
        "text-19 text-balance text-text-secondary max-phone:text-19 max-phone:tracking-[-0.005em]",
      bookTitleBlock: "text-13 font-normal text-text-primary",
      bookMetaBlock:
        "text-right whitespace-nowrap text-text-secondary max-phone:text-left max-phone:whitespace-normal",
      stackGroupBlock:
        "font-mono text-13 text-text-secondary uppercase",
      linkBlock: "text-inherit no-underline",
      stackNameStaticBlock: `${STACK_NAME_TEXT} no-underline`,
      stackNameLinkBlock: `${STACK_NAME_TEXT} underline decoration-accent-primary underline-thickness-hairline hover:text-accent-text-small group-hover/stack:text-accent-text-small max-phone:whitespace-nowrap tiny:whitespace-normal`,
      stackLineBlock: "__leading-[1.4] text-pretty text-text-secondary",
      inventoryTitleBlock: "text-text-secondary group-hover/sum:text-text-primary",
      inventoryToggleBlock:
        "__leading-[0.08em] text-13 whitespace-nowrap text-accent-text-small uppercase",
      inventoryLabelBlock: "whitespace-nowrap text-text-secondary",
      inventoryItemBlock:
        "__leading-[1.35] text-13 text-text-primary",
      toggle: "__leading-[1.0] text-13 tracking-[0.04em] text-text-primary",
      toggleLabelRail: "text-left rail-short:__leading-[1]",
      toggleLabelBar: "text-left narrow:whitespace-nowrap",
      railText: "text-14 __leading-[1.5] rail-compact:text-13",
      railMarkLink:
        "text-28 font-semibold text-text-primary no-underline rail-collapsed:text-24 rail-collapsed:whitespace-nowrap rail-479:text-24",
      railToggle:
        "text-13 __leading-[1] tracking-[0.02em] whitespace-nowrap text-text-secondary hover:text-accent-text-small",
      railChevron: "__leading-[0.7] text-20 italic",
      railNavLink: `no-underline ${RAIL_LINK_TEXT} ${LABEL_HOVER}`,
      railNavLinkCurrent: `no-underline ${RAIL_LINK_TEXT} ${LABEL_CURRENT}`,
      railElsewhereLink: `${RAIL_LINK_TEXT} underline decoration-accent-primary underline-thickness-hairline underline-offset-link text-text-secondary hover:text-accent-text-small`,
      railCue:
        "text-13 __leading-[1] text-text-secondary uppercase hover:text-accent-text-small",
      barNavText:
        "__leading-[1.2] text-13 whitespace-nowrap narrow:tracking-[-0.05em] tiny:text-12 tiny:tracking-[-0.11em]",
      barLink: "no-underline text-text-secondary",
      barLinkCurrent: `no-underline ${LABEL_CURRENT}`,
      skipLink:
        "whitespace-nowrap focus:text-13 focus:__leading-[1.2] focus:tracking-[0.08em] focus:text-text-primary focus:uppercase focus:underline focus:decoration-accent-primary focus:underline-thickness-hairline focus:underline-offset-link",
      footerText:
        "text-left text-text-secondary max-rail:text-text-on-dark print:text-text-secondary",
      footerSignatureMark:
        "text-24 font-semibold text-text-on-dark print:text-text-primary",
      footerSignatureNote:
        "text-16 text-text-on-dark-muted italic print:text-text-secondary",
      footerNav: "text-14 max-phone:text-13",
      footerLink:
        "text-accent-on-dark decoration-accent-on-dark hover:text-text-on-dark max-phone:whitespace-nowrap",
      footerColophon:
        "text-17 text-left text-text-secondary italic max-rail:text-text-on-dark rail:dark:text-text-footer-note print:text-text-secondary",
      clockRail:
        "text-13 text-text-secondary rail-collapsed:__leading-[1.35] rail-short:__leading-[1] rail-short:whitespace-nowrap rail-short:rail-collapsed:__leading-[1.35]",
      clockFooter:
        "text-13 text-text-on-dark not-italic first-span:text-text-on-dark-soft! last-span:text-text-on-dark!",
      accentMark: "text-vivid-once",
      linkPlain: "no-underline",
      figureCaption: "text-13 __leading-[1.45] text-text-secondary",
      metaBlock: "text-13 tracking-[0.03em] text-text-secondary uppercase",
      teaserBlock: "text-17 __leading-[1.55] text-text-secondary",
      figureLinkBlock: "text-13 __leading-[1.5]",
      entryTitleBlock: "__leading-[1.25] text-24 font-normal",
      entryTitleLinkedBlock: "__leading-[1.25] text-24 font-semibold",
      entryTitleCompactBlock:
        "__leading-[1.25] text-20 font-normal text-text-secondary italic",
      entryTitleCompactLinkedBlock:
        "__leading-[1.25] text-20 font-semibold text-text-primary",
      entryLink:
        "text-text-primary decoration-accent-primary underline-thickness-hairline transition-link duration-ledger ease-out hover:text-accent-text-small group-focus-within/entry:text-accent-text-small",
      segmentLink: "transition-link duration-ledger ease-out",
    },
  },
});

export type Role = NonNullable<VariantProps<typeof typography>["role"]>;

/** The role's classes, used internally by the Typography component. Not exported: consumers render `<Typography preset="role">` instead of applying role classes to a plain element. */
const typeRole = (role: Role) => typography({ role });

export type TypographyProps<T extends ElementType> = {
  preset: Role;
  /** Font family: serif (default), mono, or inherit. */
  fontVariant?: "serif" | "mono" | "inherit";
  /** Render on a dark surface in light theme: overrides text colour to `text-text-on-dark`. */
  light?: boolean;
  /** The element to render: a semantic tag (p, h1-h6, span, a, li, nav...). */
  as?: T;
} & Omit<ComponentPropsWithRef<T>, "as" | "className" | "preset">;

/**
 * Every textual element without a box of its own renders here: the role carries
 * size, leading, tracking, weight, case, decoration and text colour. It takes no
 * className and no layout: wrap it in an element that carries the layout.
 */
export function Typography<T extends ElementType = "p">({
  preset,
  fontVariant = "serif",
  light = false,
  as,
  ...props
}: TypographyProps<T>) {
  const Tag: ElementType = as ?? "p";
  return (
    <Tag
      {...props}
      className={cx(
        typography({ fontVariant }),
        typeRole(preset),
        light && "text-text-on-dark",
      )}
    />
  );
}
