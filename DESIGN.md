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
    text-on-accent: "oklch(1 0 0)"                 # white on accent-fill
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
    surface-dark: "oklch(0.225 0.011 319.5)"       # slab, a clear step below the dark page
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
  section-y: 128px
  space-0: 0px
  space-1: 1px
  space-2: 2px
  space-3: 3px
  space-4: 4px
  space-8: 8px
  space-12: 12px
  space-14: 14px
  space-16: 16px
  space-18: 18px
  space-20: 20px
  space-24: 24px
  space-28: 28px
  space-32: 32px
  space-36: 36px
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
  size-header-height: 64px
  size-page-width: 1152px
  size-column-width: 760px
  size-menu-width: 180px
scales:
  text:
  text-role:
    tiny: "12px"
    tiny--line-height: "1.2"
    small: "13px"
    small--line-height: "1.3"
    regular: "14px"
    regular--line-height: "1.35"
    body: "clamp(18px, 4vw, 19px)"
    body--line-height: "1.5"
    jobTitle: "clamp(21px, 2.6vw, 24px)"
    jobTitle--line-height: "1.1"
    sectionHeading: "clamp(28px, 4vw, 36px)"
    sectionHeading--line-height: "1.1"
    name: "clamp(44px, 5.6vw, 72px)"
    name--line-height: "1.0"
    display: "clamp(44px, 6.4vw, 84px)"
    display--line-height: "1.0"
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
    normal: "400"
    semibold: "600"
    bold: "700"
  radius:
    1: "1px"
    2: "2px"
    4: "4px"
    8: "8px"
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
breakpoints:
  width: [1280, 1023, 640, 430, 389, 340]
rules:
  - {"id": "R-light-first", "rule": "Light is the base. Dark is a full token remap behind a persisted toggle (`[data-theme=\"dark\"]`), never taken from the OS colour scheme, and absent without JS.", "applies": "Theme"}
  - {"id": "R-two-voice", "rule": "Serif is the book (names, titles, prose). Mono is the annotation (nav, labels, captions). No sans, no third family.", "applies": "Type"}
  - {"id": "R-magenta-once", "rule": "`vivid-once` is one accent rule or mark per page. A home title may repeat the header wordmark's mark. Never a background, never body text, never a second vivid colour.", "applies": "Colour"}
  - {"id": "R-flat", "rule": "No shadows or gradients. Cards follow Cards. To stand out, change surface or type. Two named exceptions: the drafting grid behind a home opening and the one framed session panel.", "applies": "All surfaces"}
  - {"id": "R-breathe", "rule": "Section must breathe: generous space between sections, and between a heading and its content; when in doubt, add space.", "applies": "Layout"}
  - {"id": "R-soft-corners", "rule": "Soft corners: every box, control and framed item has an 8px radius; no sharp corners. Hairline dividers stay straight.", "applies": "Shape"}
  - {"id": "R-one-link-dialect", "rule": "All content and external links share one underline (1px, 3px offset, accent). Internal navigation is the only exception.", "applies": "Links"}
  - {"id": "R-touch-targets", "rule": "Touch targets are at least 44px in both dimensions.", "applies": "All controls"}
  - {"id": "R-mono-floor", "rule": "No mono text below 13px on desktop.", "applies": "Labels"}
  - {"id": "R-no-tailwind-defaults", "rule": "Tailwind v4 reads its theme from `theme.css` only: no default palette, spacing or radii, no `tailwind.config`. No webfont CDNs, sans or third type family.", "applies": "Build, type"}
  - {"id": "R-spacing-scale", "rule": "Padding, margin and gap use the spacing scale: `p-8`, `gap-12`, or `var(--spacing-N)` in CSS. No other px values. A new step is added to the scale first.", "applies": "All markup and CSS"}
  - {"id": "R-no-arbitrary-values", "rule": "Markup uses theme tokens or named utilities. No `[..]` arbitrary values or variants. A new value is a token in `theme.css` or a named `@utility`. `design-check-arbitrary` enforces it.", "applies": "All markup"}
  - {"id": "R-dark-chapter", "rule": "A `Slab` carries a landing page's story and code; paper carries reading. It sits inside the column and takes the opposite theme of the page. At most one slab per page, near its top. Docs and reading pages use dark only for code.", "applies": "Landing pages"}
  - {"id": "R-type-scale", "rule": "Landing pages step 13 / 19 / 24 / 36 / 120 (small, body, jobTitle, sectionHeading, display). `tiny` and `regular` are for dense UI chrome only.", "applies": "Type"}
  - {"id": "R-card-border", "rule": "An outlined card has a 1px `border-subtle` border; a flat card has no border, fill or hover change and merges with the page; a filled card has a `surface-card` fill, no border and no hover change, for a fact that leads nowhere.", "applies": "Cards"}
  - {"id": "R-card-link", "rule": "Every link card is clickable as a whole through its title link; further links sit above it. No card nests a link in a link.", "applies": "Cards"}
  - {"id": "R-control-box", "rule": "Header and sidebar controls are 44px bordered boxes. The theme switch shows no state word there; a menu row that names the setting shows it.", "applies": "Header, sidebar, menu"}
  - {"id": "R-breadcrumb-end", "rule": "A breadcrumb ends on the current page, unlinked.", "applies": "Docs"}
  - {"id": "R-states", "rule": "Every control has rest, hover, pressed and keyboard focus. A search or filter that finds nothing, or fails to load, says so and offers one action.", "applies": "All controls"}
  - {"id": "R-reduced-motion", "rule": "All motion stops under `prefers-reduced-motion` and in print.", "applies": "Motion"}
  - {"id": "R-source-of-truth", "rule": "`theme.css` wins over this file. Run `design-sync` after changing a token there; `design-sync --check` fails on drift.", "applies": "Tokens"}
