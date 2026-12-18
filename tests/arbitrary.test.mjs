import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, cpSync } from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath } from 'node:url';
import { dirname, resolve, join } from 'node:path';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const bin = join(root, "bin/design-check-arbitrary.mjs");

function run(fixture, ...extra) {
  const dir = mkdtempSync(join(tmpdir(), "arb-"));
  cpSync(join(root, "tests/fixtures/arbitrary", fixture), join(dir, fixture));
  return spawnSync("node", [bin, dir, ...extra], { encoding: "utf8" });
}

test("clean file: interpolation and meta[name] selectors pass", () => {
  const r = run("ok.tsx");
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test("bad file exits 1 and names every arbitrary class", () => {
  const r = run("bad.tsx");
  assert.equal(r.status, 1);
  for (const c of ["text-[13px]", "max-w-[34em]", "bg-black/[0.04]"]) assert.ok(r.stdout.includes(c), `missing ${c}`);
});

test("--skip leaves a named file out", () => {
  const r = run("bad.tsx", "--skip", "bad.tsx");
  assert.equal(r.status, 0, r.stdout);
});
