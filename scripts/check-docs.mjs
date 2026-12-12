import { controls as playgrounds } from '../docs/.vitepress/controls.ts'
import { readdirSync } from 'node:fs'
import catalog from '../docs/.vitepress/catalog.ts'
import { nativeCatalog } from '../docs/.vitepress/native-catalog.ts'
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
      build: { outDir: 'docs/.cache/site' },
      preview: { host: '127.0.0.1', port: 0 }
    })
    origin = server.resolvedUrls.local[0]
  }
  const page = await browser.newPage({ viewport: { width: 1366, height: 900 } })
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(origin).origin })
  page.setDefaultTimeout(10000)
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  if (!process.argv.includes('--workbench')) await checkDocs(page, origin, errors)
  await checkWorkbench(page, origin)
  assert.deepEqual(errors, [])
  console.log('文档演练场编辑与实时预览检查通过')
} finally {
  await browser.close()
  await server?.close()
}

async function checkDocs(page, origin, errors) {
  const example = (name = 'demo') => page.locator('[data-example="' + name + '"]')
  const stage = example().locator('.lego-demo-stage')
  const button = name => page.getByRole('button', { name, exact: true })
  async function go(slug) {
    await page
      .locator('.VPSidebar a[href$="/web/' + slug + '/"]')
      .first()
      .click()
    const title = Object.assign({}, ...Object.values(catalog))[slug].split(' ')[0]
    await page
      .locator('h1')
      .filter({ hasText: new RegExp('^' + title + ' ') })
      .waitFor()
    await stage.locator(':scope > *:visible').first().waitFor()
    await example().locator('pre').filter({ hasText: '@lego/ui-web' }).first().waitFor({ state: 'attached' })
  }
  // 直接访问没有 React 示例的页面，验证站点主题无需等待示例加载。
  async function background(selector, token) {
    const [actual, expected] = await page
      .locator(selector)
      .first()
      .evaluate((el, token) => {
        const probe = document.createElement('span')
        probe.style.backgroundColor = 'var(' + token + ')'
        document.body.append(probe)
        const expected = getComputedStyle(probe).backgroundColor
        probe.remove()
        return [getComputedStyle(el).backgroundColor, expected]
      }, token)
    assert.notEqual(expected, 'rgba(0, 0, 0, 0)', token)
    assert.equal(actual, expected, selector)
    return actual
  }
  await page.goto(new URL('theme.html', origin).href)
  assert.equal(await page.locator('.vp-doc a[href*="theme-builder"]').count(), 1)
  await page.locator('.vp-doc a[href*="theme-builder"]').click()
  const canvas = page.locator('.theme-canvas')
  await canvas.waitFor()
  await button('继续').click()
  await canvas.getByText('验证账户', { exact: true }).waitFor()
  const gallery = canvas.locator('.gallery-panel > div')
  assert.equal(await gallery.evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length), 3)
  await page.getByRole('tablist', { name: '预览场景' }).getByRole('tab', { name: '邮件', exact: true }).click()
  assert.equal(
    await canvas.getByRole('link', { name: '打开邮件预览' }).getAttribute('href'),
    'https://heroui.pro/templates/email'
  )
  await page.getByRole('tab', { name: '组件', exact: true }).click()
  assert.equal(await page.locator('iframe').count(), 0)
  const accent = () => page.locator('html').evaluate(el => getComputedStyle(el).getPropertyValue('--accent'))
  const original = await accent()
  await button('强调色').click()
  await button('紫罗兰').click()
  await button('强调色：锁定数值').click()
  await page.keyboard.press('Escape')
  const previewAccent = () => canvas.evaluate(el => el.style.getPropertyValue('--accent'))
  const purple = await previewAccent()
  assert.match(purple, /oklch/)
  await button('随机生成').click()
  assert.equal(await previewAccent(), purple)
  await button('撤销上一步').click()
  await button('重做上一步').click()
  await button('撤销上一步').click()
  await button('切换模式').click()
  assert.equal(await canvas.getAttribute('data-theme'), 'dark')
  assert.equal(await accent(), original)
  await button('圆角').click()
  await page.getByRole('slider', { name: '圆角 (px)' }).press('ArrowLeft')
  await page.keyboard.press('Escape')
  await page.getByRole('tab', { name: '仪表盘' }).click()
  await canvas.getByRole('textbox').fill('草稿')
  await canvas.getByText('设计草稿').waitFor()
  await button('查看代码').click()
  const exported = page.locator('.theme-code pre')
  assert.ok((await exported.innerText()).includes('--accent: ' + purple + ';'))
  assert.match(await exported.innerText(), /--radius: 0.4375rem/)
  assert.match(await exported.innerText(), /data-theme="dark"/)
  const download = page.waitForEvent('download')
  await page.getByRole('link', { name: '下载 theme.css' }).click()
  assert.equal((await download).suggestedFilename(), 'theme.css')
  await button('复制 CSS').click()
  await page.getByText('已复制', { exact: true }).waitFor()
  await button('关闭代码').click()
  await button('恢复默认').click()
  assert.equal(await canvas.evaluate(el => el.style.getPropertyValue('--accent')), '')
  for (const width of [390, 1366]) {
    await page.setViewportSize({ width, height: 900 })
    if (width === 390) {
      await button('编辑主题').click()
      await button('薰衣草').click()
      await button('完成').click()
      assert.notEqual(await previewAccent(), '')
    }
    assert.ok(
      await canvas.evaluate(
        el => el.scrollWidth <= el.clientWidth && document.documentElement.scrollWidth <= innerWidth
      )
    )
  }
  await page.goto(origin)
  const nav = page.locator('.VPNavBarMenu')
  assert.equal(await nav.evaluate(el => getComputedStyle(el).flexDirection), 'row')
  const light = await background('body', '--surface')
  await background('.VPFeature', '--surface')
  await background('.VPButton.brand', '--accent')
  await page.locator('.DocSearch-Button').click()
  await page.locator('.VPLocalSearchBox input').fill('Switch')
  await page.locator('.VPLocalSearchBox .result').first().waitFor()
  await background('.VPLocalSearchBox .shell', '--overlay')
  await page.keyboard.press('Escape')
  await page.goto(new URL('guide.html', origin).href)
  await page.locator('.VPSidebar').getByRole('link', { name: '组件文档编写' }).click()
  await page.getByRole('heading', { name: /^组件文档编写/, level: 1 }).waitFor()
  await page.locator('.vp-doc pre').filter({ hasText: 'export default function TypePreview' }).waitFor()
  assert.notEqual(await background('.VPSidebar', '--vp-c-bg-alt'), light)
  await background('.vp-doc div[class*="language-"]', '--vp-code-block-bg')
  await page.locator('.VPSwitchAppearance:visible').first().click()
  await page.locator('html.dark').waitFor()
  await page.reload()
  assert.notEqual(await background('body', '--background'), light)
  await background('.vp-doc div[class*="language-"]', '--surface')
  await page.locator('.VPSwitchAppearance:visible').first().click()
  await page.locator('html:not(.dark)').waitFor()
  await page.goto(new URL('web/button/', origin).href)
  const count = button('点击次数 0')
  await count.waitFor()
  assert.notEqual(await count.evaluate(e => getComputedStyle(e).backgroundColor), 'rgba(0, 0, 0, 0)')
  await count.click()
  const clicked = button('点击次数 1')
  await clicked.waitFor()
  const controls = example().locator('.demo-controls')
  await controls.getByText('loading', { exact: true }).click()
  assert.ok(await clicked.isDisabled())
  await example().getByRole('button', { name: '查看代码' }).click()
  await example().locator('pre').filter({ hasText: 'loading={true}' }).waitFor()
  await example().locator('pre.shiki').filter({ hasText: 'loading={true}' }).waitFor()
  await example().locator('button.copy').click()
  await example().locator('button.copy.copied').waitFor()
  await controls.getByRole('button', { name: '重置' }).click()
  assert.ok(await clicked.isEnabled())
  await example().getByRole('button', { name: '收起参数' }).click()
  await controls.waitFor({ state: 'hidden' })
  await example().getByRole('button', { name: '展开参数' }).click()
  await go('switch')
  const appearance = page.locator('.VPSwitchAppearance:visible').first()
  for (const dark of [false, true]) {
    if (dark) await appearance.click()
    await page.locator(dark ? 'html.dark' : 'html:not(.dark)').waitFor()
    for (const selected of [false, true]) {
      await page.mouse.move(0, 0)
      await page.waitForFunction(selected => {
        const track = document.querySelector('.lego-demo-stage .switch__control')
        if (!track) return false
        const probe = document.createElement('span')
        probe.style.backgroundColor = selected ? 'var(--accent)' : 'var(--default)'
        track.append(probe)
        const expected = getComputedStyle(probe).backgroundColor
        probe.remove()
        return (
          expected !== 'rgba(0, 0, 0, 0)' &&
          getComputedStyle(track).backgroundColor === expected &&
          expected !== getComputedStyle(track.closest('.lego-demo-stage')).backgroundColor
        )
      }, selected)
      await stage.getByText('显示说明').click()
      await stage.getByText('说明已显示').waitFor({ state: selected ? 'hidden' : 'visible' })
    }
  }
  await appearance.click()
  await page.locator('html:not(.dark)').waitFor()
  for (const dark of [true, false]) {
    await appearance.click()
    await page.locator(dark ? 'html.dark' : 'html:not(.dark)').waitFor()
    for (const [slug, selector] of [
      ['checkbox', '.checkbox__control'],
      ['radio-group', '.radio:not([data-selected]) .radio__control']
    ]) {
      await go(slug)
      await page.mouse.move(0, 0)
      await background('.lego-demo-stage', '--background')
      const control = stage.locator(selector).first()
      const [fill, canvas] = await control.evaluate(el => [
        getComputedStyle(el).backgroundColor,
        getComputedStyle(el.closest('.lego-demo-stage')).backgroundColor
      ])
      assert.notEqual(fill, 'rgba(0, 0, 0, 0)')
      assert.notEqual(fill, canvas, slug + ' 未选中时应与预览背景区分')
      if (slug === 'checkbox') {
        await stage.getByText('显示说明').click()
        await stage.getByText('说明已显示').waitFor()
      }
    }
  }
  for (const slug of ['radio-group', 'select']) {
    await go(slug)
    if (slug === 'select') {
      assert.equal(await stage.locator('.select--secondary').count(), 0)
      await stage.getByRole('button').click()
      await page.getByRole('option', { name: '卡片' }).click()
    } else await stage.getByText('卡片').click()
    await stage.getByText('card', { exact: true }).waitFor()
  }
  const previousViewport = page.viewportSize()
  await page.setViewportSize({ width: 1784, height: 925 })
  await go('dialog')
  await page.locator('.VPSwitchAppearance:visible').first().click()
  await page.locator('html.dark').waitFor()
  // 正文滚动条覆盖内容，弹窗锁定与解锁页面时目录都应保持原位。
  const outlineLeft = () => page.locator('.VPDocAsideOutline').evaluate(el => el.getBoundingClientRect().left)
  await page.locator('.docs-page-scrollbars > .lego-scrollbar.os-scrollbar-vertical').waitFor()
  const scrollbarWidth = () => page.evaluate(() => innerWidth - document.documentElement.getBoundingClientRect().width)
  assert.equal(await scrollbarWidth(), 0)
  const initialOutlineLeft = await outlineLeft()
  await button('打开预览').click()
  await page.getByRole('dialog').waitFor()
  assert.equal(await scrollbarWidth(), 0)
  assert.equal(await outlineLeft(), initialOutlineLeft)
  // 背景可能被设为 inert，仅检查鼠标命中无法发现仍绘制在遮罩上方的导航。
  assert.equal(await page.locator('#app').evaluate(el => getComputedStyle(el).isolation), 'isolate')
  assert.ok(
    await page.locator('.modal__backdrop').evaluate(el => {
      const rect = el.getBoundingClientRect()
      return (
        !el.closest('#app') && rect.top <= 0 && rect.left <= 0 && rect.right >= innerWidth && rect.bottom >= innerHeight
      )
    })
  )
  await page.keyboard.press('Escape')
  await page.getByRole('dialog').waitFor({ state: 'hidden' })
  assert.equal(await scrollbarWidth(), 0)
  assert.equal(await outlineLeft(), initialOutlineLeft)
  await page.setViewportSize(previousViewport)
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
  // 从分类目录遍历全部示例，直接打开以验证每个独立页面的源码和运行结果。
  const slugs = Object.values(catalog).flatMap(group => Object.keys(group))
  await page.goto(new URL('web/', origin).href)
  for (const slug of slugs) {
    assert.equal(await page.locator('.vp-doc li a[href$="/' + slug + '/"]').count(), 1, slug)
  }
  for (const slug of slugs) {
    await page.goto(new URL('web/' + slug + '/', origin).href)
    await stage.locator(':scope > *:visible').first().waitFor()
    await example().locator('pre').filter({ hasText: '@lego/ui-web' }).first().waitFor({ state: 'attached' })
    const name = Object.assign({}, ...Object.values(catalog))[slug].split(' ')[0]
    assert.equal(await example().locator('.demo-controls').count(), playgrounds[name] ? 1 : 0, slug)
    const examples = readdirSync(new URL('../docs/web/' + slug + '/', import.meta.url)).filter(file =>
      file.endsWith('.tsx')
    )
    assert.ok(examples.includes('demo.tsx'), slug)
    for (const file of examples) {
      await example(file.slice(0, -4)).locator('.lego-demo-stage > :visible').first().waitFor()
    }
    assert.equal(
      await page.locator('.vp-doc pre').filter({ hasText: 'export default function' }).count(),
      examples.length,
      slug
    )
    assert.equal(await page.locator('#api ~ h2').first().getAttribute('id'), '演练场', slug)
    const api = page.locator('#api ~ table').first()
    await api.waitFor()
    const columns = ['属性', '说明', '类型', '默认值']
    assert.deepEqual(await api.locator('th').allTextContents(), columns, slug)
    assert.deepEqual(
      await api
        .locator('tbody tr')
        .first()
        .locator('td')
        .evaluateAll(cells => cells.map(cell => cell.dataset.label)),
      columns,
      slug
    )
    assert.equal(await page.locator('.vp-doc').getByText('安装与样式', { exact: true }).count(), 1, slug)
    if (['list-view', 'action-bar'].includes(slug)) {
      assert.equal(await page.locator('.VPSidebar a[href$="/web/' + slug + '/"] .lego-pro-badge').textContent(), 'Pro')
      assert.equal(
        await page.locator('.vp-doc a[href="https://heroui.pro/docs/react/components/' + slug + '"]').count(),
        1
      )
    }
    assert.ok(await api.evaluate(el => el.scrollWidth <= el.clientWidth + 1), slug + ' 参数表溢出')
    if (slug === 'button') {
      const viewport = page.viewportSize()
      const row = api.locator('tbody tr').first()
      const trigger = row.getByRole('button', { name: 'variant' })
      const detail = api.locator('.api-detail').first()
      for (const width of [1920, 390]) {
        await page.setViewportSize({ width, height: 900 })
        assert.equal(await row.locator('.api-values code').count(), 7)
        await trigger.focus()
        await trigger.press('Enter')
        await detail.waitFor()
        const trial = detail.getByRole('group', { name: 'variant 试用' })
        await trial.waitFor()
        const values = trial.locator('.api-card > code')
        assert.deepEqual(await values.allTextContents(), await row.locator('.api-values code').allTextContents())
        assert.equal(await detail.locator('pre').count(), 1)
        const fixedCode = await trial.locator('pre').innerText()
        assert.ok(
          (await trial.locator('.api-example').boundingBox()).y < (await trial.locator('.api-cards').boundingBox()).y
        )
        assert.equal(await trial.getByRole('radio').count(), 0)
        const buttons = await trial.getByRole('button').all()
        assert.equal(buttons.length, 7)
        for (const sample of buttons) {
          await sample.click()
          assert.equal(await trial.locator('pre').innerText(), fixedCode)
        }
        assert.ok(await api.evaluate(el => el.scrollWidth <= el.clientWidth + 1))
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
        if (width === 1920) assert.ok((await api.boundingBox()).width >= 1100)
        for (const button of (await api.locator('.api-field button').all()).slice(1)) {
          const field = await button.innerText()
          await button.click()
          const panel = api.locator('.api-detail:visible')
          const sample = panel.getByRole('group', { name: field + ' 试用' })
          await sample.waitFor()
          assert.equal(await detail.isVisible(), false)
          assert.equal(await sample.getByRole('button').count(), await panel.locator('.api-card p').count(), field)
          assert.equal(await panel.locator('pre:visible').count(), 1, field)
          if (field === 'disabled' || field === 'loading') {
            assert.equal(await sample.getByRole('button').last().isDisabled(), true)
            assert.ok((await panel.locator('pre').innerText()).includes(field))
          }
          if (field === 'type') {
            await sample.getByRole('button', { name: '提交' }).click()
            assert.equal(await sample.locator('output').innerText(), '表单已提交')
            await sample.getByRole('button', { name: '重置' }).click()
            assert.equal(await sample.locator('output').innerText(), '表单已重置')
          }
          if (field === 'onClick' || field === 'onPress') {
            await sample.getByRole('button').press('Enter')
            assert.equal(await sample.locator('output').innerText(), '已触发 1 次')
          }
          if (field === 'size') {
            const heights = await sample.locator('button').evaluateAll(nodes => nodes.map(el => el.offsetHeight))
            assert.ok(heights[0] < heights[1] && heights[1] < heights[2])
          }
          if (field === 'aria-label') await sample.getByRole('button', { name: '新增条目' }).waitFor()
          assert.ok(await api.evaluate(el => el.scrollWidth <= el.clientWidth + 1), field)
          await button.press('Space')
          assert.equal(await api.locator('.api-detail:visible').count(), 0)
        }
      }
      await page.setViewportSize(viewport)
    }
    if (slug === 'input' || slug === 'dialog') {
      const field = slug === 'input' ? 'type' : 'triggerLabel'
      const trigger = api.getByRole('button', { name: field, exact: true })
      await trigger.click()
      const group = api.getByRole('group', { name: field + ' 试用' })
      if (slug === 'input') {
        const initialViewport = page.viewportSize()
        for (const width of [1784, 390]) {
          await page.setViewportSize({ width, height: 900 })
          const first = group.getByRole('textbox', { name: '显示名称' })
          const email = group.getByRole('textbox', { name: '邮箱' })
          const fixedCode = await group.locator('pre').innerText()
          await first.click()
          assert.equal(await first.evaluate(el => el === document.activeElement), true)
          await page.keyboard.press('Tab')
          assert.equal(await email.evaluate(el => el === document.activeElement), true)
          await email.click()
          await email.press('ControlOrMeta+a')
          await page.keyboard.type('demo@example.com')
          assert.equal(await email.inputValue(), 'demo@example.com')
          assert.equal(await email.evaluate(el => el === document.activeElement), true)
          assert.equal(await group.locator('pre').innerText(), fixedCode)
          assert.equal(await group.getByRole('radio').count(), 0)
        }
        await page.setViewportSize(initialViewport)
      } else {
        const open = group.getByRole('button', { name: '预览设置' })
        await open.click()
        await page.getByRole('dialog', { name: '预览设置' }).waitFor()
        await page.keyboard.press('Escape')
        await page.getByRole('dialog').waitFor({ state: 'hidden' })
        await page.waitForFunction(el => el === document.activeElement, await open.elementHandle())
      }
      await trigger.click()
    }
    if (slug === 'app-layout') {
      const trigger = stage.getByRole('button', { name: '打开导航' })
      if (await trigger.isVisible()) await trigger.click()
      await page.getByRole('link', { name: '归档', exact: true }).click()
      await stage.getByRole('heading', { name: '已归档事项' }).waitFor()
    }
    if (slug === 'scroll-view') {
      const viewport = stage.getByRole('region', { name: '阅读目录' })
      assert.ok(await viewport.evaluate(el => el.clientWidth === el.closest('[data-lego-scroll-view]').clientWidth))
      for (const [name, offset] of [
        ['demo', 4],
        ['paging', 10]
      ]) {
        const handle = example(name).locator('.lego-scrollbar.os-scrollbar-vertical .os-scrollbar-handle').first()
        const dimensions = await handle.evaluate(el => {
          const rect = el.getBoundingClientRect()
          return {
            width: rect.width,
            offset: el.closest('[data-lego-scroll-view]').getBoundingClientRect().right - rect.right
          }
        })
        assert.deepEqual(dimensions, { width: 8, offset })
      }
      await viewport.focus()
      await page.keyboard.press('Shift+Tab')
      await page.keyboard.press('Tab')
      assert.ok(await viewport.evaluate(el => el === document.activeElement))
      await page.keyboard.press('PageDown')
      await page.waitForFunction(() => document.activeElement.scrollTop > 0)
      const paging = example('paging').getByRole('region', { name: '分页记录' })
      for (const n of [24, 36]) {
        await paging.evaluate(el => el.scrollTo(0, el.scrollHeight))
        await example('paging')
          .getByText('已加载 ' + n + ' / 36 条', { exact: true })
          .waitFor()
      }
      await button('回到顶部').click()
      assert.equal(await paging.evaluate(el => el.scrollTop), 0)

      const touch = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 844 } })
      try {
        await touch.goto(page.url())
        const bar = touch.locator('[data-example="paging"] .os-scrollbar-vertical')
        await bar.waitFor()
        await touch.waitForTimeout(1700) // 超过库默认的隐藏延迟和过渡时间。
        assert.equal(await bar.evaluate(el => getComputedStyle(el).opacity), '1')
        assert.ok(await touch.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      } finally {
        await touch.close()
      }
    }
    if (slug === 'list-view') {
      const rows = stage.getByRole('row')
      assert.equal(await rows.count(), 6)
      await rows.first().click()
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('Space')
      assert.equal(await stage.getByRole('row', { selected: true }).count(), 2)
    }
    if (slug === 'action-bar') {
      const bar = stage.getByRole('toolbar', { name: '文件批量操作' })
      await stage.getByText('项目提案.pdf').click()
      await stage.getByText('会议记录.md').click()
      await bar.getByText('2', { exact: true }).waitFor()
      for (const [label, key] of Object.entries({ 编辑: 'edit', 导出: 'export', 归档: 'archive', 删除: 'delete' })) {
        await bar.getByRole('button', { name: label }).click()
        await stage.getByText(`触发 ${key} · 2 项`).waitFor()
      }
      await bar.getByRole('button', { name: '清空选择' }).click()
      await bar.waitFor({ state: 'hidden' })
    }
    if (slug === 'button') {
      await button('提交表单').click()
      assert.ok(await button('提交表单').isDisabled())
      await example('submit').getByText('已提交 1 次', { exact: true }).waitFor()
    }
    if (slug === 'table') {
      await button('查看').click()
      await example('advanced').locator('.lego-demo-stage output').filter({ hasText: '草稿' }).waitFor()
      const empty = example('empty').locator('.lego-demo-stage')
      await empty.getByText('没有匹配记录').waitFor()
      await empty.getByText('正在请求').click()
      await empty.getByText('加载中…').waitFor()
      const paged = example('paged').locator('.lego-demo-stage')
      await paged.getByRole('button', { name: '下一页' }).click()
      await paged.getByText('文档 4', { exact: true }).waitFor()
      await paged.locator('input').fill('12')
      await paged.getByText('第 1 页').waitFor()
      await paged.getByText('文档 12', { exact: true }).waitFor()
    }
    if (slug === 'text-field') {
      await background('.lego-demo-stage .input', '--field-background')
      await stage.getByRole('textbox').fill('示例')
      await stage.getByText('已输入 2 个字符').waitFor()
    }
    if (slug === 'number-field') {
      const input = stage.locator('input')
      await input.press('ArrowUp')
      assert.equal(await input.inputValue(), '3')
    }
    if (slug === 'search-field') {
      const input = stage.locator('input')
      await input.fill('文档')
      await input.press('Enter')
      await stage.getByText('文档', { exact: true }).waitFor()
    }
    if (slug === 'field-error') {
      const error = stage.getByText('请输入至少两个字符')
      await error.waitFor({ state: 'hidden' })
      const input = stage.getByRole('textbox', { name: '用户名' })
      await input.fill('林')
      await input.press('Tab')
      await error.waitFor()
      const panel = page.locator('[data-example=demo]')
      await panel.getByRole('button', { name: '查看代码' }).press('Enter')
      await panel.locator('button.copy').click()
      await panel.locator('button.copy.copied').waitFor()
      await panel.getByRole('button', { name: '收起代码' }).click()
      assert.equal(await input.inputValue(), '林')
      await stage.getByRole('textbox').fill('标题')
      await error.waitFor({ state: 'hidden' })
    }
    if (slug === 'tabs') {
      await stage.getByRole('tab', { name: '详情' }).click()
      await stage.getByText('详细内容').waitFor()
      const controlled = example('advanced').locator('.lego-demo-stage')
      await controlled.getByText('已收藏记录').waitFor()
      await controlled.getByRole('tab', { name: '全部' }).click()
      await controlled.getByText('全部记录').waitFor()
      assert.ok(await controlled.getByRole('tab', { name: '归档' }).isDisabled())
    }
    if (slug === 'accordion') {
      await stage.getByText('格式').click()
      await stage.getByText('支持 PDF').waitFor()
    }
    if (slug === 'pagination') {
      await stage.getByText('2', { exact: true }).click()
      await stage.getByText('第 2 页').waitFor()
    }
    if (slug === 'popover') {
      await button('查看详情').click()
      await page.getByRole('dialog').getByText('文件详情').waitFor()
      await page.keyboard.press('Escape')
    }
    if (slug === 'tooltip') {
      await page.mouse.move(0, 0)
      await button('查看提示').hover()
      await page.getByRole('tooltip').waitFor()
    }
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(new URL('guide.html', origin).href)
  const mobileMenu = page.locator('.VPLocalNav .menu')
  assert.equal(await mobileMenu.evaluate(el => getComputedStyle(el).flexDirection), 'row')
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  await mobileMenu.click()
  await go('switch')
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  // 所有原生示例都应在窄屏挂载，典型控件还需验证事件和受控状态。
  const bench = page.getByRole('region', { name: '组件演练场' })
  const benchStage = bench.locator('.bench-stage')
  await page.goto(new URL('web/input/#演练场', origin).href)
  await bench.getByLabel('筛选配置属性').fill('placeholder')
  await bench.getByLabel('placeholder', { exact: true }).fill('演练输入')
  await benchStage.getByPlaceholder('演练输入').fill('abc')
  await benchStage.getByText('3 字').waitFor()
  await bench.getByLabel('筛选配置属性').fill('')
  await bench.getByRole('tab', { name: 'Events', exact: true }).click()
  await bench.getByLabel('筛选配置属性').fill('autoComplete')
  await bench.getByLabel('autoComplete', { exact: true }).waitFor()
  await checkWorkbenchLayout(bench, true)
  await bench.getByRole('button', { name: '重置配置' }).click()
  assert.equal(await benchStage.getByPlaceholder('输入内容').inputValue(), 'abc')
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  await page.setViewportSize({ width: 1784, height: 925 })
  await page.goto(new URL('web/button/#演练场', origin).href)
  await bench.getByRole('tab', { name: 'Props', exact: true }).click()
  await bench.getByLabel('size', { exact: true }).selectOption({ label: 'large' })
  const liveButton = benchStage.getByRole('button')
  assert.equal(await liveButton.getAttribute('data-size'), 'large')
  assert.notEqual(await liveButton.evaluate(el => getComputedStyle(el).backgroundColor), 'rgba(0, 0, 0, 0)')
  await liveButton.click()
  await liveButton.getByText('点击次数 1').waitFor()
  await bench.getByLabel('loading', { exact: true }).selectOption({ label: 'true' })
  assert.ok(await liveButton.isDisabled())
  await checkWorkbenchLayout(bench, false)
  await bench.getByRole('button', { name: '重置配置' }).click()
  assert.ok(await liveButton.isEnabled())
  assert.equal(await liveButton.getAttribute('data-size'), 'medium')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(new URL('native/', origin).href)
  const nativeEntries = Object.entries(Object.assign({}, ...Object.values(nativeCatalog)))
  assert.ok(nativeEntries.length >= 46, '原生示例目录应覆盖全部 46 个组件')
  assert.equal(await page.locator('.vp-doc li a').count(), nativeEntries.length)
  async function waitForPopup(locator) {
    await locator.evaluate(async node => {
      const deadline = performance.now() + 5000
      // 官方 Dialog 在父层播放 CSS 入场，锚点浮层直接更新内容的 opacity。
      const layers = []
      for (let layer = node; layer; layer = layer.parentElement) layers.push(layer)
      let stable = 0
      let last
      do {
        await new Promise(requestAnimationFrame)
        const box = node.getBoundingClientRect()
        const hit = node.ownerDocument.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)
        const settled = last && Math.abs(box.y - last.y) < 0.1 && Math.abs(box.x - last.x) < 0.1
        last = box
        const ready =
          settled &&
          node.contains(hit) &&
          layers.every(
            layer =>
              Number(getComputedStyle(layer).opacity) >= 0.999 &&
              layer.getAnimations().every(animation => animation.playState !== 'running')
          )
        stable = ready ? stable + 1 : 0
        if (performance.now() >= deadline) throw new Error('浮层未完成入场')
      } while (stable < 3)
    })
  }
  for (const [slug, title] of nativeEntries) {
    const response = await page.goto(new URL('native/' + slug + '/', origin).href)
    assert.equal(response?.status(), 200, slug)
    const phone = page.frameLocator('.native-device-screen')
    const preview = phone.locator('.native-demo-content')
    try {
      await preview.locator(':scope > *').first().waitFor({ state: 'attached' })
    } catch (cause) {
      throw new Error(`原生示例 ${slug} 未挂载，页面错误：${errors.join('；') || '无'}`, { cause })
    }
    // 将手机置于移动导航下方，保证入口和 Portal 内的真实点击都落在 iframe 内。
    await page
      .locator('.native-device-screen')
      .evaluate(screen => screen.scrollIntoView({ block: 'center', behavior: 'instant' }))
    if (slug === 'button') {
      const buttons = preview.getByRole('button')
      assert.deepEqual(await buttons.allTextContents(), [
        'Primary',
        'Secondary',
        'Tertiary',
        'Ghost',
        'Danger',
        'Danger Soft'
      ])
      const secondary = preview.getByRole('button', { name: 'Secondary', exact: true })
      const tertiary = preview.getByRole('button', { name: 'Tertiary', exact: true })
      const appearance = button =>
        button.evaluate(node => [node.getBoundingClientRect().height, getComputedStyle(node).backgroundColor])
      const [a, b] = await Promise.all([appearance(secondary), appearance(tertiary)])
      assert.equal(a[0], 48)
      assert.equal(a[1], b[1])
      const labelColor = name => preview.getByText(name, { exact: true }).evaluate(node => getComputedStyle(node).color)
      assert.notEqual(await labelColor('Secondary'), await labelColor('Tertiary'))
      const primary = preview.getByRole('button', { name: 'Primary', exact: true })
      await primary.hover()
      const width = await primary.evaluate(node => node.getBoundingClientRect().width)
      const sample = () =>
        primary.evaluate(async node => {
          const frames = []
          const deadline = performance.now() + 400
          do {
            await new Promise(requestAnimationFrame)
            frames.push(node.getBoundingClientRect().width)
          } while (performance.now() < deadline)
          return frames
        })
      await page.mouse.down()
      const pressed = await sample()
      await page.mouse.up()
      const released = await sample()
      const smallest = Math.min(...pressed)
      const intermediate = frames => frames.some(w => w > smallest + 0.1 && w < width - 0.1)
      assert.ok(smallest < width - 0.5 && intermediate(pressed), 'Button 按下应逐帧缩小')
      assert.ok(Math.abs(released.at(-1) - width) < 0.5 && intermediate(released), 'Button 释放应逐帧复位')
    }
    if (slug === 'input') {
      const input = preview.getByRole('textbox', { name: 'Email' })
      assert.equal(await input.evaluate(node => getComputedStyle(node).borderTopWidth), '0px')
      await input.fill('test@example.com')
      assert.equal(await input.inputValue(), 'test@example.com')
    }
    if (slug === 'input-group') {
      const input = preview.getByLabel('Password', { exact: true })
      const show = preview.getByRole('button', { name: 'Show password' })
      await input.fill('demo-password')
      // 键盘聚焦时，字段和后缀按钮应处于同一个可见焦点环内。
      const rings = await preview.evaluate(example => {
        const field = example.querySelector('[aria-label="Password"]')
        const toggle = example.querySelector('[aria-label="Show password"]')
        const targets = [field, toggle].map(el => el.getBoundingClientRect())
        return Array.from(example.querySelectorAll('*'))
          .filter(el => {
            const style = getComputedStyle(el)
            return style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0
          })
          .map(el => {
            const rect = el.getBoundingClientRect()
            return targets.every(target => rect.left <= target.left + 1 && rect.right >= target.right - 1)
          })
      })
      assert.deepEqual(rings, [true], '密码字段应有一个覆盖整组的焦点环')
      await page.keyboard.press('Tab')
      assert.ok(await show.evaluate(node => node === document.activeElement))
      await page.keyboard.press('Enter')
      assert.equal(await input.evaluate(node => node.type), 'text')
      await preview.getByRole('button', { name: 'Hide password' }).click()
      assert.equal(await input.evaluate(node => node.type), 'password')
      assert.equal(await input.inputValue(), 'demo-password')
    }
    if (slug === 'progress-bar') {
      // 从真实按钮触发更新，逐帧测量填充条，防止只验证了最终百分比。
      for (const preference of ['no-preference', 'reduce']) {
        await page.emulateMedia({ reducedMotion: preference })
        const bar = preview.getByRole('progressbar')
        const sampling = bar.evaluate(async node => {
          const progress = () => {
            const value = node.getAttribute('aria-valuenow')
            if (value === null || node.textContent.match(/(\d+)%/)?.[1] !== value) {
              throw new Error('进度条的可访问数值应与显示的百分比一致')
            }
            return Number(value)
          }
          const percentage = progress()
          const fill = Array.from(node.querySelectorAll('*')).find(el => {
            const rect = el.getBoundingClientRect()
            const track = el.parentElement.getBoundingClientRect()
            return (
              rect.height > 0 &&
              Math.abs((100 * rect.width) / track.width - percentage) <= 1 &&
              getComputedStyle(el).backgroundColor !== 'rgba(0, 0, 0, 0)'
            )
          })
          if (!fill) throw new Error('找不到与进度数值对应的填充条')
          const read = () => fill.getBoundingClientRect().width
          const start = read()
          const frames = []
          let changedAt
          const deadline = performance.now() + 4000
          do {
            await new Promise(requestAnimationFrame)
            frames.push(read())
            if (!changedAt && progress() !== percentage) changedAt = performance.now()
          } while (performance.now() < (changedAt ? changedAt + 500 : deadline))
          const end = frames.at(-1)
          return {
            advanced: end > start && progress() > percentage,
            intermediate: frames.some(w => w > start && w < end)
          }
        })
        const [result] = await Promise.all([
          sampling,
          preview.getByRole('button', { name: '增加已下载文件数' }).click()
        ])
        assert.ok(result.advanced)
        assert.equal(result.intermediate, preference === 'no-preference')
      }
      await page.emulateMedia({ reducedMotion: 'no-preference' })
    }
    if (slug === 'number-stepper') {
      await preview.getByRole('button', { name: '增加数量' }).click()
      await preview.getByText('1', { exact: true }).waitFor()
      await page.getByRole('button', { name: '代码', exact: true }).click()
      await page.locator('.native-demo-source pre').waitFor()
      await page.getByRole('button', { name: '预览', exact: true }).click()
      await preview.getByText('1', { exact: true }).waitFor()
    }
    if (slug === 'bottom-sheet') {
      await preview.getByRole('button', { name: '排序 · 最近更新' }).click()
      const sort = phone.getByRole('button', { name: '按名称', exact: true })
      await waitForPopup(sort)
      // 直接点击已展示的行中心，避免浏览器再次滚动 iframe，将底部按钮移到父页粘性导航下方。
      const row = await sort.boundingBox()
      assert.ok(row)
      const point = { x: row.x + row.width / 2, y: row.y + row.height / 2 }
      assert.ok(
        await page
          .locator('.native-device-screen')
          .evaluate((frame, { x, y }) => document.elementFromPoint(x, y) === frame, point)
      )
      await page.mouse.click(point.x, point.y)
      const updated = preview.getByRole('button', { name: '排序 · 按名称' })
      await updated.waitFor()
      // 官方会把关闭的 BottomSheet 保留在屏外，操作行应离开命中区域，触发器可再次打开。
      await sort.evaluate(async node => {
        const deadline = performance.now() + 5000
        while (node.isConnected && node.getBoundingClientRect().top < innerHeight) {
          if (performance.now() >= deadline) throw new Error('底部面板关闭后仍停留在屏内')
          await new Promise(requestAnimationFrame)
        }
      })
      await updated.click()
      await waitForPopup(sort)
    }
    if (slug === 'dialog') {
      await preview.getByRole('button', { name: '保存草稿' }).click()
      const confirm = phone.getByRole('button', { name: '确认保存' })
      await waitForPopup(confirm)
      await confirm.click()
      await confirm.waitFor({ state: 'hidden' })
      await preview.getByText('草稿已保存').waitFor()
    }
    if (slug === 'popover') {
      await preview.getByRole('button', { name: '文件格式说明' }).click()
      const title = phone.getByText('支持的格式', { exact: true })
      await title.waitFor()
      assert.equal(await preview.getByText('支持的格式', { exact: true }).count(), 0, '弹层应挂载到 Portal')
      await waitForPopup(phone.getByRole('dialog'))
      // 设备外框会裁切圆角，选择手机屏幕内部的空白遮罩。
      await phone.locator('body').click({ position: { x: 60, y: 116 } })
      await title.waitFor({ state: 'hidden' })
    }
    if (slug === 'tabs') {
      await preview.getByRole('tab', { name: '更新记录' }).click()
      await preview.getByText('最近一次修改了项目描述。').waitFor()
      await preview.getByText('当前有 3 份草稿。').waitFor({ state: 'hidden' })
    }
    if (slug === 'chip') {
      const field = page.locator('.api-field').getByRole('button', { name: 'size', exact: true })
      await field.click()
      const panel = page.locator('.api-detail:visible')
      assert.match(await panel.locator('pre').innerText(), /<Chip size="sm">/)
      await panel.frameLocator('iframe').getByText('Small', { exact: true }).waitFor()
      await field.click()
      await bench.scrollIntoViewIfNeeded()
      const nativeStage = bench.frameLocator('iframe')
      await nativeStage.getByText('Small', { exact: true }).waitFor()
      await bench.getByRole('tab', { name: 'Props', exact: true }).click()
      await bench.getByLabel('children', { exact: true }).fill('演练标签')
      await nativeStage.getByText('演练标签', { exact: true }).waitFor()
      await preview.getByText('Small', { exact: true }).waitFor()
      await bench.getByRole('button', { name: '重置配置' }).click()
      await nativeStage.getByText('Small', { exact: true }).waitFor()
    }
    if (slug === 'accordion') {
      await preview.getByRole('button', { name: '可以离线编辑吗？' }).click()
      await preview.getByText('可以。更改会暂存到设备上。').waitFor()
    }
    if (slug === 'menu') {
      await preview.getByRole('button', { name: '账户操作' }).click()
      await waitForPopup(phone.getByRole('menu'))
      const item = phone.getByRole('menuitem', { name: '设置' })
      await item.click()
      await preview.getByText('已选择设置').waitFor()
      await item.waitFor({ state: 'hidden' })
    }
    if (slug === 'sub-menu') {
      await preview.getByRole('button', { name: '文档操作' }).click()
      const menu = phone.getByRole('menu')
      await waitForPopup(menu)
      await menu.getByRole('menuitem', { name: '导出格式' }).click()
      const pdf = menu.getByRole('menuitem', { name: 'PDF 文档' })
      await waitForPopup(pdf)
      await pdf.click()
      await preview.getByText('导出格式 · PDF').waitFor()
      await menu.waitFor({ state: 'hidden' })
    }
    if (slug === 'select') {
      await preview.getByRole('combobox', { name: '可见范围 · 仅自己' }).click()
      await waitForPopup(phone.getByRole('dialog'))
      await phone.getByRole('option', { name: /团队成员/ }).click()
      await preview.getByRole('combobox', { name: '可见范围 · 团队成员' }).waitFor()
    }
    if (slug === 'toast') {
      await preview.getByRole('button', { name: '保存更改' }).click()
      await preview.getByText('已保存', { exact: true }).waitFor()
      const actions = phone.getByRole('button', { name: '撤销' })
      await actions.first().waitFor()
      // 官方 Toast 同时渲染隐藏的高度测量副本；只点击可响应指针的操作。
      const actionIndex = await actions.evaluateAll(nodes =>
        nodes.findIndex(node => getComputedStyle(node).pointerEvents !== 'none')
      )
      assert.ok(actionIndex >= 0, 'Toast 应提供可操作的撤销按钮')
      const undo = actions.nth(actionIndex)
      await waitForPopup(undo)
      await undo.click()
      await preview.getByText('未保存', { exact: true }).waitFor()
    }
    if (slug === 'skeleton') {
      await preview.getByRole('button', { name: '显示标题' }).click()
      await preview.getByText('沿江骑行指南').waitFor()
    }
    assert.equal(
      await page.locator('.vp-doc h1[id]').evaluate(heading => heading.firstChild?.textContent?.trim()),
      title,
      slug
    )
    await page.locator('.vp-doc pre').filter({ hasText: 'export default function' }).waitFor({ state: 'attached' })
    assert.deepEqual(
      await page.locator('#api ~ table').first().locator('th').allTextContents(),
      ['属性', '说明', '类型', '默认值'],
      slug
    )
    assert.equal(await page.locator('.vp-doc a').filter({ hasText: '官方参考' }).count(), 1, slug)
    assert.equal(await page.locator('.vp-doc a[href^="https://github.com/nelk98/hero-ui-native/"]').count(), 1, slug)
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), slug)
  }
  assert.deepEqual(errors, [])
  console.log('文档示例、主题与切页检查通过')
}

