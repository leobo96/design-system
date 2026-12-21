---
name: Marginalia design system
description: >-
  The core Marginalia theme shared by every personal project (site, wiki):
  warm Carta paper, near-black Nero notte text, one Blu Mediterraneo accent.
  Light is the base; dark is a full token remap (Carbone page, Sabbia text,
  Turchese Vivo accent) behind a toggle. Newsreader serif carries the page,
  the system mono family carries labels. Tailwind v4, no default tokens.
colors:
  light:
    surface-page: "oklch(0.927 0.018 81.3)"        # Carta #EDE6DA
    surface-card: "oklch(0.854 0.017 79.3)"        # Sabbia pallida #D5CEC3
    surface-dark: "oklch(0.287 0.011 319.5)"       # Carbone #2D292E
    text-primary: "oklch(0.174 0.013 300.3)"       # Nero notte #110F15
    text-secondary: "oklch(0.404 0.02 52.1)"       # Bruno scuro #52463F
    text-on-dark: "oklch(0.854 0.017 79.3)"        # Sabbia pallida #D5CEC3
    accent-primary: "oklch(0.578 0.125 246.6)"     # Blu Mediterraneo #2F7FBF
    accent-on-dark: "oklch(0.675 0.102 208.5)"     # Turchese Vivo #35A8B8
    vivid-once: "oklch(0.536 0.165 351.7)"         # Magenta scuro #B03A78
    accent-fill: "oklch(0.507 0.106 245.7)"        # Blu scuro #276A9E
    accent-text-small: "oklch(0.507 0.106 245.7)"  # Blu scuro, Carta only
    state-error: "oklch(0.5 0.2 30)"            # red
    state-success: "oklch(0.5 0.15 140)"        # green
    border-subtle: "oklch(0.174 0.013 300.3 / 0.16)"   # hairlines read
    focus-ring: "oklch(0.578 0.125 246.6)"             # Blu Mediterraneo #2F7FBF
    border-on-dark: "oklch(0.854 0.017 79.3 / 0.24)"
    toggle-track: "var(--color-text-secondary)"        # Bruno scuro #52463F
    toggle-track-on: "var(--color-accent-primary)"  # Blu Mediterraneo #2F7FBF
    toggle-knob-on: "oklch(0.675 0.102 208.5)"     # Turchese Vivo #35A8B8
  dark:
    surface-page: "oklch(0.287 0.011 319.5)"       # Carbone #2D292E
    surface-card: "oklch(0.335 0.012 314.7)"       # #39353B, one step lighter
    surface-dark: "oklch(0.255 0.011 319.5)"       # dark slab raised toward Carbone
    text-primary: "oklch(0.854 0.017 79.3)"        # Sabbia pallida
    text-secondary: "oklch(0.76 0.008 80)"         # #BBB6B1
    text-on-dark: "oklch(0.854 0.017 79.3)"
    accent-primary: "oklch(0.675 0.102 208.5)"     # Turchese Vivo
    accent-text-small: "oklch(0.675 0.102 208.5)"  # blue text remaps to turquoise
    vivid-once: "oklch(0.68 0.131 351)"            # magenta, desaturated ~20%
    accent-fill: "oklch(0.507 0.106 245.7)"        # unchanged from light
    state-error: "oklch(0.6 0.2 30)"              # brighter red on dark
    state-success: "oklch(0.6 0.15 140)"          # brighter green on dark
    border-subtle: "oklch(0.854 0.017 79.3 / 0.24)"
    focus-ring: "oklch(0.675 0.102 208.5)"           # Turchese Vivo #35A8B8
    toggle-track: "var(--color-text-secondary)"           # Bruno scuro, dark
    toggle-track-on: "var(--color-accent-primary)"    # Turchese Vivo, dark
    # Inherited unchanged from light (not redeclared in dark CSS):
    # accent-on-dark, border-on-dark, toggle-knob-on, focus-ring-on-dark.
typography:
  serif:
    fontFamily: '"Newsreader", Georgia, "Times New Roman", serif'
    fontWeight: "400, 600 + italic 400"   # inlined woff2 subsets, OFL
  mono:
    fontFamily: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace'
    fontWeight: 400                       # system family list, labels only
