import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { presetLegoMobile } from '@lego/styles/uno'

describe('跨端语义工具类', () => {
  it('移动预设与 Web 发布样式提供同名颜色工具，并引用相同主题变量', () => {
    const css = readFileSync(new URL('../src/web.css', import.meta.url), 'utf8')
    const webClasses = css.match(/@source inline\(["']([^"']+)["']\)/)?.[1].split(/\s+/)
    const utilities = presetLegoMobile().rules.filter(([name]) => name.includes('-lego-'))
    expect(utilities.map(([name]) => name).sort()).toEqual(webClasses?.sort())
    const properties: Record<string, string> = { bg: 'background-color', text: 'color', border: 'border-color' }
    for (const [name, declarations] of utilities) {
      const [prefix, token] = name.split('-lego-')
      const property = properties[prefix]
      expect(property).toBeDefined()
      expect(declarations).toEqual({ [property]: 'var(--lego-' + token + ')' })
      expect(css).toContain('--color-lego-' + token + ': var(--lego-' + token + ')')
    }
  })
})
