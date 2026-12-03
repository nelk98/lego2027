import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { presetLegoMobile } from '@lego/styles/uno'

describe('移动端语义工具类', () => {
  it('八个颜色工具引用移动端主题变量', () => {
    const css = readFileSync(new URL('../src/mobile.css', import.meta.url), 'utf8')
    const utilities = presetLegoMobile().rules.filter(([name]) => name.includes('-lego-'))
    expect(utilities).toHaveLength(8)
    const properties: Record<string, string> = { bg: 'background-color', text: 'color', border: 'border-color' }
    for (const [name, declarations] of utilities) {
      const [prefix, token] = name.split('-lego-')
      const property = properties[prefix]
      expect(property).toBeDefined()
      expect(declarations).toEqual({ [property]: 'var(--lego-' + token + ')' })
      expect(css).toContain('--lego-' + token + ':')
    }
  })
})