spacing:
  section-y: 72px
  space-0: 0px
  space-2: 2px
  space-4: 4px
  space-8: 8px
  space-12: 12px
  space-16: 16px
  space-20: 20px
  space-24: 24px
  space-28: 28px
  space-32: 32px
  space-40: 40px
  space-44: 44px
  space-48: 48px
  space-56: 56px
  space-64: 64px
  space-72: 72px
size:
  size-0: 0px
  size-1: 1px
  size-3: 3px
  size-9: 9px
  size-12: 12px
  size-14: 14px
  size-18: 18px
  size-24: 24px
  size-28: 28px
  size-30: 30px
  size-36: 36px
  size-40: 40px
  size-44: 44px
  size-48: 48px
  size-56: 56px
  size-sidebar-width: 256px
  size-toc-width: 192px
  size-page-width: 1152px
scales:
  text:
  text-role:
    sectionHeading: "clamp(27px, 4vw, 30px)"
    sectionHeading--leading: "1.1"
    sectionHeading-phone: "27px"
    sectionHeading-phone--leading: "1.1"
    body: "clamp(18px, 4vw, 19px)"
    body--leading: "1.5"
    intro: "19px"
    intro--leading: "1.5"
    teaser: "17px"
    teaser--leading: "1.5"
    entryTitle: "24px"
    entryTitle--leading: "1.25"
    entryTitleCompact: "20px"
    entryTitleCompact--leading: "1.25"
    noteTitle: "20px"
    noteTitle--leading: "1.25"
    sectionTitle: "24px"
    sectionTitle--leading: "1.25"
    metaLabel: "13px"
    metaLabel--leading: "1.3"
    caption: "16px"
    caption--leading: "1.45"
    caption-phone: "15px"
    caption-phone--leading: "1.45"
    controlLabel: "13px"
    controlLabel--leading: "1.3"
    colophon: "17px"
    colophon--leading: "1.4"
    linkLabel: "16px"
    linkLabel--leading: "1.5"
    label: "14px"
    label--leading: "1.35"
    labelMuted: "14px"
    labelMuted--leading: "1.35"
    metaCaption: "13px"
    metaCaption--leading: "1.3"
    smallMeta: "13px"
    smallMeta--leading: "1.3"
    microCaption: "12px"
    microCaption--leading: "1.2"
    name: "clamp(44px, 6vw, 64px)"
    name--leading: "1.0"
    jobTitle: "clamp(21px, 2.6vw, 26px)"
    jobTitle--leading: "1.1"
    promoLine: "20px"
    promoLine--leading: "1.55"
    sectionName: "14px"
    sectionName--leading: "1.65"
    inventoryTitle: "20px"
    inventoryTitle--leading: "1.3"
    inventoryTool: "13px"
    inventoryTool--leading: "1.35"
    bookTitle: "20px"
    bookTitle--leading: "1.3"
    bookMeta: "13px"
    bookMeta--leading: "1.5"
    navHeading: "13px"
    navHeading--leading: "1.5"
    navBadge: "28px"
    navBadge--leading: "1.1"
    navNote: "16px"
    navNote--leading: "1.3"
    clockLabel: "13px"
    clockLabel--leading: "1.0"
    clockTime: "13px"
    clockTime--leading: "1.0"
    signatureBadge: "24px"
    signatureBadge--leading: "1.1"
    signatureNote: "16px"
    signatureNote--leading: "1.3"
    navText: "14px"
    navText--leading: "1.5"
    footerText: "14px"
    footerText--leading: "1.5"
    footerNav: "14px"
    footerNav--leading: "1.2"
    footerSignatureBadge: "24px"
    footerSignatureBadge--leading: "1.0"
    footerSignatureNote: "16px"
    footerSignatureNote--leading: "1.3"
    footerColophon: "17px"
    footerColophon--leading: "1.45"
    figureCaption: "13px"
    figureCaption--leading: "1.45"
    metaBlock: "13px"
    metaBlock--leading: "1.3"
    teaserBlock: "17px"
    teaserBlock--leading: "1.55"
    figureLinkBlock: "13px"
    figureLinkBlock--leading: "1.5"
    entryTitleBlock: "24px"
    entryTitleBlock--leading: "1.25"
    groupLabel: "14px"
    groupLabel--leading: "1.2"
    extIcon: "15px"
    extIcon--leading: "1.0"
    signatureNoteBlock: "16px"
    signatureNoteBlock--leading: "1.3"
    promoLineBlock: "19px"
    promoLineBlock--leading: "1.55"
    bookTitleBlock: "13px"
    bookTitleBlock--leading: "1.3"
    sectionGroupBlock: "13px"
    sectionGroupBlock--leading: "1.3"
    sectionLineBlock: "14px"
    sectionLineBlock--leading: "1.4"
    inventoryToggleBlock: "13px"
    inventoryToggleBlock--leading: "1.3"
    inventoryItemBlock: "13px"
    inventoryItemBlock--leading: "1.35"
    toggle: "13px"
    toggle--leading: "1.0"
    navBadgeLink: "28px"
    navBadgeLink--leading: "1.1"
    navToggle: "13px"
    navToggle--leading: "1.0"
    navChevron: "20px"
    navChevron--leading: "0.7"
    navCue: "13px"
    navCue--leading: "1.0"
    barNavText: "13px"
    barNavText--leading: "1.2"
    skipLink: "13px"
    skipLink--leading: "1.2"
    tiny--leading: "1.2"
    tiny: "12px"
    small: "13px"
    small--leading: "1.3"
    regular: "14px"
    regular--leading: "1.35"
  leading:
  tracking:
    0: "0em"
    20: "0.02em"
    30: "0.03em"
    40: "0.04em"
    80: "0.08em"
    120: "0.12em"
    140: "0.14em"
  font-weight:
  radius:
    1: "1px"
    2: "2px"
    4: "4px"
    7: "7px"
    9: "9px"
    button: "8px"
  container:
  aspect:
  shadow:
    knob-edge: "inset 0 0 0 1.5px var(--color-text-primary)"
  z-index:
  opacity:
  scale:
  outline-offset:
  underline-offset:
  underline-thickness:
  vertical-align:
  duration:
    hover: "150ms"
  transition-property:
  animation-delay:
  grid-columns:
  grid-areas:
  mixed-colours:
    border-on-dark-strong: "color-mix(in oklch, var(--color-text-on-dark) 36%, transparent)"
    text-on-dark-muted: "color-mix(in oklch, var(--color-text-on-dark) 78%, transparent)"
