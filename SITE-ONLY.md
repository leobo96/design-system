# Site-only

What stays in `leobo96.github.io` (extracted at `68bb7ff`) and is not in `theme.css`. The site keeps declaring these in its own `@theme` after importing the package. The rail variants, rail type roles and page frame now ship in the package's `rail.css`, so a site that imports it does not declare them. Names that match the boundary deny-list (`rail`, `hero`, `stack`, `mark-`, `tile`, `cinema`, `plannix`, `page-margin`, `page-gap`, `page-max`, `content-max`) are definite; the rest are **borderline** (used by one site component) and are listed for Leo to rule on: moving one into the core later is a minor release.

## mark (deny-list)

| Name | Value |
|---|---|
| `@utility filter-mark` |  |
| `@utility filter-mark-dark` |  |
| `@utility mark-size` |  |
| `@utility mark-scale-compact` |  |
| `@utility mark-glyph` |  |
| `@utility opacity-mark` |  |
| `@utility opacity-mark-lit` |  |
| `@utility opacity-mark-dark` |  |
| `@utility opacity-mark-dark-lit` |  |

## photo filter

| Name | Value |
|---|---|
| `@utility filter-cover` |  |
| `@utility filter-cover-dark` |  |
| `@utility filter-portrait-dark` |  |

## rail (deny-list)

| Name | Value |
|---|---|
| `@utility scrollbar-rail` |  |

## rail cue (deny-list)

| Name | Value |
|---|---|
| `@utility bg-cue-plate` |  |

## site (deny-list)

| Name | Value |
|---|---|
| `--animate-hero-rise / @keyframes hero-rise` | `hero-rise 500ms` |

## site behaviour

| Name | Value |
|---|---|
| `.reveal / .reveal.revealed` | `scroll-reveal state driven by App.tsx` |
| `html.anchor-load` | `site boot script hook` |

## site grid areas

| Name | Value |
|---|---|
| `@utility area-*` |  |
| `@utility areas-*` |  |

## site layout

| Name | Value |
|---|---|
| `layout vars (viewport/rail)` | `--spacing-rail-width/page-gap at 1025-1100px, html[data-rail=collapsed]` |

## site layout/component (deny-list)

| Name | Value |
|---|---|
| `--breakpoint-rail` | `1025px` |
| `--color-mark-tile` | `oklch(0 0 0 / 0.045)` |
| `--color-mark-ring` | `oklch(0 0 0 / 0.06)` |
| `--spacing-rail-stack` | `clamp(var(--spacing-32), 5vh, var(--spacing-56))` |
| `--spacing-content-max` | `760px` |
| `--spacing-rail-width` | `180px` |
| `--spacing-rail-width-collapsed` | `64px` |
| `--spacing-page-gap` | `64px` |
| `--spacing-page-max` | `1100px` |
| `--spacing-mark-glyph` | `29px` |
| `--spacing-page-margin` | `calc( ( 100vw - var(--spacing-rail-width) - var(--spacing-page-gap) - var(--spacing-content-max) ) / 2 )` |
| `--spacing-rail-left` | `calc( var(--spacing-page-margin) + var(--spacing-content-max) + var(--spacing-page-gap) )` |
| `--spacing-rail-height` | `calc(100dvh - 63px)` |
| `--spacing-page-bar-max` | `calc(var(--spacing-content-max) + var(--spacing-56))` |
| `--spacing-page-phone-max` | `calc(var(--spacing-content-max) + var(--spacing-40))` |
| `--spacing-content-inset` | `min( var(--spacing-content-max), calc(100% - var(--spacing-56)) )` |
| `--spacing-content-inset-phone` | `calc(100% - var(--spacing-40))` |
| `--z-index-rail-foot` | `2` |
| `--z-index-rail-cue` | `3` |
| `--z-index-rail` | `40` |
| `--opacity-mark-muted` | `0.82` |
| `--opacity-mark-rest` | `0.72` |
| `--opacity-mark-lift` | `0.18` |
| `--scale-mark-compact` | `0.72` |
| `--grid-template-columns-stack-link` | `var(--spacing-36) minmax(0, 1fr)` |
| `--grid-template-columns-stack-link-phone` | `var(--spacing-30) minmax(0, 1fr)` |
| `--grid-areas-stack-phone` | `"mark name" "line line"` |
| `--transition-duration-rail` | `280ms` |
| `--transition-property-rail-box` | `width, left` |
| `--color-mark-tile` | `oklch(1 0 0 / 0.06)` |
| `--color-mark-ring` | `oklch(1 0 0 / 0.1)` |
| `--text-heroLine` | `20px` |
| `--text-heroLine--line-height` | `1.55` |
| `--text-heroLine--font-weight` | `400` |
| `--text-stackName` | `14px` |
| `--text-stackName--line-height` | `1.65` |
| `--text-stackName--letter-spacing` | `0.04em` |
| `--text-stackName--font-weight` | `400` |
| `--text-railHeading` | `13px` |
| `--text-railHeading--line-height` | `1.5` |
| `--text-railHeading--letter-spacing` | `0.14em` |
| `--text-railHeading--font-weight` | `700` |
| `--text-railMark` | `28px` |
| `--text-railMark--line-height` | `1.1` |
| `--text-railMark--font-weight` | `600` |
| `--text-railNote` | `16px` |
| `--text-railNote--line-height` | `1.3` |
| `--text-railNote--font-weight` | `400` |
| `--text-heroLine-phone` | `19px` |
| `--text-heroLine-phone--letter-spacing` | `-0.005em` |
| `--text-stackName-phone` | `13px` |
| `--text-stackName-phone--letter-spacing` | `0.01em` |

