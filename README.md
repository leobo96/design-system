# @leobo96/design-system

Marginalia: the shared Tailwind v4 theme and `DESIGN.md` for Leonardo Bonaventura's projects (the personal site and the toolkit wiki). One theme for all; a project adds only its own extensions.

## Install

```json
"@leobo96/design-system": "github:leobo96/design-system#v0.2.1"
```

## Use

```css
@import "@leobo96/design-system/theme.css";

/* The project's own extensions, after the import. A later value wins. */
@theme {
  --spacing-section-y: 64px;
}
```

`theme.css` imports Tailwind's theme and utilities layers and `fonts.css`. Tailwind's defaults are off, so `p-8` is 8px and `text-text-primary` is the ink colour. Dark is a full remap under `[data-theme="dark"]`.

Read `DESIGN.md` for tokens, rules and contrast. A project's own `DESIGN.md` lists only its extensions and links here.

## Rail

`Rail`, `LandingFrame`, `SiteLayout`, `WikiLayout` and `DocsPageLayout` need `@import "@leobo96/design-system/rail.css";` after `theme.css`; it also makes Tailwind scan the library's classes. The boot script sets `js` on `<html>` (the collapse toggle shows only then) and `data-rail="collapsed"` from `localStorage["leo-rail"]` to keep a collapsed rail across loads.

## Commands

- `design-check-arbitrary <srcDir> [--skip <file> ...]`: exit 1 on any Tailwind arbitrary value (`text-[13px]`) in a class string.
- `design-sync [--check] --css <theme.css> --md <DESIGN.md>`: rewrite the frontmatter tokens and generated tables from the CSS; `--check` writes nothing and exits 1 naming each drifting token.

## Change a token

1. Edit `theme.css`.
2. Run `node bin/design-sync.mjs --css theme.css --md DESIGN.md`.
3. `npm test`, add a line to `CHANGELOG.md`, bump the version, tag `vX.Y.Z`.

`python3 scripts/compare-with-site.py <siteRepo>` checks the core against the site's pinned commit (`SOURCE.md`).

## The boundary

`theme.css` holds no layout; the rail and its page frame are in `rail.css`. The core holds no site layout: nothing whose name matches `rail`, `hero`, `stack`, `mark-`, `tile`, `cinema`, `plannix`, `page-margin`, `page-gap`, `page-max` or `content-max`. A test fails and names the offender. Single-component tokens that were left out are listed in `SITE-ONLY.md`.