breakpoints:
  width: [1024, 640, 430, 340]
rules:
  - {"id": "R-light-first", "rule": "Light is the base. Dark is a full token remap behind a persisted toggle (`[data-theme=\"dark\"]`), never taken from the OS colour scheme, and absent without JS.", "applies": "Theme"}
  - {"id": "R-two-voice", "rule": "Serif is the book (names, titles, prose). Mono is the annotation (nav, labels, captions). No sans, no third family.", "applies": "Type"}
  - {"id": "R-magenta-once", "rule": "`vivid-once` is one accent rule or mark per page. Never a background, never body text, never a second vivid colour.", "applies": "Colour"}
  - {"id": "R-flat", "rule": "No shadows, cards or gradients. To stand out, change surface or type.", "applies": "All surfaces"}
  - {"id": "R-one-link-dialect", "rule": "All content and external links share one underline (1px, 3px offset, accent). Internal navigation is the only exception.", "applies": "Links"}
  - {"id": "R-touch-targets", "rule": "Touch targets are at least 44px in both dimensions.", "applies": "All controls"}
  - {"id": "R-mono-floor", "rule": "No mono text below 13px on desktop.", "applies": "Labels"}
  - {"id": "R-no-tailwind-defaults", "rule": "Tailwind v4 reads its theme from `theme.css` only: no default palette, spacing or radii, no `tailwind.config`. No webfont CDNs, sans or third type family.", "applies": "Build, type"}
  - {"id": "R-spacing-scale", "rule": "Padding, margin and gap use the spacing scale: `p-8`, `gap-12`, or `var(--spacing-N)` in CSS. No other px values. A new step is added to the scale first.", "applies": "All markup and CSS"}
  - {"id": "R-no-arbitrary-values", "rule": "Markup uses theme tokens or named utilities. No `[..]` arbitrary values or variants. A new value is a token in `theme.css` or a named `@utility`. `design-check-arbitrary` enforces it.", "applies": "All markup"}
  - {"id": "R-reduced-motion", "rule": "All motion stops under `prefers-reduced-motion` and in print.", "applies": "Motion"}
  - {"id": "R-source-of-truth", "rule": "`theme.css` wins over this file. Run `design-sync` after changing a token there; `design-sync --check` fails on drift.", "applies": "Tokens"}