async function checkWorkbenchLayout(bench, narrow) {
  const boxes = await bench.evaluate(root => {
    const box = selector => root.querySelector(selector).getBoundingClientRect().toJSON()
    return { preview: box('.bench-stage'), fields: box('.bench-fields-panel'), code: box('.bench-code-panel') }
  })
  const { preview, fields, code } = boxes
  assert.ok(preview.height > 0 && fields.height > 0 && code.height > 0)
  assert.ok(preview.bottom <= fields.top + 1 && preview.bottom <= code.top + 1, '预览在属性和代码上方')
  if (narrow) {
    assert.ok(fields.bottom <= code.top + 1 && Math.abs(fields.left - code.left) < 2, '窄屏依次展示三个面板')
  } else {
    assert.ok(fields.right <= code.left + 1 && Math.abs(fields.top - code.top) < 2, '桌面底部左属性、右代码')
  }
}

async function checkWorkbench(page, origin) {
  const bench = page.locator('.bench-workspace:visible')
  const stage = bench.locator('.bench-stage')
  const action = name => bench.getByRole('button', { name, exact: true })
  const editor = bench.getByRole('textbox', { name: '示例代码', exact: true })
  const status = bench.getByRole('alert')
  const dialog = page.getByRole('dialog')
  const heightSplit = bench.getByRole('separator', { name: '调整预览高度', exact: true })
  const fieldSplit = bench.getByRole('separator', { name: '调整属性面板尺寸', exact: true })

  async function resizePanels(narrow) {
    await checkWorkbenchLayout(bench, narrow)
    for (const [split, panel, vertical] of [
      [heightSplit, bench.locator('.bench-preview'), false],
      [fieldSplit, bench.locator('.bench-fields-panel'), !narrow]
    ]) {
      assert.equal(await split.getAttribute('aria-orientation'), vertical ? 'vertical' : 'horizontal')
      const length = async () => (await panel.boundingBox())[vertical ? 'width' : 'height']
      const initial = await length()
      await split.press(vertical ? 'ArrowRight' : 'ArrowDown')
      const withKey = await length()
      assert.ok(withKey > initial, '方向键增大相邻面板尺寸')
      await split.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
      const box = await split.boundingBox()
      const x = box.x + box.width / 2
      const y = box.y + box.height / 2
      await page.mouse.move(x, y)
      await page.mouse.down()
      await page.mouse.move(x + (vertical ? 25 : 0), y + (vertical ? 0 : 25), { steps: 4 })
      await page.mouse.up()
      assert.ok((await length()) > withKey + 10, '拖动分隔线增大相邻面板尺寸')
    }
    await checkWorkbenchLayout(bench, narrow)
  }

  async function checkExpansion(content, viaEscape) {
    const inputNode = await editor.elementHandle()
    const frame = stage.locator('iframe')
    const frameNode = (await frame.count()) ? await frame.elementHandle() : null
    const ratios = async () => Promise.all([heightSplit, fieldSplit].map(split => split.getAttribute('aria-valuenow')))
    const before = await ratios()
    assert.ok(before.every(value => value !== null && Number.isFinite(Number(value))))
    await action('放大').click()
    await dialog.waitFor()
    await content.waitFor()
    assert.ok(await inputNode.evaluate(node => node.isConnected))
    if (frameNode) assert.ok(await frameNode.evaluate(node => node.isConnected))
    if (viaEscape) await page.keyboard.press('Escape')
    else await action('收起').click()
    await dialog.waitFor({ state: 'hidden' })
    await content.waitFor()
    assert.deepEqual(await ratios(), before, '收起后保留分隔线比例')
    assert.ok(await inputNode.evaluate(node => node.isConnected))
    if (frameNode) assert.ok(await frameNode.evaluate(node => node.isConnected))
  }

  async function copySource() {
    await page.evaluate(() => navigator.clipboard.writeText(''))
    await action('复制代码').click()
    const result = await page.waitForFunction(async () => (await navigator.clipboard.readText()) || false)
    return result.jsonValue()
  }

  async function replaceSource(source) {
    await page.evaluate(text => navigator.clipboard.writeText(text), source)
    await editor.press('ControlOrMeta+a')
    await editor.press('ControlOrMeta+v')
  }

  async function checkAttributePosition(source) {
    const tab = name => bench.getByRole('tab', { name, exact: true })
    await tab('Attrs').click()
    const form = bench.getByLabel('form', { exact: true })
    await form.evaluate(input => input.scrollIntoView({ block: 'center', behavior: 'instant' }))
    const inputNode = await form.elementHandle()
    const scroller = await inputNode.evaluateHandle(input => {
      for (let node = input.parentElement; node; node = node.parentElement)
        if (node.scrollHeight > node.clientHeight && ['auto', 'scroll'].includes(getComputedStyle(node).overflowY))
          return node
      throw new Error('form 字段没有可滚动的属性列表')
    })
    function snapshot() {
      return scroller.evaluate(node => ({
        mounted: node.isConnected,
        scroll: node.scrollTop,
        names: Array.from(node.querySelectorAll('.bench-property-name > :first-child'), item => item.textContent)
      }))
    }
    const initial = await snapshot()
    const index = initial.names.indexOf('form')
    assert.ok(initial.scroll > 0 && index > 0 && index < initial.names.length - 1, 'form 位于滚动列表中部')
    const neighbors = initial.names.slice(index - 1, index + 2)
    async function checkPosition(value) {
      assert.equal(await tab('Attrs').getAttribute('aria-selected'), 'true')
      assert.ok(await inputNode.evaluate(input => input.isConnected), '编辑源码时保留 form 输入框')
      if (value !== undefined) assert.equal(await form.inputValue(), value)
      const current = await snapshot()
      assert.ok(current.mounted, '保留属性列表实例')
      assert.deepEqual(current.names.slice(index - 1, index + 2), neighbors, 'form 前后的字段稳定')
      assert.deepEqual(current.names, initial.names, '字段绑定变化不会重排 Attrs')
      assert.ok(Math.abs(current.scroll - initial.scroll) <= 1, '编辑过程中保持属性列表的滚动位置')
    }
    const bare = source.replace('<Button ', '<Button form ')
    await replaceSource(bare)
    await editor
      .locator('.cm-lintRange-error')
      .filter({ hasText: /^form$/ })
      .first()
      .waitFor()
    await checkPosition()
    const withForm = bare.replace('<Button form ', '<Button form="checkout" ')
    await replaceSource(withForm)
    const preview = stage.frameLocator('iframe')
    await preview.locator('button[form="checkout"]').waitFor()
    await checkPosition('checkout')
    await replaceSource(withForm.replace('form="checkout"', 'form={'))
    await status.waitFor()
    await checkPosition('checkout')
    await replaceSource(withForm.replace('checkout', 'review'))
    await preview.locator('button[form="review"]').waitFor()
    await checkPosition('review')
    await replaceSource(source)
    await stage.getByRole('button', { name: '点击次数 0' }).waitFor()
    assert.equal(await stage.getByRole('button').getAttribute('form'), null)
    await checkPosition('')

    await form.fill('order-form')
    assert.match(await copySource(), /form=.*order-form/)
    assert.equal(await stage.getByRole('button').getAttribute('form'), 'order-form')
    await checkPosition('order-form')
    await tab('Events').click()
    await bench.locator('.bench-property-name').getByText('onPress', { exact: true }).waitFor()
    await action('恢复示例').click()
    await tab('Props').click()
  }

  async function checkTypeHints(platform, sizes) {
    const prefix = `import { Button } from '@lego/ui-${platform}'\nexport default () => <Button `
    const choices = page.locator('.cm-tooltip-autocomplete:visible .cm-completionLabel')
    const diagnostics = editor.locator('.cm-lintRange-error, .cm-lintPoint-error')
    // 粘贴完整 JSX 后，用方向键把光标移到标记处，保留光标后的引号和闭合标签。
    async function placeCursor(fragment) {
      const [before, after] = fragment.split('|')
      await replaceSource(prefix + before + after)
      for (let i = 0; i < after.length; i++) await editor.press('ArrowLeft')
    }

    await placeCursor('| />')
    await page.keyboard.type('siz')
    await choices.filter({ hasText: /^size$/ }).waitFor()
    await editor.press('Escape')

    await placeCursor('size="|" />')
    if (platform === 'native') await action('类型提示').click()
    else await editor.press('Control+Space')
    await choices.first().waitFor()
    const labels = (await choices.allTextContents()).map(text => text.replace(/^["']|["']$/g, '')).sort()
    assert.deepEqual(labels, [...sizes].sort(), platform + ' Button 的 size 候选项')
    if (platform === 'web') {
      await choices.filter({ hasText: /^large$/ }).click()
      assert.equal(await copySource(), prefix + 'size="large" />')
      await stage.frameLocator('iframe').locator('button[data-size="large"]').waitFor()
    } else {
      await editor.press('Escape')
    }

    for (const [invalid, detail] of [
      ['size="oversized"', 'oversized'],
      ['typoProp={true}', 'typoProp']
    ]) {
      await replaceSource(prefix + invalid + ' />')
      await diagnostics.first().hover()
      await page.locator('.cm-tooltip-lint .cm-diagnosticText:visible').filter({ hasText: detail }).first().waitFor()
      await replaceSource(prefix + `size="${sizes[0]}" />`)
      await diagnostics.first().waitFor({ state: 'hidden' })
    }

    const tag = editor
      .locator('.cm-line')
      .filter({ hasText: 'export default' })
      .locator('span')
      .filter({ hasText: /^Button$/ })
    await tag.last().hover()
    const signature = page.locator('.cm-tooltip-hover:visible').filter({ hasText: 'ButtonProps' })
    await signature.waitFor()
    assert.match(await signature.innerText(), /Button/)
  }

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(new URL('web/input/#演练场', origin).href)
  await bench.getByLabel('筛选配置属性').fill('placeholder')
  await bench.getByLabel('placeholder', { exact: true }).fill('演练输入')
  await stage.getByPlaceholder('演练输入').fill('abc')
  await editor.and(bench.locator('.cm-content[contenteditable="true"]')).waitFor()
  const tokens = editor.locator('.cm-line span')
  await tokens
    .filter({ hasText: /^import$/ })
    .first()
    .waitFor()
  assert.ok(await tokens.evaluateAll(nodes => new Set(nodes.map(node => getComputedStyle(node).color)).size > 1))
  assert.match(await copySource(), /演练输入/)
  await resizePanels(true)
  await checkExpansion(stage.getByText('3 字'), false)
  const search = bench.getByLabel('筛选配置属性')
  await search.fill('')
  await bench.getByRole('tab', { name: 'Events', exact: true }).click()
  await search.fill('autoComplete')
  await bench.getByLabel('autoComplete', { exact: true }).waitFor()
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  assert.equal(await stage.getByPlaceholder('演练输入').inputValue(), 'abc')

  await page.setViewportSize({ width: 1366, height: 900 })
  await page.mouse.move(0, 0)
  await page.goto(new URL('web/button/#演练场', origin).href)
  const original = await copySource()
  const isTypeWorker = worker => worker.url().includes('workbench-language.worker')
  assert.equal(page.workers().filter(isTypeWorker).length, 0, '展示及复制代码时延迟加载类型服务')
  const size = bench.getByLabel('size', { exact: true })
  await size.selectOption({ label: 'large' })
  const fromPanel = await copySource()
  assert.match(fromPanel, /size=.*?large/)
  const edited = fromPanel.replace('n + 1', 'n + 2').replace('large', 'small')
  const typeWorker = page.waitForEvent('worker', { predicate: isTypeWorker })
  await replaceSource(edited)
  await typeWorker
  await editor.press('ControlOrMeta+z')
  assert.equal(await copySource(), fromPanel)
  await editor.press('ControlOrMeta+Shift+z')
  assert.equal(await copySource(), edited)
  // 键盘编辑会从 CodeMirror 文档更新同一份草稿。
  await replaceSource(edited + '\n// key')
  await page.keyboard.type('board')
  assert.equal(await copySource(), edited + '\n// keyboard')
  const web = stage.frameLocator('iframe')
  const counter = web.getByRole('button', { name: '点击次数 0' })
  await counter.click()
  const two = web.getByRole('button', { name: '点击次数 2' })
  await two.waitFor()
  assert.equal(await two.getAttribute('data-size'), 'small')
  await resizePanels(false)
  await checkExpansion(two, true)

  assert.match(await size.locator('option:checked').innerText(), /small/)
  await size.selectOption({ label: 'medium' })
  // 通过面板改配置时复用组件实例，保留刚才的点击计数。
  await two.and(web.locator('[data-size="medium"]')).waitFor()
  const combined = await copySource()
  assert.match(combined, /n \+ 2/)
  assert.match(combined, /size=.*?medium/)

  await replaceSource(combined + '\nexport const unfinished =')
  await status.waitFor()
  assert.match(await status.innerText(), /第 \d+ 行/)
  assert.equal(await editor.getAttribute('aria-invalid'), 'true')
  const errorLine = editor.locator('.cm-line').filter({ hasText: 'export const unfinished =' })
  await errorLine.locator('.cm-lintRange-error, .cm-lintPoint-error').waitFor()
  await bench.locator('.cm-lint-marker-error').waitFor()
  await two.waitFor()
  await replaceSource(combined.replace('n + 2', 'n + 4'))
  await replaceSource(combined.replace('n + 2', 'n + 5').replace('点击次数', '最新次数'))
  await web.getByRole('button', { name: '最新次数 0' }).click()
  await web.getByRole('button', { name: '最新次数 5' }).waitFor()
  await status.waitFor({ state: 'hidden' })

  const form = `import { useState } from 'react'
export default function Demo() {
  const [submitted, setSubmitted] = useState(false)
  return <form onSubmit={event => { event.preventDefault(); setSubmitted(true) }}>
    <button type="submit">提交示例</button>{submitted && <output>已提交示例</output>}
  </form>
}`
  await replaceSource(form)
  await web.getByRole('button', { name: '提交示例' }).click()
  await web.getByText('已提交示例').waitFor()
  await bench.getByText(/找不到可配置的 Button/).waitFor()
  await action('恢复示例').click()
  assert.equal(await copySource(), original)
  await stage.getByRole('button', { name: '点击次数 0' }).click()
  await stage.getByRole('button', { name: '点击次数 1' }).waitFor()
  await checkAttributePosition(original)
  await action('放大').click()
  await dialog.waitFor()
  await checkTypeHints('web', ['small', 'medium', 'large'])
  await action('收起').click()
  await dialog.waitFor({ state: 'hidden' })

  await page.goto(new URL('web/select/#演练场', origin).href)
  await action('放大').click()
  await stage.getByRole('button').click()
  await page.getByRole('option', { name: '卡片' }).click()
  await stage
    .locator('output')
    .filter({ hasText: /^card$/ })
    .waitFor()
  await action('收起').click()
  await stage
    .locator('output')
    .filter({ hasText: /^card$/ })
    .waitFor()

  await page.goto(new URL('web/dialog/#演练场', origin).href)
  await action('放大').click()
  await stage.getByRole('button', { name: '打开预览' }).click()
  const nested = page.getByRole('dialog', { name: '预览设置' })
  await nested.waitFor()
  await page.keyboard.press('Escape')
  await nested.waitFor({ state: 'hidden' })
  await action('收起').click()

  await page.goto(new URL('web/breadcrumbs/#演练场', origin).href)
  const crumbs = (await copySource()).replace('面包屑', '编辑后的面包屑')
  await replaceSource(crumbs)
  await web.getByRole('link', { name: '组件' }).click()
  await replaceSource(crumbs.replace('编辑后的面包屑', '仍可编辑'))
  await web.getByText('仍可编辑').waitFor()

  await page.goto(new URL('native/button/#演练场', origin).href)
  const nativeOriginal = await copySource()
  const nativeDraft =
    "import { useState } from 'react'\n" +
    nativeOriginal
      .replace('function ButtonDemo() {', 'function ButtonDemo() {\n  const [count, setCount] = useState(0)')
      .replace('<Button key=', '<Button onPress={() => setCount(n => n + 1)} key=')
      .replace('{label}\n', '{label} {count}\n')
  await replaceSource(nativeDraft)
  const native = stage.frameLocator('iframe')
  await native.getByRole('button', { name: 'Primary 0', exact: true }).click()
  const one = native.getByRole('button', { name: 'Primary 1', exact: true })
  await one.waitFor()
  await checkExpansion(one, false)
  await size.selectOption({ label: 'sm' })
  await native.getByRole('button', { name: 'Primary 1', exact: true }).click()
  await native.getByRole('button', { name: 'Primary 2', exact: true }).waitFor()
  assert.match(await copySource(), /size=.*?sm/)
  await action('恢复示例').click()
  assert.equal(await copySource(), nativeOriginal)
  await native.getByRole('button', { name: 'Primary', exact: true }).waitFor()
  await checkTypeHints('native', ['sm', 'md', 'lg'])
}
