import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))

test('package identity and published files', () => {
  assert.equal(pkg.name, '@leobo96/design-system')
  assert.equal(pkg.version, '0.3.17')
  for (const f of ['theme.css', 'fonts.css', 'DESIGN.md', 'scripts', 'bin', 'CHANGELOG.md'])
    assert.ok(pkg.files.includes(f), `files lists ${f}`)
})

test('SOURCE.md pins the site commit', () => {
  const src = readFileSync(new URL('../SOURCE.md', import.meta.url), 'utf8')
  assert.match(src, /\b[0-9a-f]{40}\b/)
  assert.ok(src.includes('68bb7ff0b96dcf630c117f433eea7c3ccf2723c6'))
})

import { execFileSync } from 'node:child_process'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url';
import { dirname, resolve, join } from 'node:path';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

test('npm pack ships the theme, fonts, DESIGN.md and commands, and no tests', () => {
  const out = JSON.parse(execFileSync('npm', ['pack', '--dry-run', '--json'], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }))
  const files = out[0].files.map((f) => f.path)
  for (const f of ['theme.css', 'fonts.css', 'DESIGN.md', 'bin/design-sync.mjs', 'bin/design-check-arbitrary.mjs'])
    assert.ok(files.includes(f), `pack lists ${f}`)
  assert.deepEqual(files.filter((f) => f.startsWith('tests/')), [])
})

test('an installed tarball resolves the exported files', () => {
  // `npm test` exports npm_config_* into children; a nested install must not inherit them.
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.toLowerCase().startsWith('npm_config_')))
  const dir = mkdtempSync(join(tmpdir(), 'pack-'))
  const packed = JSON.parse(execFileSync('npm', ['pack', '--json', '--pack-destination', dir], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }))
  writeFileSync(join(dir, 'package.json'), '{"name":"consumer","version":"1.0.0","type":"module"}')
  execFileSync('npm', ['install', '--no-audit', '--no-fund', join(dir, packed[0].filename)], { cwd: dir, stdio: 'pipe', env })
  const resolved = execFileSync('node', ['--input-type=module', '-e', "console.log(import.meta.resolve('@leobo96/design-system/theme.css'))"], { cwd: dir, encoding: 'utf8' })
  assert.match(resolved, /design-system\/theme\.css/)
  for (const sub of ['fonts.css', 'DESIGN.md'])
    execFileSync('node', ['--input-type=module', '-e', `import.meta.resolve('@leobo96/design-system/${sub}')`], { cwd: dir })
})

test("InstallCommand leaves the command readable by screen readers", async () => {
  const { createElement } = await import("react");
  const { renderToStaticMarkup } = await import("react-dom/server");
  const { InstallCommand } = await import("../dist/components/InstallCommand/InstallCommand.js");
  const html = renderToStaticMarkup(createElement(InstallCommand, { command: "npm i x" }));
  assert.match(html, /<code[^>]*>npm i x<\/code>/);
  assert.doesNotMatch(html.match(/<code[^>]*>/)[0], /aria-hidden/);
});