responsive:
  - {"at": ">1024px", "change": "Full desktop layout."}
  - {"at": "641-1024px", "change": "Tablet: the `tablet` variant applies."}
  - {"at": "≤640px", "change": "Phone: section spacing 48px, body 18px."}
  - {"at": "≤430px", "change": "`narrow` variant for further small-phone adjustments."}
  - {"at": "≤340px", "change": "`tiny` variant for the narrowest phones."}
---

# DESIGN.md: Marginalia core theme

This is the core theme. It holds the tokens, type, motion and base rules that
every personal project shares. A project's own `DESIGN.md` lists only its
extensions (its layout, its components) and links here; it never restates these
values.

`theme.css` is the source of truth for values. This file records them and the
rules around them. Tailwind v4 reads the theme: `p-8` is 8px, `text-text-primary`
is the ink colour. Nothing from Tailwind's default theme survives.

Tables marked *generated* are rebuilt from the frontmatter by `design-sync`;
`design-sync --check` fails when they are stale.

## Rules (Do's and Don'ts)

<!-- design:rules -->
| ID | Rule | Applies to |
|---|---|---|
| `R-light-first` | Light is the base. Dark is a full token remap behind a persisted toggle (`[data-theme="dark"]`), never taken from the OS colour scheme, and absent without JS. | Theme |
| `R-two-voice` | Serif is the book (names, titles, prose). Mono is the annotation (nav, labels, captions). No sans, no third family. | Type |
| `R-magenta-once` | `vivid-once` is one accent rule or mark per page. Never a background, never body text, never a second vivid colour. | Colour |
| `R-flat` | No shadows, cards or gradients. To stand out, change surface or type. | All surfaces |
| `R-one-link-dialect` | All content and external links share one underline (1px, 3px offset, accent). Internal navigation is the only exception. | Links |
| `R-touch-targets` | Touch targets are at least 44px in both dimensions. | All controls |
| `R-mono-floor` | No mono text below 13px on desktop. | Labels |
| `R-no-tailwind-defaults` | Tailwind v4 reads its theme from `theme.css` only: no default palette, spacing or radii, no `tailwind.config`. No webfont CDNs, sans or third type family. | Build, type |
| `R-spacing-scale` | Padding, margin and gap use the spacing scale: `p-8`, `gap-12`, or `var(--spacing-N)` in CSS. No other px values. A new step is added to the scale first. | All markup and CSS |
| `R-no-arbitrary-values` | Markup uses theme tokens or named utilities. No `[..]` arbitrary values or variants. A new value is a token in `theme.css` or a named `@utility`. `design-check-arbitrary` enforces it. | All markup |
| `R-reduced-motion` | All motion stops under `prefers-reduced-motion` and in print. | Motion |
| `R-source-of-truth` | `theme.css` wins over this file. Run `design-sync` after changing a token there; `design-sync --check` fails on drift. | Tokens |
<!-- /design:rules -->

*Generated.*

## Colors

### Palette

