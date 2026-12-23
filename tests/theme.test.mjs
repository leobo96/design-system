import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../theme.css", import.meta.url), "utf8");
const fonts = readFileSync(new URL("../fonts.css", import.meta.url), "utf8");
const DENY = /rail|hero|stack|mark(-|$)|tile|cinema|plannix|page-margin|page-gap|page-max|content-max/;
// Single-component tokens the deny-list regexp cannot see (review: used only by the site's hero, marks and nudges).
const SITE_ONLY_EXACT = ["--scale-mark", "--scale-mark-compact", "--transition-property-nudge"];
// Core tokens that contain deny-listed words but are shared design-system roles (not site-only).
const STACK_CORE_TOKENS = [
  "--text-stackTitle", "--text-stackLabel",
  "--text-stackName", "--text-stackName--line-height",
  "--text-railHeading", "--text-railMark", "--text-railNote",
  "--text-railText", "--text-railMarkLink", "--text-railToggle",
  "--text-railChevron", "--text-railCue",
  "--text-heroLine", "--text-heroLine--line-height",
  "--text-heroLineBlock", "--text-heroLineBlock--line-height",
  "--text-stackGroupBlock", "--text-stackGroupBlock--line-height",
  "--text-stackLineBlock", "--text-stackLineBlock--line-height",
];
// Scale as committed in the site at 68bb7ff (the site's uncommitted --size-* split is not in it).
const SCALE = [0, 1, 2, 3, 4, 8, 12, 14, 16, 18, 20, 24, 28, 32, 36, 40, 44, 48, 56, 64, 72];

const blocks = (re) => [...css.matchAll(re)].map((m) => m[1]);
const themeBody = blocks(/@theme static \{([\s\S]*?)\n\}/g).join("\n");
const darkBody = blocks(/\[data-theme="dark"\] \{([\s\S]*?)\n\}/g).join("\n");
const names = (body) => [...body.matchAll(/^\s*(--[a-z0-9-]+)\s*:/gim)].map((m) => m[1]);

test("spacing scale is the site's numeric scale plus section-y", () => {
  const keys = names(themeBody)
    .filter((n) => n.startsWith("--spacing-"))
    .map((n) => n.slice("--spacing-".length));
  const numeric = keys.filter((k) => /^\d+$/.test(k)).map(Number);
  assert.deepEqual(numeric, SCALE);
  assert.deepEqual(keys.filter((k) => !/^\d+$/.test(k)), ["section-y"]);
});

test("no site-only token or variant in the core", () => {
  const offenders = [
    ...names(themeBody),
    ...names(darkBody),
    ...[...css.matchAll(/@custom-variant ([\w-]+)/g)].map((m) => m[1]),
  ].filter((n) => DENY.test(n) && !STACK_CORE_TOKENS.some((allowed) => n === allowed || n.startsWith(allowed + "--")));
  assert.deepEqual(offenders, [], `site-only names in core: ${offenders.join(", ")}`);
});

test("single-component tokens named in SITE-ONLY.md are not in the core", () => {
  const present = names(themeBody).filter((n) => SITE_ONLY_EXACT.some((x) => n === x || n.startsWith(x + "--")));
  assert.deepEqual(present, []);
});

test("dark remaps the core colour roles and only remaps declared colours", () => {
  const light = new Set(names(themeBody).filter((n) => n.startsWith("--color-")));
  const dark = names(darkBody).filter((n) => n.startsWith("--color-"));
  for (const role of ["surface-page", "surface-card", "text-primary", "text-secondary", "accent-primary", "accent-text-small", "border-subtle", "focus-ring"]) {
    assert.ok(dark.includes(`--color-${role}`), `dark is missing --color-${role}`);
  }
  for (const n of dark) assert.ok(light.has(n), `dark remaps ${n} that light never declares`);
});

test("no url( points at http", () => {
  for (const src of [css, fonts]) assert.ok(!/url\([^)]*http/i.test(src));
  assert.ok(/url\(/.test(fonts), "fonts.css carries inlined faces");
});

test("tailwind defaults are disabled and fonts are imported", () => {
  assert.match(themeBody, /--color-\*:\s*initial/);
  assert.match(themeBody, /--text-\*:\s*initial/);
  assert.match(css, /@import "\.\/fonts\.css"/);
  assert.match(css, /@custom-variant dark .*data-theme="dark"/);
  assert.ok(!/prefers-color-scheme/.test(css));
});