responsive:
  - {"at": "≥1280px", "change": "Docs show the on-this-page column (`xwide`)."}
  - {"at": "≥1024px", "change": "The sidebar replaces the phone header (`wide`): on the right of a 760px column on landing pages, on the left of docs."}
  - {"at": "641-1023px", "change": "Tablet: the `tablet` variant applies; phone header."}
  - {"at": "≤640px", "change": "Phone: section spacing 80px, body 18px, two-column card grids."}
  - {"at": "≤430px", "change": "`narrow` variant for further small-phone adjustments."}
  - {"at": "≤389px", "change": "Theme and language move from the header into the menu (`slim`)."}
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
| `R-magenta-once` | `vivid-once` is one accent rule or mark per page. A home title may repeat the header wordmark's mark. Never a background, never body text, never a second vivid colour. | Colour |
| `R-flat` | No shadows or gradients. Cards follow Cards. To stand out, change surface or type. Two named exceptions: the drafting grid behind a home opening and the one framed session panel. | All surfaces |
| `R-breathe` | Section must breathe: generous space between sections, and between a heading and its content; when in doubt, add space. | Layout |
| `R-soft-corners` | Soft corners: every box, control and framed item has an 8px radius; no sharp corners. Hairline dividers stay straight. | Shape |
| `R-one-link-dialect` | All content and external links share one underline (1px, 3px offset, accent). Internal navigation is the only exception. | Links |
| `R-touch-targets` | Touch targets are at least 44px in both dimensions. | All controls |
| `R-mono-floor` | No mono text below 13px on desktop. | Labels |
| `R-no-tailwind-defaults` | Tailwind v4 reads its theme from `theme.css` only: no default palette, spacing or radii, no `tailwind.config`. No webfont CDNs, sans or third type family. | Build, type |
| `R-spacing-scale` | Padding, margin and gap use the spacing scale: `p-8`, `gap-12`, or `var(--spacing-N)` in CSS. No other px values. A new step is added to the scale first. | All markup and CSS |
| `R-no-arbitrary-values` | Markup uses theme tokens or named utilities. No `[..]` arbitrary values or variants. A new value is a token in `theme.css` or a named `@utility`. `design-check-arbitrary` enforces it. | All markup |
| `R-dark-chapter` | A `Slab` carries a landing page's story and code; paper carries reading. It sits inside the column and takes the opposite theme of the page. At most one slab per page, near its top. Docs and reading pages use dark only for code. | Landing pages |
| `R-type-scale` | Landing pages step 13 / 19 / 24 / 36 / 120 (small, body, jobTitle, sectionHeading, display). `tiny` and `regular` are for dense UI chrome only. | Type |
| `R-card-border` | An outlined card has a 1px `border-subtle` border; a flat card has no border, fill or hover change and merges with the page; a filled card has a `surface-card` fill, no border and no hover change, for a fact that leads nowhere. | Cards |
| `R-card-link` | Every link card is clickable as a whole through its title link; further links sit above it. No card nests a link in a link. | Cards |
| `R-control-box` | Header and sidebar controls are 44px bordered boxes. The theme switch shows no state word there; a menu row that names the setting shows it. | Header, sidebar, menu |
| `R-breadcrumb-end` | A breadcrumb ends on the current page, unlinked. | Docs |
| `R-states` | Every control has rest, hover, pressed and keyboard focus. A search or filter that finds nothing, or fails to load, says so and offers one action. | All controls |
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
| `surface-dark` | `oklch(0.287 0.011 319.5)`<br>Carbone #2D292E | `oklch(0.225 0.011 319.5)`<br>slab, a clear step below the dark page |
| `text-primary` | `oklch(0.174 0.013 300.3)`<br>Nero notte #110F15 | `oklch(0.854 0.017 79.3)`<br>Sabbia pallida |
| `text-secondary` | `oklch(0.404 0.02 52.1)`<br>Bruno scuro #52463F | `oklch(0.76 0.008 80)`<br>#BBB6B1 |
| `text-on-dark` | `oklch(0.854 0.017 79.3)`<br>Sabbia pallida #D5CEC3 | `oklch(0.854 0.017 79.3)` |
| `text-on-accent` | `oklch(1 0 0)`<br>white on accent-fill | same as light |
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
| Dark slab | Carbone | One step below Carbone |
| Text | Nero notte | Sabbia |
| Secondary text | Bruno scuro | 6.66:1 on Carbone |
| Accent | Blu Mediterraneo, large or bold only | Turchese Vivo, 5.07:1 on Carbone |
| Small accent text | Blu scuro, on Carta only | Turquoise |
| `accent-fill` | Blu scuro; white on it is 5.78:1 | Unchanged |
| Focus ring | `accent-primary`, 2px, 2px offset | `accent-on-dark` |