<!-- design:palette -->
| Token | Light | Dark |
|---|---|---|
| `surface-page` | `oklch(0.927 0.018 81.3)`<br>Carta #EDE6DA | `oklch(0.287 0.011 319.5)`<br>Carbone #2D292E |
| `surface-card` | `oklch(0.854 0.017 79.3)`<br>Sabbia pallida #D5CEC3 | `oklch(0.335 0.012 314.7)`<br>#39353B, one step lighter |
| `surface-dark` | `oklch(0.287 0.011 319.5)`<br>Carbone #2D292E | `oklch(0.255 0.011 319.5)`<br>dark slab raised toward Carbone |
| `text-primary` | `oklch(0.174 0.013 300.3)`<br>Nero notte #110F15 | `oklch(0.854 0.017 79.3)`<br>Sabbia pallida |
| `text-secondary` | `oklch(0.404 0.02 52.1)`<br>Bruno scuro #52463F | `oklch(0.76 0.008 80)`<br>#BBB6B1 |
| `text-on-dark` | `oklch(0.854 0.017 79.3)`<br>Sabbia pallida #D5CEC3 | `oklch(0.854 0.017 79.3)` |
| `accent-primary` | `oklch(0.578 0.125 246.6)`<br>Blu Mediterraneo #2F7FBF | `oklch(0.675 0.102 208.5)`<br>Turchese Vivo |
| `accent-on-dark` | `oklch(0.675 0.102 208.5)`<br>Turchese Vivo #35A8B8 | same as light |
| `vivid-once` | `oklch(0.536 0.165 351.7)`<br>Magenta scuro #B03A78 | `oklch(0.68 0.131 351)`<br>magenta, desaturated ~20% |
| `accent-fill` | `oklch(0.507 0.106 245.7)`<br>Blu scuro #276A9E | `oklch(0.507 0.106 245.7)`<br>unchanged from light |
| `accent-text-small` | `oklch(0.507 0.106 245.7)`<br>Blu scuro, Carta only | `oklch(0.675 0.102 208.5)`<br>blue text remaps to turquoise |
| `state-error` | `oklch(0.5 0.2 30)`<br>red | `oklch(0.6 0.2 30)`<br>brighter red on dark |
| `state-success` | `oklch(0.5 0.15 140)`<br>green | `oklch(0.6 0.15 140)`<br>brighter green on dark |
| `border-subtle` | `oklch(0.174 0.013 300.3 / 0.16)`<br>hairlines read | `oklch(0.854 0.017 79.3 / 0.24)` |
| `focus-ring` | `oklch(0.578 0.125 246.6)`<br>Blu Mediterraneo #2F7FBF | `oklch(0.675 0.102 208.5)`<br>Turchese Vivo #35A8B8 |
| `border-on-dark` | `oklch(0.854 0.017 79.3 / 0.24)` | same as light |
| `toggle-knob-on` | `oklch(0.675 0.102 208.5)`<br>Turchese Vivo #35A8B8 | same as light |
<!-- /design:palette -->

*Generated.*

### Roles, light and dark

| Role | Light | Dark |
|---|---|---|
| Page | Carta | Carbone |
| Card | Sabbia | One step lighter than Carbone |
| Dark slab | Carbone | Raised toward Carbone |
| Text | Nero notte | Sabbia |
| Secondary text | Bruno scuro | 6.66:1 on Carbone |
| Accent | Blu Mediterraneo, large or bold only | Turchese Vivo, 5.07:1 on Carbone |
| Small accent text | Blu scuro, on Carta only | Turquoise |
| `accent-fill` | Blu scuro; white on it is 5.78:1 | Unchanged |
| Focus ring | `accent-primary`, 2px, 2px offset | `accent-on-dark` |

Every blue-text role becomes turquoise in dark, because Blu scuro fails as
small text there. `accent-fill` appears only in text selection.

### Contrast

Bars are scaled to 16:1. Small text needs 4.5:1 (about 6 blocks).

| Role | On Carta | On Sabbia | On Carbone |
|---|---|---|---|
| text-primary (light) | ████████████████████ 15.34 | ███████████████ 12.19 | — |
| text-secondary (light) | █████████ 7.34 | ███████ 5.83 | — |
| accent-primary (light, large/bold only) | ████ 3.45 | ███ 2.74 | — |
| accent-text-small (light) | ██████ 4.65 | █████ 3.70 | — |
| vivid-once (light, rule only) | ██████ 4.55 | █████ 3.61 | — |
| text-primary (dark) | — | — | ███████████ 9.17 |
| text-secondary (dark) | — | — | ████████ 6.66 |
| accent-primary (dark) | — | — | ██████ 5.07 |
| vivid-once (dark, rule only) | — | — | ██████ 4.65 |

`accent-primary` (light) and the magenta rule are large or graphic only.
Small text roles meet AA on their declared grounds.

## Typography

