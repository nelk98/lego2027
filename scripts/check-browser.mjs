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
async function verify(app, selector, check) {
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
    await page.locator(selector).waitFor({ state: 'attached' })
    await check?.(page)
    assert.deepEqual(errors, [])
    console.log(app + ' ✓ application mounted')
  } finally {
    await page.close()
    server.closeAllConnections()
    await new Promise(r => server.close(r))
  }
}
try {
  await verify('apps/web/.cache/build', '#app > main', async page => {
    const trigger = page.getByRole('button', { name: '打开导航' })
    await trigger.click()
    const drawer = page.getByRole('dialog')
    await drawer.getByRole('link', { name: '状态分组' }).click()
    await drawer.waitFor({ state: 'hidden' })
    await page.waitForURL('**/#/groups')
    await page.setViewportSize({ width: 1180, height: 680 })
    await page.getByRole('link', { name: '事项清单', exact: true }).click()
    const content = page.getByRole('region', { name: '正文' })
    await content.getByRole('link').last().click()
    await page.waitForURL('**/#/items/UI-125')
    await page.reload()
    await page.getByRole('heading', { name: '图标按钮焦点样式' }).waitFor()
    assert.equal(await page.getByRole('link', { name: '事项清单', exact: true }).getAttribute('aria-current'), 'page')
    await page.goBack()
    await content.getByRole('link').last().waitFor()
    assert.equal(await page.evaluate(() => window.scrollY), 0)
    await page.goForward()
    await page.getByRole('heading', { name: '图标按钮焦点样式' }).waitFor()
  })
  await verify('apps/mobile/.cache/build/h5', '#mobile-root')
} finally {
  await browser.close()
}
