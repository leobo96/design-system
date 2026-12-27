# Changelog
## 0.5.0 — Cards and phone navigation

- Added: `Card`, `CardGrid`, `IconButton`, `LanguageSwitch`, `Flag`, `FilterField`, `EmptyState`, `TypeNav`, `NavList`, `ProfileLinks`, `BrandMark`, `LandingFrame`, `PhoneHeader`; `Icon` gains `menu`, `close`, `search`.
- Changed (breaking): consumers of `SiteLayout`, `WikiLayout` or `DocsPageLayout` must import `rail.css`. The rail starts at 1024px (was 1025) and `wide` with it; the docs on-this-page column moved to the new `xwide` (1280px).
- Changed (breaking): `ThemeToggle` is a bordered button without a state word; `placement` and `compactOnPhone` are gone, `showWord` is new.
- Changed (breaking): `Slab` takes the opposite theme of the page (`data-theme="inverse"`) and sits inside the column with an 8px radius; it no longer has its own hairlines.
- Changed (breaking): `SiteLayout` has a right rail and a phone header; `WikiLayout` takes `sidebar` for its menu and has no top bar from 1024px; `DocsPageLayout` draws a left `Rail` and lost its "Sections" drawer.
- `Rail` takes `side`, `labels`, an optional `onToggle` and `foot`.
- The docs `Sidebar` rows are mono with a filled current row, no side rules. The wiki home rail has no collapse toggle.
- Search: results show a picture (`resultIcon`), the name and "plugin · type"; a clear button; nothing found offers one "Clear search" (`paletteClear`). The `suggestions` prop is gone.
- `OnThisPage` headings take a `level`; flat link titles are underlined; `Card` takes `iconPlacement="beside"`; `WikiLayout` takes `frame`. Below 1024px `rail.css` sets the anchor offset to the 64px header.
- Docs show the breadcrumb from 1024px and the type label below it.
- `SiteLayout` keeps a collapsed rail (`useRail`): the consumer's `<head>` boot script must set `js` on `<html>` and `data-rail` from `localStorage["leo-rail"]` before paint.
- New optional translations, each with an English default: `menu`, `closeMenu`, `theme`, `sidebar`, `homeLabel`, `paletteClear`.
- `Colophon` no longer sets its own width or padding: place it in a column. `tablet` ends at 1023px. `dark:` utilities do not apply inside a `Slab` on a light page.
- Without script, the phone header lists its menu and language links.
- `Card` takes `variant="filled"` for static facts; `Section` takes `rhythm="plain"` with `intro`; `ProfileLink` takes `short`; `SiteLabels` and `MilanTime` take `city`.
- The theme switch and the rail toggle read right before hydration; `WikiLayout` moves focus to the title only after a navigation; the edit link stays in the page foot up to 1279px.
- The language button takes focus on open, so Esc closes its list in Safari.
- A breadcrumb always ends on the current page. `InstallCommand` says when copying failed (`failedLabel`). Pressed states on controls. `useTheme` instances stay in step.
- New variants: `slim` (to 389px), `xwide`; utilities `card-link`, `search-clearless`, `max-w-column`, `w-sidebar-menu`.
## 0.4.0 — Dark chapter

- Fix: the site header marks the section a jump lands on; side-by-side sections follow the address.
- Fix: the phone section links wrap instead of scrolling; `InstallCommand` breaks between words first.
- Fix: a failed search load says so and retries (`translations.paletteError`, `paletteRetry`).
- New optional translations: `themeLight`, `themeDark`, `darkMode`, `paletteLoading`; each has an English default.
- `theme.css` owns the layout names the components use: `wide`, `max-w-page`, `w-sidebar`, `w-toc`, `h-header`, `top-header`, `max-h-under-header`, and the state colours.
- The wiki header is one row: keep `navItems` to one or two short entries. An entry is current when the path's first segment is its key or one of its sections.
- `Typography` adds the roles `label`, `lead` and `quiet`.
- `PageFoot` shows nothing without a date or an edit link; the "not tracked" line is gone.
- Removed unused props: `DocsPageLayout` `guide`, `Footer` `Ast`, `SiteHeaderProps` `aboutLinks`.

