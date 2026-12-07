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
  test(`${stylesheet} includes UnoCSS, theme selectors and component styles`, async () => {
    const css = await load(stylesheet)
    assert.match(css, /\.flex\s*\{\s*display\s*:\s*flex/)
    assert.match(css, /\.lego-panel\s*\{/)
    assert.match(css, /\.lego-theme\.lego-dark\.lego-violet/)
  })
}

test('WeChat includes the registered index page', async () => {
  const { pages } = JSON.parse(await load('weapp/app.json'))
  assert.deepEqual(pages, ['pages/index/index'])
  assert.match(await load('weapp/pages/index/index.wxml'), /taro_tmpl/)
})
