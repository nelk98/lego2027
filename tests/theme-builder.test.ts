import { expect, it } from 'vitest'
import { buildTheme, defaults } from '../apps/docs/.vitepress/theme/builder/theme.ts'

it('默认不覆盖任何颜色，非法输入不会进入样式', () => {
  expect(buildTheme(defaults).css).toBe('')
  expect(buildTheme({ ...defaults, accent: 'red;' }).css).toBe('')
})
it('强调色前景随亮度变化，导出使用与预览相同的变量', () => {
  const result = buildTheme({ ...defaults, accent: '#ffffff', base: '暖灰', radius: 4, field: 10, font: '衬线' })
  expect(result.common['--accent-foreground']).toBe('#000000')
  expect(buildTheme({ ...defaults, accent: '#000000' }).common['--accent-foreground']).toBe('#ffffff')
  expect(result.light['--surface']).not.toBe(result.dark['--surface'])
  for (const mode of [result.common, result.light, result.dark])
    for (const [key, value] of Object.entries(mode)) expect(result.css).toContain(key + ': ' + value + ';')
})
