import { accents, modes } from '@lego/core/theme'
import { checkWebControls } from './check-web-controls.mjs'
import { chromium } from 'playwright-core'
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'
import assert from 'node:assert/strict'

const root = resolve(process.argv[2] && process.argv[2] !== '--dev' ? process.argv[2] : '.')
const live = process.argv.includes('--dev')
const browser = await chromium.launch(
  process.env.LEGO_BROWSER_CHANNEL ? { channel: process.env.LEGO_BROWSER_CHANNEL } : {}
)
// Serve the compiled files. Opening a workspace dev server here would hide package entry mistakes.
async function verify(app, run) {
  const dir = resolve(root, app)
  const server = createServer(async (req, res) => {
    const path = resolve(dir, '.' + new URL(req.url, 'http://localhost').pathname)
    if (path !== dir && !path.startsWith(dir + sep)) {
      res.writeHead(403).end()
      return
    }
    try {
      const file = path === dir ? resolve(dir, 'index.html') : path
      const types = {
        '.html': 'text/html; charset=utf-8',
        '.js': 'text/javascript',
        '.css': 'text/css',
        '.svg': 'image/svg+xml'
      }
      res.setHeader('Content-Type', types[extname(file)] ?? 'application/octet-stream')
      res.end(await readFile(file))
    } catch {
      res.writeHead(404).end()
    }
  })
  await new Promise(r => server.listen(0, '127.0.0.1', r))
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  try {
    await page.goto('http://127.0.0.1:' + (live ? (app.includes('web/') ? 4318 : 4319) : server.address().port))
    await run(page)
    assert.deepEqual(errors, [])
    console.log(app + ' ✓ theme controls and persistence')
  } finally {
    await page.close()
    server.closeAllConnections()
    await new Promise(r => server.close(r))
  }
}
async function exercisePalette(page) {
  const themeRoot = '.lab.lego-theme'
  const buttons = page.locator('.lab-colors .lego-choice')
  await buttons.first().waitFor()
  assert.equal(await buttons.count(), accents.length)
  for (const [index, mode] of modes.entries()) {
    await page.locator('.lab-options:not(.lab-colors) .lego-choice').nth(index).click()
    for (const [i, color] of accents.entries()) {
      const selector = themeRoot + '.lego-' + mode + '.lego-' + color
      await buttons.nth(i).click()
      await page.locator(selector).waitFor({ state: 'attached' })
      await page.reload()
      const theme = page.locator(selector)
      await theme.waitFor({ state: 'attached' })
      const [accent, raw] = await theme.evaluate(el => {
        const css = getComputedStyle(el)
        return ['--lego-accent', '--lego-accent-500'].map(name => css.getPropertyValue(name).trim())
      })
      assert.ok(raw.length > 0)
      assert.equal(accent, raw, color + '/' + mode)
      {
        // 某些 Taro H5 控件使用 [disabled] 选择器，传入字符串 false 也可能覆盖主题前景色。
        const choice = buttons.nth(i)
        assert.equal(await choice.getAttribute('disabled'), null)
        const [actual, expected] = await choice.evaluate(el => {
          const css = getComputedStyle(el)
          const probe = document.createElement('span')
          probe.style.color = css.getPropertyValue('--lego-on-accent').trim()
          return [css.color, probe.style.color]
        })
        assert.equal(actual, expected, 'choice foreground for ' + color + '/' + mode)
      }
    }
    // 说明文字的颜色由工具类提供。用未挂载的 style 对象将 token 转成浏览器的颜色表示。
    const [actual, expected] = await page.locator('.lab-description').evaluate(el => {
      const css = getComputedStyle(el)
      const probe = document.createElement('span')
      probe.style.color = css.getPropertyValue('--lego-muted').trim()
      return [css.color, probe.style.color]
    })
    assert.equal(actual, expected, 'text-lego-muted in ' + mode)
  }
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
}
try {
  await verify('apps/web/.cache/build', async page => {
    for (const [index, mode] of modes.entries()) {
      await page.locator('.switcher button').nth(index).click()
      await page.locator('html[data-theme=' + mode + ']').waitFor()
      await page.reload()
      await page.locator('html[data-theme=' + mode + ']').waitFor()
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    }
    await checkWebControls(page)
    const trigger = page.getByRole('button', { name: '打开对话框' })
    await trigger.click()
    await page.getByRole('dialog').waitFor()
    await page.keyboard.press('Escape')
    await page.getByRole('dialog').waitFor({ state: 'hidden' })
    assert.equal(await trigger.evaluate(el => el === document.activeElement), true)
  })
  await verify('apps/mobile/.cache/build/h5', async page => {
    await exercisePalette(page)
    assert.equal(
      await page
        .locator('.lab-options')
        .first()
        .evaluate(el => getComputedStyle(el).display),
      'flex'
    )
  })
} finally {
  await browser.close()
}
