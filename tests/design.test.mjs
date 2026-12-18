import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from 'node:url';
import { dirname, resolve, join } from 'node:path';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const md = readFileSync(join(root, "DESIGN.md"), "utf8");
const css = readFileSync(join(root, "theme.css"), "utf8");
const DENY = /rail|hero|stack|mark-|tile|cinema|plannix|page-margin|page-gap|page-max|content-max/i;

test("design-sync --check passes on the real files", () => {
  const r = spawnSync("node", [join(root, "bin/design-sync.mjs"), "--check", "--css", join(root, "theme.css"), "--md", join(root, "DESIGN.md")], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test("DESIGN.md names no site-only token", () => {
  const hits = md.split("\n").map((l, i) => [i + 1, l]).filter(([, l]) => DENY.test(l));
  assert.deepEqual(hits.map(([n, l]) => `${n}: ${l.trim().slice(0, 80)}`), []);
});

test("frontmatter spacing keys equal the theme's", () => {
  const front = md.slice(0, md.indexOf("\n---", 4));
  const block = front.split("\nspacing:\n")[1].split(/\n(?=[a-z])/)[0];
  const doc = [...block.matchAll(/^  ([a-z0-9-]+):/gm)].map((m) => m[1]);
  const theme = [...css.matchAll(/--spacing-([a-z0-9-]+):/g)].map((m) => (/^\d+$/.test(m[1]) ? `space-${m[1]}` : m[1]));
  assert.deepEqual([...new Set(doc)].sort(), [...new Set(theme)].sort());
});

test("opening says this is the core theme", () => {
  assert.match(md, /core theme/i);
});