Every blue-text role becomes turquoise in dark, because Blu scuro fails as
small text there. `accent-fill` appears in text selection and on the one primary action of a
landing page, with `text-on-accent`.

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

| Role | Size | Use |
|---|---|---|
| `tiny` | 12px | Smallest annotation; not for mono on desktop |
| `small` | 13px | Mono labels, captions, meta |
| `regular` | 14px | Mono identifiers, secondary rows |
| `body` | 18-19px | Prose, lead, card and row titles |
| `jobTitle` | 21-24px | Entry titles, step titles |
| `sectionHeading` | 28-36px | Page and section headings |
| `name` | 44-72px | A person's name on a landing page |
| `display` | 52-120px (`type-display`; the `--text-display` token, 44-84px, is for smaller titles) | The one title of a landing page |

A role sets size and line height only. The rest is orthogonal props of
`Typography`: `fontVariant` (serif, mono), `tone` (primary by default,
secondary, accent, inherit), `weight` (normal, semibold), `uppercase`,
`spaced` (wide tracking for uppercase mono labels) and `italic`. A label is
`small` + mono + uppercase + spaced + secondary.

- Headings use `text-wrap: balance`, prose `text-wrap: pretty`.
- `font-synthesis: none`: no faux bold or italic.

## Layout

### Spacing