Newsreader (OFL, inlined woff2: 400, 600, 400 italic) carries the page. The
system mono family carries labels and annotation. Type roles are `--text-<role>`
tokens in `theme.css` (size, line height, tracking, weight); a project maps a
role to markup and never passes raw sizes.

| Role | Font | Size | Weight | Note |
|---|---|---|---|---|
| `sectionHeading` | Serif | 30px (27px on phones) | 600 | Heading of a section |
| `entryTitle` | Serif | 24px | 600 | Row title |
| `noteTitle` | Serif | 20px | 400 | Notes in true italic |
| `body` | Serif | 19px (18px on phones) | 400 | Line height 1.65 |
| `intro`, `teaser` | Serif | 19px, 17px | 400 | Lead and index teasers |
| `groupLabel`, `metaLabel` | Mono | 13px | 400 | Secondary ink, uppercase, wide tracking |
| `caption` | Serif | 16px | 400 | Line height 1.4 |

- Headings use `text-wrap: balance`, prose `text-wrap: pretty`.
- `font-synthesis: none`: no faux bold or italic.

## Layout

### Spacing

<!-- design:spacing -->
| Token | Value |
|---|---|
| `section-y` | 72px |
| `space-0` | 0px |
| `space-2` | 2px |
| `space-4` | 4px |
| `space-8` | 8px |
| `space-12` | 12px |
| `space-16` | 16px |
| `space-20` | 20px |
| `space-24` | 24px |
| `space-28` | 28px |
| `space-32` | 32px |
| `space-40` | 40px |
| `space-44` | 44px |
| `space-48` | 48px |
| `space-56` | 56px |
| `space-64` | 64px |
| `space-72` | 72px |
<!-- /design:spacing -->

*Generated.* The scale is the only source of padding, margin and gap values.

### Size

<!-- design:size -->
| Token | Value |
|---|---|
| `size-0` | 0px |
| `size-1` | 1px |
| `size-3` | 3px |
| `size-9` | 9px |
| `size-12` | 12px |
| `size-14` | 14px |
| `size-18` | 18px |
| `size-24` | 24px |
| `size-28` | 28px |
| `size-30` | 30px |
| `size-36` | 36px |
| `size-40` | 40px |
| `size-44` | 44px |
| `size-48` | 48px |
| `size-56` | 56px |
| `size-sidebar-width` | 256px |
| `size-toc-width` | 192px |
| `size-page-width` | 1152px |
<!-- /design:size -->

*Generated.* Width, height and track sizes: `w-size-44`, `min-h-size-44`. A spacing class never reads a size token.

### Scales