## site markup

| Name | Value |
|---|---|
| `print rules for .stack-inventory / .entry-figure-link` |  |

## site variant

| Name | Value |
|---|---|
| `@custom-variant rail-collapsed` | `(&:where([data-rail="collapsed"] *))` |
| `@custom-variant rail-850` | `(@media (min-width: 1025px) and (max-height: 850px))` |
| `@custom-variant rail-short` | `(@media (min-width: 1025px) and (max-height: 760px))` |
| `@custom-variant rail-640` | `(@media (min-width: 1025px) and (max-height: 640px))` |
| `@custom-variant rail-479` | `(@media (min-width: 1025px) and (max-height: 479px))` |
| `@custom-variant rail-438` | `(@media (min-width: 1025px) and (max-height: 438px))` |
| `@custom-variant rail-compact` | `(@media (min-width: 1025px) and (max-width: 1100px))` |
| `@custom-variant hero-stacked` | `(@media (max-width: 522px))` |
| `@custom-variant inventory-compact` | `(@media (max-width: 819px))` |
| `@custom-variant heading-inside` | `(& .section-heading)` |
| `@custom-variant child-span` | `(& > span)` |
| `@custom-variant first-span` | `(& > span:first-child)` |
| `@custom-variant last-span` | `(& > span:last-child)` |
| `@custom-variant child-2` | `(& > :nth-child(2))` |
| `@custom-variant child-3` | `(& > :nth-child(3))` |
| `@custom-variant child-4` | `(& > :nth-child(4))` |
| `@custom-variant child-5` | `(& > :nth-child(5))` |

## stack (deny-list)

| Name | Value |
|---|---|
| `@utility nudge-stack` |  |

## named size, single component

| Name | Value |
|---|---|
| `--spacing-mark` | `26px` |

## photo filter, single-component

| Name | Value |
|---|---|
| `@utility filter-logo-mono` |  |

## single-component

| Name | Value |
|---|---|
| `@utility nudge-entry` |  |
| `@utility raise-chevron` |  |
| `@utility raise-dots` |  |

## single-component (borderline)

