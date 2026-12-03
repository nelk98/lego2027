import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

// 默认验证已生成的静态文件。也可指定正在运行的源码服务。
const browser = await chromium.launch({ channel: process.env.LEGO_BROWSER_CHANNEL })
let server
try {
  let origin = process.env.LEGO_DOCS_TEST_URL
  if (!origin) {
    server = await preview({
      configFile: false,
      build: { outDir: 'apps/docs/.cache/site' },
      preview: { host: '127.0.0.1', port: 0 }
    })
    origin = server.resolvedUrls.local[0]
  }
  const page = await browser.newPage({ viewport: { width: 1366, height: 900 } })
  page.setDefaultTimeout(10000)
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  const stage = page.locator('.lego-demo-stage')
  const button = name => page.getByRole('button', { name, exact: true })
  async function go(slug) {
    await page
      .locator('.VPSidebar a[href$="/web/' + slug + '/"]')
      .first()
      .click()
    await stage.locator(':scope > *:visible').first().waitFor()
    await page.locator('.vp-doc pre').filter({ hasText: '@lego/ui-web' }).waitFor()
  }
  await page.goto(new URL('web/button/', origin).href)
  const count = button('点击次数 0')
  await count.waitFor()
  const menu = page.locator('.lego-demo-toolbar select')
  assert.equal(await menu.locator('option').count(), 16)
  await menu.selectOption('violet')
  await page.locator('html.lego-violet').waitFor()
  assert.notEqual(await count.evaluate(e => getComputedStyle(e).backgroundColor), 'rgba(0, 0, 0, 0)')
  await count.click()
  await button('点击次数 1').waitFor()
  for (const slug of ['checkbox', 'switch']) {
    await go(slug)
    await stage.getByText('显示说明').click()
    await stage.getByText('说明已显示').waitFor()
  }
  for (const slug of ['radio-group', 'select']) {
    await go(slug)
    if (slug === 'select') {
      await stage.getByRole('button').click()
      await page.getByRole('option', { name: '卡片' }).click()
    } else await stage.getByText('卡片').click()
    await stage.getByText('card', { exact: true }).waitFor()
  }
  await go('dialog')
  await page.locator('.VPSwitchAppearance:visible').first().click()
  await page.locator('html.lego-dark.lego-violet').waitFor()
  await button('打开预览').click()
  await page.getByRole('dialog').waitFor()
  // 背景可能被设为 inert，仅检查鼠标命中无法发现仍绘制在遮罩上方的导航。
  assert.equal(await page.locator('#app').evaluate(el => getComputedStyle(el).isolation), 'isolate')
  assert.ok(
    await page.locator('.modal__backdrop').evaluate(el => {
      const rect = el.getBoundingClientRect()
      return (
        !el.closest('#app') &&
        rect.top <= 0 &&
        rect.left <= 0 &&
        rect.right >= document.documentElement.clientWidth &&
        rect.bottom >= innerHeight
      )
    })
  )
  await page.keyboard.press('Escape')
  await page.getByRole('dialog').waitFor({ state: 'hidden' })
  await go('confirm-dialog')
  await button('增加一次').click()
  await button('确定').click()
  await stage.getByText('已确认 1 次').waitFor()
  await go('config-provider')
  assert.ok(await button('继承配置').isDisabled())
  await stage.getByText('禁用控件').click()
  assert.ok(await button('继承配置').isEnabled())
  await go('button')
  await count.waitFor()
  assert.deepEqual(errors, [])
  console.log('文档示例、主题与切页检查通过')
} finally {
  await browser.close()
  await server?.close()
}