<!-- design:scales -->
| Group | Token | Value |
|---|---|---|
| text-role | `sectionHeading` | `clamp(27px, 4vw, 30px)` |
| text-role | `sectionHeading--leading` | `1.1` |
| text-role | `sectionHeading-phone` | `27px` |
| text-role | `sectionHeading-phone--leading` | `1.1` |
| text-role | `body` | `clamp(18px, 4vw, 19px)` |
| text-role | `body--leading` | `1.5` |
| text-role | `intro` | `19px` |
| text-role | `intro--leading` | `1.5` |
| text-role | `teaser` | `17px` |
| text-role | `teaser--leading` | `1.5` |
| text-role | `entryTitle` | `24px` |
| text-role | `entryTitle--leading` | `1.25` |
| text-role | `entryTitleCompact` | `20px` |
| text-role | `entryTitleCompact--leading` | `1.25` |
| text-role | `noteTitle` | `20px` |
| text-role | `noteTitle--leading` | `1.25` |
| text-role | `sectionTitle` | `24px` |
| text-role | `sectionTitle--leading` | `1.25` |
| text-role | `metaLabel` | `13px` |
| text-role | `metaLabel--leading` | `1.3` |
| text-role | `caption` | `16px` |
| text-role | `caption--leading` | `1.45` |
| text-role | `caption-phone` | `15px` |
| text-role | `caption-phone--leading` | `1.45` |
| text-role | `controlLabel` | `13px` |
| text-role | `controlLabel--leading` | `1.3` |
| text-role | `colophon` | `17px` |
| text-role | `colophon--leading` | `1.4` |
| text-role | `linkLabel` | `16px` |
| text-role | `linkLabel--leading` | `1.5` |
| text-role | `label` | `14px` |
| text-role | `label--leading` | `1.35` |
| text-role | `labelMuted` | `14px` |
| text-role | `labelMuted--leading` | `1.35` |
| text-role | `metaCaption` | `13px` |
| text-role | `metaCaption--leading` | `1.3` |
| text-role | `smallMeta` | `13px` |
| text-role | `smallMeta--leading` | `1.3` |
| text-role | `microCaption` | `12px` |
| text-role | `microCaption--leading` | `1.2` |
| text-role | `name` | `clamp(44px, 6vw, 64px)` |
| text-role | `name--leading` | `1.0` |
| text-role | `jobTitle` | `clamp(21px, 2.6vw, 26px)` |
| text-role | `jobTitle--leading` | `1.1` |
| text-role | `promoLine` | `20px` |
| text-role | `promoLine--leading` | `1.55` |
| text-role | `sectionName` | `14px` |
| text-role | `sectionName--leading` | `1.65` |
| text-role | `inventoryTitle` | `20px` |
| text-role | `inventoryTitle--leading` | `1.3` |
| text-role | `inventoryTool` | `13px` |
| text-role | `inventoryTool--leading` | `1.35` |
| text-role | `bookTitle` | `20px` |
| text-role | `bookTitle--leading` | `1.3` |
| text-role | `bookMeta` | `13px` |
| text-role | `bookMeta--leading` | `1.5` |
| text-role | `navHeading` | `13px` |
| text-role | `navHeading--leading` | `1.5` |
| text-role | `navBadge` | `28px` |
| text-role | `navBadge--leading` | `1.1` |
| text-role | `navNote` | `16px` |
| text-role | `navNote--leading` | `1.3` |
| text-role | `clockLabel` | `13px` |
| text-role | `clockLabel--leading` | `1.0` |
| text-role | `clockTime` | `13px` |
| text-role | `clockTime--leading` | `1.0` |
| text-role | `signatureBadge` | `24px` |
| text-role | `signatureBadge--leading` | `1.1` |
| text-role | `signatureNote` | `16px` |
| text-role | `signatureNote--leading` | `1.3` |
| text-role | `navText` | `14px` |
| text-role | `navText--leading` | `1.5` |
| text-role | `footerText` | `14px` |
| text-role | `footerText--leading` | `1.5` |
| text-role | `footerNav` | `14px` |
| text-role | `footerNav--leading` | `1.2` |
| text-role | `footerSignatureBadge` | `24px` |
| text-role | `footerSignatureBadge--leading` | `1.0` |
| text-role | `footerSignatureNote` | `16px` |
| text-role | `footerSignatureNote--leading` | `1.3` |
| text-role | `footerColophon` | `17px` |
| text-role | `footerColophon--leading` | `1.45` |
| text-role | `figureCaption` | `13px` |
| text-role | `figureCaption--leading` | `1.45` |
| text-role | `metaBlock` | `13px` |
| text-role | `metaBlock--leading` | `1.3` |
| text-role | `teaserBlock` | `17px` |
| text-role | `teaserBlock--leading` | `1.55` |
| text-role | `figureLinkBlock` | `13px` |
| text-role | `figureLinkBlock--leading` | `1.5` |
| text-role | `entryTitleBlock` | `24px` |
| text-role | `entryTitleBlock--leading` | `1.25` |
| text-role | `groupLabel` | `14px` |
| text-role | `groupLabel--leading` | `1.2` |
| text-role | `extIcon` | `15px` |
| text-role | `extIcon--leading` | `1.0` |
| text-role | `signatureNoteBlock` | `16px` |
| text-role | `signatureNoteBlock--leading` | `1.3` |
| text-role | `promoLineBlock` | `19px` |
| text-role | `promoLineBlock--leading` | `1.55` |
| text-role | `bookTitleBlock` | `13px` |
| text-role | `bookTitleBlock--leading` | `1.3` |
| text-role | `sectionGroupBlock` | `13px` |
| text-role | `sectionGroupBlock--leading` | `1.3` |
| text-role | `sectionLineBlock` | `14px` |
| text-role | `sectionLineBlock--leading` | `1.4` |
| text-role | `inventoryToggleBlock` | `13px` |
| text-role | `inventoryToggleBlock--leading` | `1.3` |
| text-role | `inventoryItemBlock` | `13px` |
| text-role | `inventoryItemBlock--leading` | `1.35` |
| text-role | `toggle` | `13px` |
| text-role | `toggle--leading` | `1.0` |
| text-role | `navBadgeLink` | `28px` |
| text-role | `navBadgeLink--leading` | `1.1` |
| text-role | `navToggle` | `13px` |
| text-role | `navToggle--leading` | `1.0` |
| text-role | `navChevron` | `20px` |
| text-role | `navChevron--leading` | `0.7` |
| text-role | `navCue` | `13px` |
| text-role | `navCue--leading` | `1.0` |
| text-role | `barNavText` | `13px` |
| text-role | `barNavText--leading` | `1.2` |
| text-role | `skipLink` | `13px` |
| text-role | `skipLink--leading` | `1.2` |
| text-role | `tiny--leading` | `1.2` |
| text-role | `tiny` | `12px` |
| text-role | `small` | `13px` |
| text-role | `small--leading` | `1.3` |
| text-role | `regular` | `14px` |
| text-role | `regular--leading` | `1.35` |
| tracking | `0` | `0em` |
| tracking | `20` | `0.02em` |
| tracking | `30` | `0.03em` |
| tracking | `40` | `0.04em` |
| tracking | `80` | `0.08em` |
| tracking | `120` | `0.12em` |
| tracking | `140` | `0.14em` |
| radius | `1` | `1px` |
| radius | `2` | `2px` |
| radius | `4` | `4px` |
| radius | `7` | `7px` |
| radius | `9` | `9px` |
| radius | `button` | `8px` |
| shadow | `knob-edge` | `inset 0 0 0 1.5px var(--color-text-primary)` |
| duration | `hover` | `150ms` |
| mixed-colours | `border-on-dark-strong` | `color-mix(in oklch, var(--color-text-on-dark) 36%, transparent)` |
| mixed-colours | `text-on-dark-muted` | `color-mix(in oklch, var(--color-text-on-dark) 78%, transparent)` |
<!-- /design:scales -->