<!-- design:spacing -->
| Token | Value |
|---|---|
| `section-y` | 128px |
| `space-0` | 0px |
| `space-1` | 1px |
| `space-2` | 2px |
| `space-3` | 3px |
| `space-4` | 4px |
| `space-8` | 8px |
| `space-12` | 12px |
| `space-14` | 14px |
| `space-16` | 16px |
| `space-18` | 18px |
| `space-20` | 20px |
| `space-24` | 24px |
| `space-28` | 28px |
| `space-32` | 32px |
| `space-36` | 36px |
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
| `size-header-height` | 64px |
| `size-page-width` | 1152px |
| `size-column-width` | 760px |
| `size-menu-width` | 180px |
<!-- /design:size -->

*Generated.* Width, height and track sizes: `w-size-44`, `min-h-size-44`. A spacing class never reads a size token.

### Scales

<!-- design:scales -->
| Group | Token | Value |
|---|---|---|
| text-role | `tiny` | `12px` |
| text-role | `tiny--line-height` | `1.2` |
| text-role | `small` | `13px` |
| text-role | `small--line-height` | `1.3` |
| text-role | `regular` | `14px` |
| text-role | `regular--line-height` | `1.35` |
| text-role | `body` | `clamp(18px, 4vw, 19px)` |
| text-role | `body--line-height` | `1.5` |
| text-role | `jobTitle` | `clamp(21px, 2.6vw, 24px)` |
| text-role | `jobTitle--line-height` | `1.1` |
| text-role | `sectionHeading` | `clamp(28px, 4vw, 36px)` |
| text-role | `sectionHeading--line-height` | `1.1` |
| text-role | `name` | `clamp(44px, 5.6vw, 72px)` |
| text-role | `name--line-height` | `1.0` |
| text-role | `display` | `clamp(44px, 6.4vw, 84px)` |
| text-role | `display--line-height` | `1.0` |
| tracking | `0` | `0em` |
| tracking | `20` | `0.02em` |
| tracking | `30` | `0.03em` |
| tracking | `40` | `0.04em` |
| tracking | `80` | `0.08em` |
| tracking | `120` | `0.12em` |
| tracking | `140` | `0.14em` |
| font-weight | `normal` | `400` |
| font-weight | `semibold` | `600` |
| font-weight | `bold` | `700` |
| radius | `1` | `1px` |
| radius | `2` | `2px` |
| radius | `4` | `4px` |
| radius | `8` | `8px` |
| shadow | `knob-edge` | `inset 0 0 0 1.5px var(--color-text-primary)` |
| duration | `hover` | `150ms` |
| mixed-colours | `border-on-dark-strong` | `color-mix(in oklch, var(--color-text-on-dark) 36%, transparent)` |
<!-- /design:scales -->

*Generated.*

### Responsive

<!-- design:responsive -->
| Viewport | What changes |
|---|---|
| ≥1280px | Docs show the on-this-page column (`xwide`). |
| ≥1024px | The sidebar replaces the phone header (`wide`): on the right of a 760px column on landing pages, on the left of docs. |
| 641-1023px | Tablet: the `tablet` variant applies; phone header. |
| ≤640px | Phone: section spacing 80px, body 18px, two-column card grids. |
| ≤430px | `narrow` variant for further small-phone adjustments. |
| ≤389px | Theme and language move from the header into the menu (`slim`). |
| ≤340px | `tiny` variant for the narrowest phones. |
<!-- /design:responsive -->

*Generated.* Variants: `xwide`, `wide`, `tablet`, `slim`, `narrow`, `tiny`; `dark` follows the persisted
toggle, `js` applies once scripts run.

## Cards

Long lists are card grids; a short text inventory stays rows. `CardGrid` is two
columns on a phone (one for cards with prose, such as projects) and two or three
from 641px, with 8px between outlined cards and 16px (32px from 641px) between
flat ones.

