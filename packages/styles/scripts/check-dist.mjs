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
  '.bg-lego-accent',
  '.text-lego-muted',
  '.lego-theme.lego-dark'
]) {
  assert.ok(css.includes(selector), 'Missing CSS selector ' + selector)
}
// Tailwind's preflight resets headings and native form controls on the host.
assert.doesNotMatch(css, /h1,h2,h3,h4,h5,h6|button,input,optgroup,select/, 'Global preflight was bundled')
