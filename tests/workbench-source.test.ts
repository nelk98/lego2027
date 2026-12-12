import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { expect, it } from 'vitest'
import catalog from '../docs/.vitepress/catalog.ts'
import { nativeCatalog } from '../docs/.vitepress/native-catalog.ts'
import { compileSource, inspectSource, writeFields } from '../docs/.vitepress/theme/workbench-source.ts'

const pkg = '@lego/ui-web'
const source = `import { Button as B } from '@lego/ui-web'
const props = {}
export default function Demo() {
  return <><B size="small" {...props} disabled aria-label="Go">旧内容</B><B size="medium" /></>
}`

it('面板只修改首个别名标签，覆盖展开属性，并能往返特殊字符和 children', () => {
  const inspect = (draft: string) => inspectSource(draft, 'Button', pkg)
  expect(inspect(source).bindings.size.dynamic).toBe(true)
  expect(inspect(source).bindings.disabled.value).toBe(true)
  expect(inspect(source).bindings.children.value).toBe('旧内容')
  const label = 'A "猫" & <猫>\n{猫}'
  const draft = writeFields(source, 'Button', pkg, {
    size: 'large',
    'aria-label': label,
    children: label,
    disabled: false
  })
  const result = inspect(draft)
  expect(draft).toContain('<B size="medium" />')
  expect(draft.indexOf('size="large"')).toBeGreaterThan(draft.indexOf('{...props}'))
  expect(draft.match(/size="small"/g)).toBe(null)
  expect(result.bindings['aria-label'].value).toBe(label)
  expect(result.bindings.children.value).toBe(label)
  expect(result.bindings.disabled.value).toBe(false)
  expect(result.bindings.size.value).toBe('large')
  expect(compileSource(draft, 'Button', pkg)).toContain('react/jsx-runtime')
})

it('支持空标签、负数、动态表达式和无目标组件', () => {
  const base = `import * as UI from '@lego/ui-web'
export default () => <UI.Button foo={-2} disabled={count > 3} />`
  const { bindings } = inspectSource(base, 'Button', pkg)
  expect(bindings.foo.value).toBe(-2)
  expect(bindings.disabled).toMatchObject({ text: 'count > 3', dynamic: true })
  const draft = writeFields(base, 'Button', pkg, { children: '保存', foo: 0 })
  expect(inspectSource(draft, 'Button', pkg).bindings.children.value).toBe('保存')
  const noTarget = 'export default () => <p>文档</p>'
  expect(inspectSource(noTarget, 'Button', pkg).found).toBe(false)
  expect(writeFields(noTarget, 'Button', pkg, { foo: 0 })).toBe(noTarget)
  const result: { default?: unknown } = {}
  new Function('require', 'exports', compileSource(noTarget, 'Button', pkg))(() => ({}), result)
  expect(typeof result.default).toBe('function')
  expect(() => compileSource('export default () => <p', 'Button', pkg)).toThrow(/\(1:\d+\)/)
})

it('编译后的组件在同一 Context 下接受面板更新，保留手写回调与未命中的兄弟组件', () => {
  const require = createRequire(new URL('../docs/package.json', import.meta.url))
  const React = require('react')
  const { renderToStaticMarkup } = require('react-dom/server')
  const modules: Record<string, unknown> = {
    react: React,
    'react/jsx-runtime': require('react/jsx-runtime'),
    [pkg]: {
      Button: ({ size, children }: { size: string; children: string }) =>
        React.createElement('span', { 'data-size': size }, children)
    }
  }
  const result: { default?: unknown; Settings?: { Provider: unknown } } = {}
  const code = compileSource(source.replace('旧内容', "{[2, 4].map(n => n + 1).join(',')}"), 'Button', pkg)
  new Function('require', 'exports', code)((id: string) => modules[id], result)
  const render = (settings: object) =>
    renderToStaticMarkup(
      React.createElement(result.Settings!.Provider, { value: settings }, React.createElement(result.default))
    )
  expect(render({ size: 'large' })).toBe('<span data-size="large">3,5</span><span data-size="medium"></span>')
  expect(render({})).toBe('<span data-size="small">3,5</span><span data-size="medium"></span>')
})

for (const [platform, components] of Object.entries({ web: catalog, native: nativeCatalog })) {
  it(platform + ' 首例均能定位目标并编译为可运行的 CommonJS', () => {
    for (const group of Object.values(components)) {
      for (const [slug, title] of Object.entries(group)) {
        const name = title.split(' ')[0]
        const pkg = '@lego/ui-' + platform
        const source = readFileSync(new URL('../docs/' + platform + '/' + slug + '/demo.tsx', import.meta.url), 'utf8')
        expect(inspectSource(source, name, pkg).found, slug).toBe(true)
        const code = compileSource(source, name, pkg)
        expect(code, slug).toContain('exports.Settings')
        expect(code, slug).toContain('exports.default')
        expect(() => new Function('require', 'exports', code), slug).not.toThrow()
      }
    }
  })
}
