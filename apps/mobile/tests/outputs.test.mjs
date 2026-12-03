import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

import paths from '../config/output.cjs'

const load = file => readFile(new URL(`../${paths.outputBase()}/${file}`, import.meta.url), 'utf8')

test('watch always uses dev cache and standalone builds use build cache', () => {
  assert.equal(paths.outputBase({ watch: true, release: true }), '.cache/dev')
  assert.equal(paths.outputBase({ watch: true, release: false }), '.cache/dev')
  assert.equal(paths.outputBase({ release: false }), '.cache/build')
  assert.equal(paths.outputBase({ release: true }), 'dist')
})

for (const stylesheet of ['h5/css/app.css', 'weapp/app.wxss']) {
  test(`${stylesheet} includes UnoCSS, theme selectors and the shared Sass mixin`, async () => {
    const css = await load(stylesheet)
    assert.match(css, /\.flex\s*\{\s*display\s*:\s*flex/)
    assert.match(css, /\.items-center\s*\{[^}]*align-items\s*:\s*center/)
    assert.match(css, /\.justify-between\s*\{[^}]*justify-content\s*:\s*space-between/)
    assert.match(css, /\.text-lego-muted\s*\{[^}]*color\s*:\s*var\(--lego-muted\)/)
    assert.match(css, /\.lego-theme\.lego-dark\.lego-violet/)
    assert.match(css, /env\(safe-area-inset-bottom\)/)
  })
}

test('WeChat includes a page and native button template', async () => {
  const { pages } = JSON.parse(await load('weapp/app.json'))
  assert.deepEqual(pages, ['pages/index/index'])
  assert.match(await load('weapp/pages/index/index.wxml'), /taro_tmpl/)
  assert.match(await load('weapp/base.wxml'), /<button\b/)
})
