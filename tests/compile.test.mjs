import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, cpSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { fileURLToPath } from 'node:url';
import { dirname, resolve, join } from 'node:path';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const fixture = join(root, "tests/fixtures/uses-theme.html");

const tempDirs = [];
test.afterEach(() => {
  for (const dir of tempDirs) rmSync(dir, { recursive: true, force: true });
  tempDirs.length = 0;
});

function compile(extra = "") {
  const dir = mkdtempSync(join(root, ".ds-test-XXXXXX"));
  tempDirs.push(dir);
  cpSync(join(root, "theme.css"), join(dir, "theme.css"));
  cpSync(join(root, "fonts.css"), join(dir, "fonts.css"));
  writeFileSync(join(dir, "in.css"), `@import "./theme.css";\n@source "${fixture}";\n${extra}\n`);
  execFileSync(
    join(root, "node_modules/.bin/tailwindcss"),
    ["-i", join(dir, "in.css"), "-o", join(dir, "out.css")],
    { cwd: root, stdio: "pipe" },
  );
  return readFileSync(join(dir, "out.css"), "utf8");
}

const rule = (out, cls) => out.match(new RegExp(`\\.${cls}\\s*\\{([^}]*)\\}`))?.[1] ?? "";

test("utilities resolve through the theme tokens", () => {
  const out = compile();
  assert.match(rule(out, "p-8"), /padding:\s*(var\(--spacing-8\)|8px)/);
  assert.match(rule(out, "gap-16"), /gap:\s*(var\(--spacing-16\)|16px)/);
  assert.match(rule(out, "text-text-primary"), /color:\s*var\(--color-text-primary\)/);
  assert.match(out, /--color-text-primary:\s*oklch\(/);
});

test("a consumer @theme after the import wins for its token and leaves the rest", () => {
  const out = compile("@theme { --spacing-8: 9px; }");
  assert.match(out, /--spacing-8:\s*9px/);
  assert.ok(!/--spacing-8:\s*8px/.test(out), "the site's 8px must be replaced");
  assert.match(out, /--spacing-16:\s*16px/);
});

// A consumer page rendered white with bulleted lists when the base layer was
// dropped and nothing failed: pin the base rules and the utilities layouts use.
test("the base layer styles the page", () => {
  const out = compile();
  assert.match(out, /body\s*\{[^}]*background:\s*var\(--color-surface-page\)/);
  assert.match(out, /ul,\s*ol\s*\{[^}]*list-style:\s*none/);
});

test("the classes the layouts rely on produce CSS", () => {
  const out = compile('@source inline("phone:flex phone:hidden clip-hidden clip-none max-w-measure font-semibold z-50");');
  for (const cls of ["phone\\\\:flex", "phone\\\\:hidden", "clip-hidden", "clip-none", "max-w-measure", "font-semibold", "z-50"])
    assert.match(out, new RegExp(`\\.${cls}[\\s,{:]`), `no CSS for ${cls}`);
});

test("the variants and utilities the new components rely on produce CSS", () => {
  const out = compile('@source inline("slim:hidden wide:hidden xwide:block card-link search-clearless max-w-column w-sidebar-menu h-64 translate-x-16 data-copied:border-accent-primary group-open:rotate-180 wrap-anywhere");');
  for (const cls of ["slim\\\\:hidden", "wide\\\\:hidden", "xwide\\\\:block", "card-link", "search-clearless", "max-w-column", "w-sidebar-menu", "h-64", "translate-x-16", "data-copied\\\\:border-accent-primary", "group-open\\\\:rotate-180", "wrap-anywhere"])
    assert.match(out, new RegExp(`\\.${cls}[\\s,{:)\\[]`), `no CSS for ${cls}`);
});
