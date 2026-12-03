import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const css = readFileSync(new URL('../dist/web.css', import.meta.url), 'utf8')
assert.doesNotMatch(
  css,
  /@(import|apply|theme|source|utility|custom-variant|tailwind)\b/,
  'Uncompiled CSS in web entry'
)
for (const selector of [
  '.select__trigger',
  '.radio__control',
  '.switch__thumb',
  '.checkbox__control',
  '.modal__dialog',
  '.button--primary',
  '.card',
  '.dark'
]) {
  assert.ok(css.includes(selector), 'Missing CSS selector ' + selector)
}
assert.doesNotMatch(css, /--lego-/)
