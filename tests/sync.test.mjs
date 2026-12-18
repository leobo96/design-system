import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, cpSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath } from 'node:url';
import { dirname, resolve, join } from 'node:path';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const bin = join(root, "bin/design-sync.mjs");

function workdir() {
  const dir = mkdtempSync(join(tmpdir(), "sync-"));
  cpSync(join(root, "tests/fixtures/sync"), dir, { recursive: true });
  return dir;
}
const sync = (dir, ...flags) =>
  spawnSync("node", [bin, ...flags, "--css", join(dir, "theme.css"), "--md", join(dir, "DESIGN.md")], { encoding: "utf8" });

test("in-step fixtures pass --check", () => {
  assert.equal(sync(workdir(), "--check").status, 0);
});

test("a plain run brings a drifted DESIGN.md in step, then --check passes", () => {
  const dir = workdir();
  writeFileSync(join(dir, "theme.css"), readFileSync(join(dir, "theme.css"), "utf8").replace("--spacing-8: 8px", "--spacing-8: 9px"));
  assert.equal(sync(dir, "--check").status, 1, "drifted fixture must fail");
  const run = sync(dir);
  assert.equal(run.status, 0, run.stdout + run.stderr);
  assert.equal(sync(dir, "--check").status, 0);
});

test("running twice changes nothing", () => {
  const dir = workdir();
  assert.equal(sync(dir).status, 0);
  const once = readFileSync(join(dir, "DESIGN.md"), "utf8");
  sync(dir);
  assert.equal(readFileSync(join(dir, "DESIGN.md"), "utf8"), once);
});

test("--check names the drifting token and writes nothing", () => {
  const dir = workdir();
  const before = readFileSync(join(dir, "DESIGN.md"), "utf8");
  writeFileSync(join(dir, "theme.css"), readFileSync(join(dir, "theme.css"), "utf8").replace("--spacing-8: 8px", "--spacing-8: 9px"));
  const r = sync(dir, "--check");
  assert.equal(r.status, 1);
  assert.match(r.stdout, /space-8/);
  assert.equal(readFileSync(join(dir, "DESIGN.md"), "utf8"), before);
});

test("a spacing token missing from DESIGN.md fails the check", () => {
  const dir = workdir();
  writeFileSync(join(dir, "theme.css"), readFileSync(join(dir, "theme.css"), "utf8").replace("--spacing-16: 16px;", "--spacing-16: 16px;\n  --spacing-20: 20px;"));
  const r = sync(dir, "--check");
  assert.equal(r.status, 1);
  assert.match(r.stdout, /20/);
});

test("a changed type role fails the check and names the token", () => {
  const dir = workdir();
  writeFileSync(join(dir, "theme.css"), readFileSync(join(dir, "theme.css"), "utf8").replace("--text-body: 19px", "--text-body: 21px"));
  const r = sync(dir, "--check");
  assert.equal(r.status, 1);
  assert.match(r.stdout, /body/);
});

test("a colour in the theme but not in DESIGN.md fails the check and names it", () => {
  const dir = workdir();
  writeFileSync(join(dir, "theme.css"), readFileSync(join(dir, "theme.css"), "utf8").replace("--color-text-primary:", "--color-surface-new: oklch(0.5 0 0);\n  --color-text-primary:"));
  const r = sync(dir, "--check");
  assert.equal(r.status, 1);
  assert.match(r.stdout, /surface-new/);
});

test("a stale generated table names the drifting row and the path has no double dot", () => {
  const dir = workdir();
  writeFileSync(join(dir, "theme.css"), readFileSync(join(dir, "theme.css"), "utf8").replace("--radius-4: 4px", "--radius-4: 6px"));
  const r = sync(dir, "--check");
  assert.equal(r.status, 1);
  assert.match(r.stdout, /radius.*4/);
  assert.ok(!/\.\./.test(r.stdout.replace(/\.\.\./g, "")), "no double dot in messages");
});