| Name | Value |
|---|---|
| `--color-border-portrait` | `secondary or on-dark ink thinned toward the page. Dark remaps the underlying ink, so only the portrait hairline needs its own dark step. */ --color-border-portrait: color-mix( in oklch, var(--color-text-secondary) 24%, transparent )` |
| `--color-border-dots` | `color-mix( in oklch, var(--color-text-secondary) 30%, transparent )` |
| `--color-scrollbar-thumb` | `color-mix( in oklch, var(--color-text-secondary) 45%, transparent )` |
| `--spacing-portrait` | `one meaning each, built from the scale where it has the step. */ --spacing-portrait: 216px` |
| `--spacing-portrait-compact` | `184px` |
| `--spacing-portrait-phone` | `240px` |
| `--spacing-entry-figure` | `104px` |
| `--spacing-entry-figure-phone` | `92px` |
| `--spacing-inventory-label` | `212px` |
| `--spacing-icon-gap` | `0.32em` |
| `--spacing-toggle-label` | `5ch` |
| `--spacing-cue-plate` | `26px` |
| `--spacing-above` | `calc(100% + var(--spacing-2))` |
| `--spacing-portrait-fit` | `min(var(--spacing-portrait), 100%)` |
| `--spacing-portrait-fit-phone` | `min(var(--spacing-portrait-phone), 66vw)` |
| `--spacing-entry-figure-fit` | `min(var(--spacing-entry-figure), 100%)` |
| `--spacing-entry-figure-fit-phone` | `min(var(--spacing-entry-figure-phone), 100%)` |
| `--aspect-portrait` | `3 / 4` |
| `--aspect-entry-figure` | `184 / 276` |
| `--z-index-bar` | `50` |
| `--z-index-footer` | `60` |
| `--grid-template-columns-page` | `minmax(0, var(--spacing-content-max)) var(--spacing-rail-width)` |
| `--grid-template-columns-about` | `var(--spacing-portrait) minmax(0, 1fr)` |
| `--grid-template-columns-about-compact` | `var(--spacing-portrait-compact) minmax(0, 1fr)` |
| `--grid-template-columns-entry-figure` | `var(--spacing-entry-figure) minmax(0, 1fr)` |
| `--grid-template-columns-entry-figure-phone` | `var(--spacing-entry-figure-phone) minmax(0, 1fr)` |
| `--grid-template-columns-inventory` | `var(--spacing-inventory-label) minmax(0, 1fr)` |
| `--grid-template-columns-book-row` | `auto minmax(var(--spacing-24), 1fr) auto` |
| `--grid-areas-about` | `"portrait copy"` |
| `--grid-areas-about-phone` | `"heading" "copy" "portrait"` |
| `--color-border-portrait` | `color-mix( in oklch, var(--color-text-secondary) 36%, transparent )` |
| `--text-inventoryTitle` | `20px` |
| `--text-inventoryTitle--line-height` | `1.3` |
| `--text-inventoryTitle--font-weight` | `400` |
| `--text-inventoryTool` | `13px` |
| `--text-inventoryTool--line-height` | `1.35` |
| `--text-inventoryTool--font-weight` | `400` |
| `--text-bookTitle` | `20px` |
| `--text-bookTitle--line-height` | `1.3` |
| `--text-bookTitle--font-weight` | `400` |
| `--text-bookMeta` | `13px` |
| `--text-bookMeta--line-height` | `1.5` |
| `--text-bookMeta--font-weight` | `400` |
| `--text-clockLabel` | `13px` |
| `--text-clockLabel--font-weight` | `400` |
| `--text-clockTime` | `13px` |
| `--text-clockTime--font-weight` | `600` |
| `--text-signatureMark` | `24px` |
| `--text-signatureMark--line-height` | `1.1` |
| `--text-signatureMark--font-weight` | `600` |
| `--text-signatureNote` | `16px` |
| `--text-signatureNote--line-height` | `1.3` |
| `--text-signatureNote--font-weight` | `400` |

## Added after review (single-component, invisible to the deny-list)

| Name | Value |
|---|---|
| `--text-name`, `--text-jobTitle` (+ `--line-height`, `--letter-spacing`, `--font-weight`) | `clamp(44px, 6vw, 64px)`, `clamp(21px, 2.6vw, 26px)`: used only by the site's hero |
| `--scale-mark`, `--scale-mark-compact` | `0.85`, `0.72`: used only by the dropped stack-mark utilities |
| `--transition-property-nudge` | `transform`: used only by the dropped nudge utilities |