- Fix: `useTheme` saves the toggle choice, so it survives a reload.
- Search rows are two lines with the match marked; full screen with a Close button on phones (`translations.paletteClose`).
- `InstallCommand` takes `prompt` ("" for text that is not a command).
- `Sidebar` omits a nested part heading that only repeats its one link.
- `Slab` has a hairline above and below so its edges hold on a dark page; the header links scroll in one row on phones.
- `draft-field`, `draft-frame`, `type-display`, `type-statement`, `type-aside` utilities (reference: Hex on Refero). Palette unchanged.
- Search results show where the entry lives, its name and an excerpt, and scroll inside the dialog (reference: Appwrite docs search).
- Docs sidebar fills the current row; the page type is a coloured label, not a chip (reference: Dub docs).

- Added: `Slab` (a dark chapter on a light page), the `display` type role, `text-on-accent`, `w-name-col`.
- Changed (breaking): `SiteLayout` is a sticky header bar, a full-width `<main>` and a footer; the side rail and its props (`railExpanded`, `toggleRail`) are gone. `rail.css` still ships.
- Changed: `jobTitle` 21-24px, `sectionHeading` 28-36px, `name` 44-72px; dark `surface-dark` is darker; entry text is `body` at normal weight with underlined title links and mono labels; index names share a column.
- Changed: the theme toggle shows at every width (it showed only at tablet widths in a header bar); dark scopes and dark theme print as ink on white.
- Changed: entry rows are ruled; the external mark on a linked title is a text-sized ↗; on phones the site header keeps the mark and the theme word on one row, sections below.
- Changed: `RevealList` rows are still; they no longer fade in on load or on scroll.
- Fixed: a link inside an entry paragraph was a `<div>` inside a `<p>`, which broke hydration; `<html>` no longer warns about the theme script.

- Fixed: the phone sections drawer has a hairline edge instead of the browser's black border.
- Fixed: at tablet width the header uses the two-row layout; the wordmark no longer wraps and nothing is pushed off screen.

- Added: `Typography` takes `tone`, `weight` and `spaced`; defaults keep today's output. `LinkList` and `GroupedLinkList` have a `stacked` variant.
- Changed (docs components only): labels are small uppercase mono in secondary ink; chips are compact; buttons have no grey fill; `DocsPageLayout` no longer prints the `where` line (the breadcrumb and chip say it); collapsed groups show a disclosure marker.
- Changed: on phones the theme toggle sits in the top bar and the links fit one row; the programmatically focused page title has no outline.
- Fixed: "Edit this page" showed two arrows.

- `InstallCommand` no longer hides the command from screen readers.

- Fixed: `theme.css` has its base layer again (page background, body type, links, lists, focus, print). It was dropped by 54bacc1.
- Fixed: restored the `phone` breakpoint, the font weights, `clip-hidden`/`clip-none` and `max-w-measure`, which components use.
- Fixed: the focused skip link sits above the header; the current header and sidebar links are marked; on phones the theme toggle stays in view; search inputs are 19px.
- Added: tests for the base layer and the classes layouts rely on.
- Fixed: a long `InstallCommand` wraps instead of pushing its copy button out of view; header links have no underline; `DataList` stacks name above value.

- Fixed: line heights use `--text-<role>--line-height`, so they now apply; `useRail` no longer writes "expanded" over a stored collapse on load; the toggle sizes and rule animation are in `theme.css`.
- Fixed: dark theme toggle knob and track; a collapsed rail no longer stacks the top-bar toggle; 12px top-bar labels at 340px; `rail.css` defines everything `SiteLayout` uses.

- Layout: `Rail` (fixed side rail with collapse toggle and overflow cue; `head`, `children` and `foot` slots) and `useRail` (collapse state persisted under `RAIL_STORAGE_KEY`). `Navigation` composes `Rail`; its props are unchanged.
- `rail.css`: the rail variants, page frame and rail type roles, plus `@source` for the package. Import it after `theme.css`.
- Fixed: the theme toggle and clock sat inside the overflow cue, hidden above 438px of height.
- Fixed: `Reveal` passes `className`, `id` and `aria-hidden` to its element.
- Fixed: rail, footer, toggle and clock use classes that exist in the current theme.

