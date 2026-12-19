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
    border-subtle: "oklch(0.174 0.013 300.3 / 0.16)"   # hairlines read
    border-on-dark: "oklch(0.854 0.017 79.3 / 0.24)"
    toggle-track: "oklch(0.554 0.018 67.4)"        # #7A7168, neutral
    toggle-track-on: "oklch(0.43 0.014 67)"        # neutral warm grey, one step darker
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
    border-subtle: "oklch(0.854 0.017 79.3 / 0.24)"
    toggle-track: "oklch(0.52 0.012 72)"           # neutral, edge survives on Carbone
    toggle-track-on: "oklch(0.52 0.012 72)"        # track stays neutral when on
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
scales:
  text:
    12: "12px"
    13: "13px"
    14: "14px"
    15: "15px"
    16: "16px"
    17: "17px"
    19: "19px"
    20: "20px"
    24: "24px"
    28: "28px"
  text-role:
    underline-offset-link: "var(--spacing-4)"
    underline-offset-current: "var(--spacing-4)"
    sectionHeading: "30px"
    sectionHeading--line-height: "1.2"
    sectionHeading--letter-spacing: "-0.01em"
    sectionHeading--font-weight: "600"
    body: "clamp(18px, 4vw, 19px)"
    body--line-height: "1.65"
    body--font-weight: "400"
    intro: "19px"
    intro--line-height: "1.65"
    intro--font-weight: "400"
    teaser: "17px"
    teaser--line-height: "1.55"
    teaser--font-weight: "400"
    entryTitle: "24px"
    entryTitle--line-height: "1.25"
    entryTitle--font-weight: "600"
    entryTitleCompact: "20px"
    entryTitleCompact--line-height: "1.25"
    entryTitleCompact--font-weight: "600"
    noteTitle: "20px"
    noteTitle--line-height: "1.25"
    noteTitle--font-weight: "400"
    groupLabel: "13px"
    groupLabel--line-height: "1.65"
    groupLabel--letter-spacing: "0.12em"
    groupLabel--font-weight: "400"
    metaLabel: "13px"
    metaLabel--line-height: "1.65"
    metaLabel--letter-spacing: "0.03em"
    metaLabel--font-weight: "400"
    caption: "16px"
    caption--line-height: "1.4"
    caption--font-weight: "400"
    controlLabel: "13px"
    controlLabel--line-height: "1"
    controlLabel--letter-spacing: "0.04em"
    controlLabel--font-weight: "400"
    colophon: "17px"
    colophon--line-height: "1.5"
    colophon--font-weight: "400"
    sectionHeading-phone: "27px"
    caption-phone: "15px"
  leading:
    70: "0.7"
    110: "1.1"
    120: "1.2"
    125: "1.25"
    130: "1.3"
    135: "1.35"
    140: "1.4"
    145: "1.45"
    150: "1.5"
    155: "1.55"
  tracking:
    0: "0em"
    10: "0.01em"
    20: "0.02em"
    30: "0.03em"
    40: "0.04em"
    80: "0.08em"
    120: "0.12em"
    140: "0.14em"
    neg-5: "-0.005em"
    neg-50: "-0.05em"
    neg-110: "-0.11em"
  font-weight:
    normal: "400"
    semibold: "600"
  radius:
    1: "1px"
    2: "2px"
    4: "4px"
    7: "7px"
    9: "9px"
    button: "8px"
    pill: "999px"
  container:
    measure: "36em"
    measure-narrow: "34em"
  aspect:
  shadow:
    knob-edge: "inset 0 0 0 1.5px var(--color-toggle-knob-edge)"
  z-index:
  opacity:
  scale:
    lift: "1.05"
    zoom: "1.04"
  outline-offset:
    focus: "2px"
  underline-offset:
    link: "var(--spacing-4)"
    current: "var(--spacing-4)"
  underline-thickness:
    hairline: "1px"
    current: "2px"
  vertical-align:
    icon: "0.12em"
    knob: "-1px"
  duration:
    hover: "150ms"
    ledger: "180ms"
  transition-property:
    link: "color, background-color, border-color, text-decoration-color"
    border-color: "border-color"
    border-top-color: "border-top-color"
    text-color: "color"
    grid-columns: "grid-template-columns"
    fade-move: "opacity, transform"
    move-color: "transform, color"
    knob: "translate, background-color, box-shadow"
  animation-delay:
    step-1: "40ms"
    step-2: "80ms"
    step-3: "120ms"
    step-4: "160ms"
  grid-columns:
    fill: "minmax(0, 1fr)"
    halves: "1fr 1fr"
    thirds: "repeat(3, minmax(0, 1fr))"
  grid-areas:
  mixed-colours:
    border-hover: "color-mix(in oklch, var(--color-text-secondary) 42%, transparent)"
    border-on-dark-strong: "color-mix(in oklch, var(--color-text-on-dark) 36%, transparent)"
    text-on-dark-muted: "color-mix(in oklch, var(--color-text-on-dark) 78%, transparent)"
    text-on-dark-soft: "color-mix(in oklch, var(--color-text-on-dark) 82%, transparent)"
    text-footer-note: "color-mix(in oklch, var(--color-text-primary) 90%, var(--color-text-secondary))"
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
  - {"id": "R-layout-folder", "rule": "Layout components live in a `layout/` folder separate from `components/`; content/presentational components stay under `components/`. No component folder mixes layout and content.", "applies": "Component structure"}
  - {"id": "R-data-presentation-split", "rule": "Data concerns are separated from presentational concerns: a custom query hook owns fetching/caching and a container component wires data into a presentational component that renders only.", "applies": "Components with data"}
  - {"id": "R-hook-extraction", "rule": "When more than one hook refers to the same concern, extract a single custom hook and reuse it everywhere.", "applies": "Custom hooks"}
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
| `R-layout-folder` | Layout components live in a `layout/` folder separate from `components/`; content/presentational components stay under `components/`. No component folder mixes layout and content. | Component structure |
| `R-data-presentation-split` | Data concerns are separated from presentational concerns: a custom query hook owns fetching/caching and a container component wires data into a presentational component that renders only. | Components with data |
| `R-hook-extraction` | When more than one hook refers to the same concern, extract a single custom hook and reuse it everywhere. | Custom hooks |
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
| `border-subtle` | `oklch(0.174 0.013 300.3 / 0.16)`<br>hairlines read | `oklch(0.854 0.017 79.3 / 0.24)` |
| `border-on-dark` | `oklch(0.854 0.017 79.3 / 0.24)` | same as light |
| `toggle-track` | `oklch(0.554 0.018 67.4)`<br>#7A7168, neutral | `oklch(0.52 0.012 72)`<br>neutral, edge survives on Carbone |
| `toggle-track-on` | `oklch(0.43 0.014 67)`<br>neutral warm grey, one step darker | `oklch(0.52 0.012 72)`<br>track stays neutral when on |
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
<!-- /design:size -->

