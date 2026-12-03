import { expect, it } from 'vitest'
import {
  buildTheme,
  defaults,
  fromHex,
  presets,
  readTheme,
  shareUrl,
  toHex
} from '../apps/docs/.vitepress/theme/builder/theme.ts'
it('默认使用内置主题，HEX 与 OKLCH 可以往返', () => {
  expect(buildTheme(defaults).css).toBe('')
  expect(fromHex('red;')).toBeUndefined()
  for (const hex of ['#ffffff', '#000000', '#7c3aed']) expect(toHex(fromHex(hex)!)).toBe(hex)
})
it('浅深主题的预览变量与导出一致', () => {
  const result = buildTheme({ ...presets.薰衣草, vibrant: true, radius: 4, field: 10, font: '衬线' })
  expect(result.light['--surface']).not.toBe(result.dark['--surface'])
  expect(result.light['--accent-soft-foreground']).toContain('var(--accent)')
  for (const mode of [result.common, result.light, result.dark])
    for (const [key, value] of Object.entries(mode)) expect(result.css).toContain(key + ': ' + value + ';')
})
it('分享链接还原完整参数，损坏的链接回退到默认值', () => {
  const url = shareUrl(presets.薄荷, 'https://example.org/docs/theme-builder.html')
  expect(readTheme(url)).toEqual(presets.薄荷)
  expect(readTheme(url.replace('0.82', '2.82'))).toEqual(defaults)
  expect(readTheme('https://example.org/?theme=%7B')).toEqual(defaults)
})
