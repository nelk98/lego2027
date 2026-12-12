import { describe, expect, it } from 'vitest'
import { createWorkbenchLanguage } from '../docs/.vitepress/theme/workbench-language.ts'
import type { WorkbenchTypeEnvironment } from '../docs/.vitepress/theme/workbench-language-protocol.ts'

function environment(platform: 'web' | 'native'): WorkbenchTypeEnvironment {
  const files = {
    '/types/button.d.ts':
      "import type { ButtonProps } from './props'\nexport declare function Button(input: ButtonProps): JSX.Element",
    '/types/props.d.ts': [
      'export interface ButtonProps {',
      '/** 可选按钮尺寸。 */',
      'size?: "small" | "medium"',
      '}'
    ].join('\n'),
    '/types/jsx.d.ts': 'export namespace JSX { interface Element {} }',
    '/types/globals.d.ts': 'declare namespace JSX { interface Element {} }'
  }
  return {
    files,
    modules: { '/types/button.d.ts': { './props': '/types/props.d.ts' } },
    imports: { ['@lego/ui-' + platform]: '/types/button.d.ts', 'react/jsx-runtime': '/types/jsx.d.ts' },
    libs: ['/types/globals.d.ts']
  }
}

const declaration = "import { Button } from '@lego/ui-web'\nexport default () => "
describe('演练场 TypeScript 语言服务', () => {
  it('根据导入解析 JSX 属性、字面量及其替换范围', () => {
    const service = createWorkbenchLanguage(environment('web'))
    const source = declaration + '<Button si />'
    const position = source.indexOf('si /') + 2
    const completions = service.complete({ source, position })
    expect(completions?.options).toContainEqual(expect.objectContaining({ label: 'size', type: 'property' }))
    expect(source.slice(completions!.from, completions!.to)).toBe('si')
    expect(service.details({ source, position, name: 'size' })?.documentation).toBe('可选按钮尺寸。')
    const choices = declaration + '<Button size="s" />'
    expect(
      service.complete({ source: choices, position: choices.indexOf('s"') + 1 })?.options.map(item => item.label)
    ).toEqual(['small', 'medium'])
  })

  it('显示声明注释、语义错误范围，并对修复后的版本重新计算', () => {
    const service = createWorkbenchLanguage(environment('web'))
    const source = declaration + '<Button size={321} />'
    const info = service.hover({ source, position: source.indexOf('size') })
    expect(info?.documentation).toBe('可选按钮尺寸。')
    expect(info?.signature).toContain('small')
    expect(source.slice(info!.from, info!.to)).toBe('size')
    const [error] = service.diagnostics({ source })
    expect(error.message).toMatch(/TS2322/)
    expect(source.slice(error.from, error.to)).toBe('size')
    expect(service.diagnostics({ source: source.replace('{321}', '"small"') })).toEqual([])
  })

  it('只解析当前平台的声明，原型键及未知依赖返回正常的模块错误', () => {
    const service = createWorkbenchLanguage(environment('native'))
    for (const pkg of ['@lego/ui-web', '__proto__']) {
      const source = declaration.replace('@lego/ui-web', pkg) + '<Button />'
      expect(
        service
          .diagnostics({ source })
          .map(error => error.message)
          .join('\n')
      ).toContain('TS2307')
    }
    expect(service.diagnostics({ source: declaration.replace('ui-web', 'ui-native') + '<Button />' })).toEqual([])
  })
})