*Generated.* Width, height and track sizes: `w-size-44`, `min-h-size-44`. A spacing class never reads a size token.

### Scales

<!-- design:scales -->
| Group | Token | Value |
|---|---|---|
| text | `12` | `12px` |
| text | `13` | `13px` |
| text | `14` | `14px` |
| text | `15` | `15px` |
| text | `16` | `16px` |
| text | `17` | `17px` |
| text | `19` | `19px` |
| text | `20` | `20px` |
| text | `24` | `24px` |
| text | `28` | `28px` |
| text-role | `underline-offset-link` | `var(--spacing-4)` |
| text-role | `underline-offset-current` | `var(--spacing-4)` |
| text-role | `sectionHeading` | `30px` |
| text-role | `sectionHeading--line-height` | `1.2` |
| text-role | `sectionHeading--letter-spacing` | `-0.01em` |
| text-role | `sectionHeading--font-weight` | `600` |
| text-role | `body` | `clamp(18px, 4vw, 19px)` |
| text-role | `body--line-height` | `1.65` |
| text-role | `body--font-weight` | `400` |
| text-role | `intro` | `19px` |
| text-role | `intro--line-height` | `1.65` |
| text-role | `intro--font-weight` | `400` |
| text-role | `teaser` | `17px` |
| text-role | `teaser--line-height` | `1.55` |
| text-role | `teaser--font-weight` | `400` |
| text-role | `entryTitle` | `24px` |
| text-role | `entryTitle--line-height` | `1.25` |
| text-role | `entryTitle--font-weight` | `600` |
| text-role | `entryTitleCompact` | `20px` |
| text-role | `entryTitleCompact--line-height` | `1.25` |
| text-role | `entryTitleCompact--font-weight` | `600` |
| text-role | `noteTitle` | `20px` |
| text-role | `noteTitle--line-height` | `1.25` |
| text-role | `noteTitle--font-weight` | `400` |
| text-role | `groupLabel` | `13px` |
| text-role | `groupLabel--line-height` | `1.65` |
| text-role | `groupLabel--letter-spacing` | `0.12em` |
| text-role | `groupLabel--font-weight` | `400` |
| text-role | `metaLabel` | `13px` |
| text-role | `metaLabel--line-height` | `1.65` |
| text-role | `metaLabel--letter-spacing` | `0.03em` |
| text-role | `metaLabel--font-weight` | `400` |
| text-role | `caption` | `16px` |
| text-role | `caption--line-height` | `1.4` |
| text-role | `caption--font-weight` | `400` |
| text-role | `controlLabel` | `13px` |
| text-role | `controlLabel--line-height` | `1` |
| text-role | `controlLabel--letter-spacing` | `0.04em` |
| text-role | `controlLabel--font-weight` | `400` |
| text-role | `colophon` | `17px` |
| text-role | `colophon--line-height` | `1.5` |
| text-role | `colophon--font-weight` | `400` |
| text-role | `sectionHeading-phone` | `27px` |
| text-role | `caption-phone` | `15px` |
| leading | `70` | `0.7` |
| leading | `110` | `1.1` |
| leading | `120` | `1.2` |
| leading | `125` | `1.25` |
| leading | `130` | `1.3` |
| leading | `135` | `1.35` |
| leading | `140` | `1.4` |
| leading | `145` | `1.45` |
| leading | `150` | `1.5` |
| leading | `155` | `1.55` |
| tracking | `0` | `0em` |
| tracking | `10` | `0.01em` |
| tracking | `20` | `0.02em` |
| tracking | `30` | `0.03em` |
| tracking | `40` | `0.04em` |
| tracking | `80` | `0.08em` |
| tracking | `120` | `0.12em` |
| tracking | `140` | `0.14em` |
| tracking | `neg-5` | `-0.005em` |
| tracking | `neg-50` | `-0.05em` |
| tracking | `neg-110` | `-0.11em` |
| font-weight | `normal` | `400` |
| font-weight | `semibold` | `600` |
| radius | `1` | `1px` |
| radius | `2` | `2px` |
| radius | `4` | `4px` |
| radius | `7` | `7px` |
| radius | `9` | `9px` |
| radius | `button` | `8px` |
| radius | `pill` | `999px` |
| container | `measure` | `36em` |
| container | `measure-narrow` | `34em` |
| shadow | `knob-edge` | `inset 0 0 0 1.5px var(--color-toggle-knob-edge)` |
| scale | `lift` | `1.05` |
| scale | `zoom` | `1.04` |
| outline-offset | `focus` | `2px` |
| underline-offset | `link` | `var(--spacing-4)` |
| underline-offset | `current` | `var(--spacing-4)` |
| underline-thickness | `hairline` | `1px` |
| underline-thickness | `current` | `2px` |
| vertical-align | `icon` | `0.12em` |
| vertical-align | `knob` | `-1px` |
| duration | `hover` | `150ms` |
| duration | `ledger` | `180ms` |
| transition-property | `link` | `color, background-color, border-color, text-decoration-color` |
| transition-property | `border-color` | `border-color` |
| transition-property | `border-top-color` | `border-top-color` |
| transition-property | `text-color` | `color` |
| transition-property | `grid-columns` | `grid-template-columns` |
| transition-property | `fade-move` | `opacity, transform` |
| transition-property | `move-color` | `transform, color` |
| transition-property | `knob` | `translate, background-color, box-shadow` |
| animation-delay | `step-1` | `40ms` |
| animation-delay | `step-2` | `80ms` |
| animation-delay | `step-3` | `120ms` |
| animation-delay | `step-4` | `160ms` |
| grid-columns | `fill` | `minmax(0, 1fr)` |
| grid-columns | `halves` | `1fr 1fr` |
| grid-columns | `thirds` | `repeat(3, minmax(0, 1fr))` |
| mixed-colours | `border-hover` | `color-mix(in oklch, var(--color-text-secondary) 42%, transparent)` |
| mixed-colours | `border-on-dark-strong` | `color-mix(in oklch, var(--color-text-on-dark) 36%, transparent)` |
| mixed-colours | `text-on-dark-muted` | `color-mix(in oklch, var(--color-text-on-dark) 78%, transparent)` |
| mixed-colours | `text-on-dark-soft` | `color-mix(in oklch, var(--color-text-on-dark) 82%, transparent)` |
| mixed-colours | `text-footer-note` | `color-mix(in oklch, var(--color-text-primary) 90%, var(--color-text-secondary))` |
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