## 0.3.17

- `WikiLayout` takes the current `pathname` as a prop instead of reading `window.location` during render, so TanStack Start SSR/prerender works. `DocsPageLayout` and `WikiLayout` are exported for the toolkit wiki.

## 0.3.8

- Storybook latest (11.0.7) without addons — addons@8.x incompatible with v11
- `.storybook/main.ts` simplified (no addons array)

## 0.3.7

## 0.3.6

- Components: `LinkList` (vertical list of link rows with default/card/tight variants), `DataList` (vertical list of name/value pairs with default/compact variants). Both use only `theme.css` tokens.

## 0.3.5

- Components: `InstallCommand` (command with copy-to-clipboard button), `FallbackNote` (italic control-label with left accent border). Both use only `theme.css` tokens.

## 0.3.4

- Components: `LinkRow`, `IndexSection`, `SectionGroup`, `PageFooter`, `ThemeToggle` (rail/bar placements, self-contained on theme.css tokens).

## 0.3.3

- Components: `Icon` (general icon keyed by `id`, supports `external`), `MilanTime` (live Europe/Rome clock), `SignatureRule` (animated magenta rule). All use only `theme.css` tokens.

## 0.3.2

- `SkipLink`: added `className` prop so sites can override focus styling; `children` for custom link text. Wiki adopts it (`to="page-title"` + i18n text) and removes its local `SkipLink` component.

## 0.3.1

- Components: `Chip` (default/guide variants), `ExternalLink` (safe target+rel), `Button` (theme-styled, 44px min hit).
- Tests: 27 tests pass; all components compile cleanly via `tsc`.

## 0.3.0

- Component library: shared React components (`Typography`, `Section`, `CodeBlock`, `SkipLink`) under `src/components/`, built only on `theme.css` tokens — nothing from `SITE-ONLY.md`. TypeScript build emits `dist/`.
- Exports: each `./src/components/*` now resolves to compiled `dist/components/*.js`.
- `peerDependencies`: `react`, `tailwind-variants` added alongside `tailwindcss`. Sites provide them at runtime.
- `"private": true` plus `publishConfig.registry` (`npm.pkg.github.com`) to block accidental public npm publishing.
- Tests: fixed `import.meta.dirname` (Node 21) and compile-test temp dir resolution; 27 tests pass.

## 0.2.1

- `design-sync` generates and checks the `size:` block (the Size table in `DESIGN.md`); removes the 0.2.0 known gap.

## 0.2.0

Matches the site's `spacing-tokens` work (site PR #10).

- Breaking: `--spacing-1`, `-3`, `-5`, `-9`, `-14`, `-18`, `-30`, `-36` are gone. Spacing is the on-scale steps (0, 2, 4, 8, 12, 16, 20, 24, 28, 32, 40, 44, 48, 56, 64, 72) plus `section-y`.
- New `--size-*` scale (0, 1, 3, 9, 12, 14, 18, 24, 28, 30, 36, 40, 44, 48, 56) for width, height and tracks, with the `w-size-*`, `h-size-*`, `min-w-size-*`, `min-h-size-*` and `max-w-size-*` utilities. A spacing class never reads a size token.
- `underline-offset` link and current are 4px.

## 0.1.0

First release. The core Marginalia theme extracted from the site (`leobo96.github.io`) at commit `68bb7ff0b96dcf630c117f433eea7c3ccf2723c6`:

- `theme.css`: Tailwind v4 `@theme` core (colour, type, spacing scale, radius, motion), the dark remap, named utilities, base layer, `dark`/`js`/`tablet`/`narrow`/`tiny` variants.
- `fonts.css`: inlined Newsreader subsets (OFL).
- `DESIGN.md`: the canonical core design document, generated tables kept in step by `design-sync`.
- Commands: `design-sync`, `design-check-arbitrary`.
- `SITE-ONLY.md` (repository only): tokens and variants left in the site, with borderline ones flagged.

Known gap: the site's uncommitted `--size-*` / smaller spacing-scale split is not in this release. Expect 0.2.0 when the site commits it.
