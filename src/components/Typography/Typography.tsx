// Typography roles for the site and the wiki. Each role maps to utilities
// built on the `--text-<role>` tokens: the shared ones come from
// @leobo96/design-system/theme.css, the site-specific ones from the site's
// site.css (loaded alongside the theme). Call sites pass a role and
// (optionally) the tag; they never pass size, weight or colour. A new look
// is a new role, not an override. Typography takes no className and no
// layout: wrap it in an element that carries the layout.
// 
// Typography convention: every `--text-<role>` token defines font-size, and
// every `--text-<role>--leading` token defines line-height. Tailwind's
// `text-<role>` utility automatically applies both (via __leading). Never use
// inline `__leading-[N]` or `leading-N` classes — always declare a
// `--text-<role>--leading` token and use `text-<role>`. Font-family comes from
// fontVariant prop or element class (font-serif, font-mono), never from the
// text token itself.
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
  "underline-offset-link font-mono text-stackName __leading-[0.04em] text-text-primary max-phone:text-stackName-phone max-phone:tracking-[-0.01em]";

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
        "align-icon text-extIcon leading-[1] tracking-0 icon-lead no-underline",
      extIconEntry:
        "align-icon text-extIcon leading-[1] tracking-0 icon-lead no-underline group-hover/entry:text-accent-text-small group-focus-within/entry:text-accent-text-small",
      navItem:
        "font-normal text-size-inherit leading-[1] tracking-0 whitespace-nowrap narrow:tracking-[-0.05em] tiny:text-tiny tiny:tracking-[-0.11em]",
      elsewhereLink:
        "font-normal text-size-inherit leading-[1] tracking-0",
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
      microCaption: "text-microCaption text-text-primary",
      metaCaption: "text-metaCaption text-text-primary",
      smallMeta: "text-smallMeta text-text-secondary",
      label: "text-label text-text-primary",
      labelMuted: "text-labelMuted text-text-secondary",
      linkLabel: "text-linkLabel text-text-primary",
      stackLabel: "text-stackLabel uppercase text-text-secondary",
      chipLabel: "text-chipLabel uppercase text-text-secondary",
      stackTitle: "text-stackTitle font-semibold text-text-primary",

      // Block roles: the type context of a wrapper whose child carries the role proper.
      // They keep the wrapper's own line box (strut), so a wrapper never takes the
      // role's size by accident.
      flow: "",
      secondaryFlow: "text-text-secondary",
      sectionHeadingBlock: "text-sectionHeading text-text-primary",
      signatureNoteBlock:
        "text-signatureNoteBlock text-text-secondary italic",
      jobTitleBlock: "text-jobTitle text-text-primary",
      heroLineBlock:
        "text-heroLineBlock text-balance text-text-secondary max-phone:text-heroLineBlock max-phone:tracking-[-0.005em]",
      bookTitleBlock: "text-bookTitleBlock font-normal text-text-primary",
      bookMetaBlock:
        "text-right whitespace-nowrap text-text-secondary max-phone:text-left max-phone:whitespace-normal",
      stackGroupBlock:
        "font-mono text-stackGroupBlock text-text-secondary uppercase",
      linkBlock: "text-inherit no-underline",
      stackNameStaticBlock: `${STACK_NAME_TEXT} no-underline`,
      stackNameLinkBlock: `${STACK_NAME_TEXT} underline decoration-accent-primary underline-thickness-hairline hover:text-accent-text-small group-hover/stack:text-accent-text-small max-phone:whitespace-nowrap tiny:whitespace-normal`,
      stackLineBlock: "text-stackLineBlock text-pretty text-text-secondary",
      inventoryTitleBlock: "text-text-secondary group-hover/sum:text-text-primary",
      inventoryToggleBlock:
        "text-inventoryToggleBlock whitespace-nowrap text-accent-text-small uppercase",
      inventoryLabelBlock: "whitespace-nowrap text-text-secondary",
      inventoryItemBlock:
        "text-inventoryItemBlock text-text-primary",
      toggle:
        "text-toggle tracking-40 text-text-primary",
      toggleLabelRail: "text-left rail-short:__leading-[1]",
      toggleLabelBar: "text-left narrow:whitespace-nowrap",
      railText: "text-railText rail-compact:text-railText",
      railMarkLink:
        "text-railMarkLink font-semibold text-text-primary no-underline rail-collapsed:text-railMarkLink rail-collapsed:whitespace-nowrap rail-479:text-railMarkLink",
      railToggle:
        "text-railToggle tracking-20 whitespace-nowrap text-text-secondary hover:text-accent-text-small",
      railChevron: "text-railChevron italic",
      railNavLink: `no-underline ${RAIL_LINK_TEXT} ${LABEL_HOVER}`,
      railNavLinkCurrent: `no-underline ${RAIL_LINK_TEXT} ${LABEL_CURRENT}`,
      railElsewhereLink: `${RAIL_LINK_TEXT} underline decoration-accent-primary underline-thickness-hairline underline-offset-link text-text-secondary hover:text-accent-text-small`,
      railCue:
        "text-railCue text-text-secondary uppercase hover:text-accent-text-small",
      barNavText:
        "text-barNavText whitespace-nowrap narrow:tracking-[-0.05em] tiny:text-tiny tiny:tracking-[-0.11em]",
      barLink: "no-underline text-text-secondary",
      barLinkCurrent: `no-underline ${LABEL_CURRENT}`,
      skipLink:
        "whitespace-nowrap focus:text-skipLink focus:text-text-primary focus:uppercase focus:underline focus:decoration-accent-primary focus:underline-thickness-hairline focus:underline-offset-link",
      footerText:
        "text-left text-text-secondary max-rail:text-text-on-dark print:text-text-secondary",
      footerSignatureMark:
        "text-footerSignatureMark font-semibold text-text-on-dark print:text-text-primary",
      footerSignatureNote:
        "text-footerSignatureNote text-text-on-dark-muted italic print:text-text-secondary",
      footerNav: "text-footerNav max-phone:text-footerNav",
      footerLink:
        "text-accent-on-dark decoration-accent-on-dark hover:text-text-on-dark max-phone:whitespace-nowrap",
      footerColophon:
        "text-footerColophon text-left text-text-secondary italic max-rail:text-text-on-dark rail:dark:text-text-footer-note print:text-text-secondary",
      clockRail:
        "text-clockRail text-text-secondary rail-collapsed:text-clockRail rail-short:whitespace-nowrap rail-short:rail-collapsed:text-clockRail",
      clockFooter:
        "text-clockFooter text-text-on-dark not-italic first-span:text-text-on-dark-soft! last-span:text-text-on-dark!",
      accentMark: "text-vivid-once",
      linkPlain: "no-underline",
      figureCaption: "text-figureCaption text-text-secondary",
      metaBlock: "text-metaBlock tracking-30 text-text-secondary uppercase",
      teaserBlock: "text-teaserBlock text-text-secondary",
      figureLinkBlock: "text-figureLinkBlock",
      entryTitleBlock: "text-entryTitleBlock font-normal",
      entryTitleLinkedBlock: "text-entryTitleBlock font-semibold",
      entryTitleCompactBlock:
        "text-entryTitleCompactBlock font-normal text-text-secondary italic",
      entryTitleCompactLinkedBlock:
        "text-entryTitleCompactBlock font-semibold text-text-primary",
      entryLink:
        "text-text-primary decoration-accent-primary underline-thickness-hairline transition-link duration-ledger ease-out hover:text-accent-text-small group-focus-within/entry:text-accent-text-small",
      segmentLink: "transition-link duration-ledger ease-out",
    },
  },
});

export type Role = NonNullable<VariantProps<typeof typography>["role"]>;

/** The role's classes, used internally by the Typography component. Not exported: consumers render `<Typography preset="role">` instead of applying role classes to a plain element. */
const typeRole = (role: Role) => typography({ role });

export type TypographyProps<T extends ElementType = "p"> = {
  preset: Role;
  /** Font family: serif (default), mono, or inherit. */
  fontVariant?: "serif" | "mono" | "inherit";
  /** Render on a dark surface in light theme: overrides the role's colour to `text-text-on-dark`. */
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
