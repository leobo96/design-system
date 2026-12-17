# Changelog

## 0.1.0

First release. The core Marginalia theme extracted from the site (`leobo96.github.io`) at commit `68bb7ff0b96dcf630c117f433eea7c3ccf2723c6`:

- `theme.css`: Tailwind v4 `@theme` core (colour, type, spacing scale, radius, motion), the dark remap, named utilities, base layer, `dark`/`js`/`tablet`/`narrow`/`tiny` variants.
- `fonts.css`: inlined Newsreader subsets (OFL).
- `DESIGN.md`: the canonical core design document, generated tables kept in step by `design-sync`.
- Commands: `design-sync`, `design-check-arbitrary`.
- `SITE-ONLY.md` (repository only): tokens and variants left in the site, with borderline ones flagged.

Known gap: the site's uncommitted `--size-*` / smaller spacing-scale split is not in this release. Expect 0.2.0 when the site commits it.
