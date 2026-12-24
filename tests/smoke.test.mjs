import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))

test('package identity and published files', () => {
  assert.equal(pkg.name, '@leobo96/design-system')
  assert.equal(pkg.version, '0.4.0')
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
  assert.equal(html.match(/<code[^>]*>(.*)<\/code>/)[1].replace(/<[^>]+>/g, ""), "npm i x");
  assert.doesNotMatch(html.match(/<code[^>]*>/)[0], /aria-hidden/);
});

test("a link inside an entry paragraph stays phrasing content", async () => {
  const { createElement } = await import("react");
  const { renderToStaticMarkup } = await import("react-dom/server");
  const { Segments } = await import("../dist/components/EntryList/Segments.js");
  const html = renderToStaticMarkup(
    createElement("p", null, createElement(Segments, { segments: [{ text: "see " }, { text: "source", href: "https://example.com" }] })),
  );
  assert.doesNotMatch(html, /<div/);
});

test("the site layout has one main and no home item in its bar", async () => {
  const { createElement } = await import("react");
  const { renderToStaticMarkup } = await import("react-dom/server");
  const { SiteLayout } = await import("../dist/layout/SiteLayout/SiteLayout.js");
  const html = renderToStaticMarkup(createElement(SiteLayout, {
    navItems: [{ id: "home", label: "Home" }, { id: "projects", label: "Projects" }],
    aboutLinks: [], signature: { mark: "LB", note: "n" }, footerColophon: "c",
    theme: "light", toggleTheme() {}, activeId: "projects", handleNavigate() {},
  }, "body"));
  assert.equal(html.match(/<main\b/g).length, 1);
  assert.doesNotMatch(html, />Home</);
  assert.match(html, /aria-current="true"/);
});

test("useTheme saves the choice the toggle makes, so a reload keeps it", async () => {
  const { createElement } = await import("react");
  const { renderToStaticMarkup } = await import("react-dom/server");
  const { useTheme } = await import("../dist/layout/WikiLayout/useTheme.js");
  const saved = new Map();
  const before = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: { getItem: (k) => saved.get(k) ?? null, setItem: (k, v) => saved.set(k, v) },
  });
  try {
    let toggle;
    renderToStaticMarkup(createElement(() => { toggle = useTheme().toggleTheme; return null; }));
    toggle();
    assert.equal(saved.get("wiki-theme"), "dark");
  } finally {
    if (before) Object.defineProperty(globalThis, "localStorage", before);
    else delete globalThis.localStorage;
  }
});