- **Outlined card**: 1px `border-subtle`, 8px radius, 12px padding on a phone
  and 16px from 641px, at least 64px high. A linked one takes the accent border
  and `surface-card` fill on hover, and an ink border when pressed.
- **Flat card**: no border, fill or hover change. Use it for supporting lists so
  the outlined ones stay loudest.
- **Filled card**: `surface-card` fill, no border, no link and no hover change.
  Use it for static facts, such as what an agent can spawn.
- **Content**: an optional 24px picture in `text-secondary` (a logo where one
  exists, otherwise a Phosphor duotone icon), a title, at most one line, a tag
  and mono meta. The mapping from item to icon belongs to the project.
- **Titles** use existing type roles: `lead` by default, `body` on a flat card,
  mono `small` for identifiers, italic `body` for notes, `jobTitle` for
  projects. No one-off sizes.

## Page frame and navigation

- **Landing pages**: a 760px column and a 180px sidebar on its right from
  1024px (`LandingFrame`). Collapsed, the sidebar keeps language, theme and the
  profile icons, and the column stays 760px, centred.
- **Docs**: the same sidebar component as a left column from 1024px; the
  on-this-page column from 1280px, a disclosure below that.
- **Phone header** (to 1023px): brand, theme switch, search where there is one,
  language button with its flag, menu button. The menu is a modal dialog that
  keeps every group and link; below 390px theme and language move into it.
- **Brand**: the magenta line under a personal mark (`BrandMark`); a product
  wordmark carries its own magenta asterisk instead.
- **Keyboard**: Esc closes the menu and the language list and returns focus to
  the button that opened it.

## Icons


Icons are monochrome SVG marks: never multi-colour, never faux-weight, always
paired with an accessible name for icon-only controls. Each icon is sized relative
to its cap height and separated from adjacent text by a spacing token.

| Context | Default icon | Size | Spacing | Alt text |
|---|---|---|---|---|
| `ThemeToggle` | square knob in a bordered button | 36×18 track | | `aria-label`; the word only in a menu row |
| Menu / close | Phosphor `list` / `x`, no duotone background | 20px | | `aria-label` |
| Search | Phosphor duotone magnifier | 20px | | `aria-label` |
| External link | external arrow (text `↗`) | `size-16` | `gap-4` | `href` in print |
| `SkipLink` | none, text only | | | "Skip to content" |
| Brand mark | text asterisk `*`, magenta | with the wordmark | none | decorative |
| Previous / next page | text `←` `→` | with the label | a word space | the words "Previous", "Next" |
| Disclosure | the browser's `details` marker | `text-tiny` | a word space | the summary text |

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

## References

Checked in Mobbin and Refero before design (23 Dec 2026).

| Decision | Reference | Taken | Left |
|---|---|---|---|
| Drafting field, corner loops, serif statement with italic aside, dark chapter | [Hex](https://refero.design/styles/52c362f0-33ce-4035-9d2d-202c7fab95ae) (Refero) | Composition and marks | Its palette and fonts: Marginalia colours and Newsreader stay |
| Numbered columns over one real session | [Firecrawl](https://mobbin.com/sites/sections/53e926f9-d160-43c8-8641-9b7de2c73581) (Mobbin) | Structure | Brand, commands |
| Docs sidebar fill and coloured page label | [Dub docs](https://refero.design/pages/00923352-7622-485d-a688-85c1c9a12513) (Refero) | Hierarchy | Gradient and imagery |
| Search results with location and excerpt | [Appwrite search](https://refero.design/pages/86bdb9ce-2763-4219-ad9f-1e82aa925ee9) (Refero) | Row anatomy | Header |
| Search-first and serif-accent docs, considered and not used | [Slack help](https://mobbin.com/sites/sections/1efe57f2-768d-4d54-9f83-cf3606d30555), [ReadMe](https://mobbin.com/sites/sections/6f579ab9-de76-40fe-aac5-06d5891ba595) (Mobbin) | none | all |
