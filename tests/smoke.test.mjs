import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))

test('package identity and published files', () => {
  assert.equal(pkg.name, '@leobo96/design-system')
  assert.equal(pkg.version, '0.1.0')
  for (const f of ['theme.css', 'fonts.css', 'DESIGN.md', 'scripts', 'bin', 'CHANGELOG.md'])
    assert.ok(pkg.files.includes(f), `files lists ${f}`)
})

test('SOURCE.md pins the site commit', () => {
  const src = readFileSync(new URL('../SOURCE.md', import.meta.url), 'utf8')
  assert.match(src, /\b[0-9a-f]{40}\b/)
  assert.ok(src.includes('68bb7ff0b96dcf630c117f433eea7c3ccf2723c6'))
})