*Generated.*

### Responsive

<!-- design:responsive -->
| Viewport | What changes |
|---|---|
| >1024px | Full desktop layout. |
| 641-1024px | Tablet: the `tablet` variant applies. |
| ≤640px | Phone: section spacing 48px, body 18px. |
| ≤430px | `narrow` variant for further small-phone adjustments. |
| ≤340px | `tiny` variant for the narrowest phones. |
<!-- /design:responsive -->

*Generated.* Variants: `tablet`, `narrow`, `tiny`; `dark` follows the persisted
toggle, `js` applies once scripts run.

## Icons

Icons are monochrome SVG marks: never multi-colour, never faux-weight, always
paired with an accessible name for icon-only controls. Each icon is sized relative
to its cap height and separated from adjacent text by a spacing token.

| Context | Default icon | Size | Spacing | Alt text |
|---|---|---|---|---|
| `ThemeToggle` | sun / moon | `size-20` | `gap-8` | label text beside |
| External link | external arrow | `size-16` | `gap-4` | `href` in print |
| `SkipLink` | chevron | `size-14` | inline | "Skip to content" |

**Rules**
- One icon per component state; never combine two marks.
- Sizing uses `size-*` tokens, never `[w-[..]]` arbitrary values.
- Dark-mode overrides: same icon path, colour remapped to the dark palette.
- Print: icon-only controls render their accessible name instead of the mark.

## Motion

One easing (`ease-out`), three durations (hover 150ms, ledger 180ms, rule draw
500ms). All motion stops under `prefers-reduced-motion` and in print.

## Using it

```css
@import "@leobo96/design-system/theme.css";  /* brings Tailwind v4 theme + utilities */
@theme { --spacing-section-y: 64px; }  /* a project overrides one token after the import */
```

Check markup with `design-check-arbitrary src`; keep a project's DESIGN.md in
step with `design-sync --css <theme.css> --md DESIGN.md`.
