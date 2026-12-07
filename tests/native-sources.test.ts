import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import ts from 'typescript'
import { expect, it } from 'vitest'
import { nativeCatalog } from '../docs/.vitepress/native-catalog.ts'

const pkg = resolve('packages/ui-native')
const manifest = JSON.parse(readFileSync(resolve(pkg, 'package.json'), 'utf8'))
const requireNative = createRequire(resolve(pkg, 'package.json'))
const official = requireNative('heroui-native/package.json') as {
  version: string
  exports: Record<string, string | { source?: string }>
}
const componentPaths = Object.entries(official.exports)
  .filter(([, entry]) => typeof entry === 'object' && entry.source?.startsWith('./src/components/'))
  .map(([subpath]) => subpath.slice(2))
const pro = nativeCatalog['精选 Pro']
const entries = Object.entries(nativeCatalog).flatMap(([, group]) => Object.entries(group))
const source = (path: string) => ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true)
const entryFile = resolve(pkg, manifest.exports['.'])
const exportsByName = new Map<string, string>()
for (const statement of source(entryFile).statements) {
  if (
    !ts.isExportDeclaration(statement) ||
    !statement.moduleSpecifier ||
    !ts.isStringLiteral(statement.moduleSpecifier)
  )
    continue
  if (!statement.exportClause || !ts.isNamedExports(statement.exportClause)) continue
  for (const named of statement.exportClause.elements) {
    exportsByName.set(named.name.text, resolve(dirname(entryFile), statement.moduleSpecifier.text))
  }
}

it('原生目录中的基础与 Pro 来源匹配已锁版本的真实公开入口', () => {
  expect(manifest.dependencies['heroui-native']).toBe(official.version)
  expect(
    entries
      .filter(([slug]) => !Object.hasOwn(pro, slug))
      .map(([slug]) => slug)
      .sort()
  ).toEqual([...componentPaths].sort())
  for (const name of Object.keys({
    ...manifest.dependencies,
    ...manifest.peerDependencies,
    ...manifest.devDependencies
  })) {
    expect(name).not.toMatch(/(?:ui-native|heroui-native)-pro(?:\/|$)/)
  }
})

// 从公开组件追踪 JSX、别名和共享组件，避免仅凭未使用的导入把自绘实现误判为官方组件。
function renderedPaths(path: string, entry: string, visited = new Set<string>()): Set<string> {
  const result = new Set<string>()
  const key = path + '#' + entry
  if (visited.has(key)) return result
  visited.add(key)
  const file = source(path)
  const imports = new Map<string, { spec: string; name: string }>()
  const declarations = new Map<string, ts.Node>()
  function index(node: ts.Node) {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      const spec = node.moduleSpecifier.text
      expect(spec, path).not.toMatch(/(?:ui-native|heroui-native)-pro(?:\/|$)/)
      expect(spec, path).not.toBe('heroui-native')
      if (spec.startsWith('heroui-native/'))
        expect(Object.hasOwn(official.exports, './' + spec.slice('heroui-native/'.length)), spec).toBe(true)
      const bindings = node.importClause?.namedBindings
      if (bindings && ts.isNamedImports(bindings) && !node.importClause?.isTypeOnly) {
        for (const name of bindings.elements)
          if (!name.isTypeOnly) imports.set(name.name.text, { spec, name: name.propertyName?.text ?? name.name.text })
      }
    }
    if (ts.isFunctionDeclaration(node) && node.name && node.body) declarations.set(node.name.text, node.body)
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer)
      declarations.set(node.name.text, node.initializer)
    ts.forEachChild(node, index)
  }
  index(file)
  const resolved = new Set<string>()
  function follow(name: string) {
    if (resolved.has(name)) return
    resolved.add(name)
    const binding = imports.get(name)
    if (binding?.spec.startsWith('heroui-native/')) result.add(binding.spec.slice('heroui-native/'.length))
    else if (binding?.spec.startsWith('.') && binding.spec.endsWith('.tsx')) {
      for (const target of renderedPaths(resolve(dirname(path), binding.spec), binding.name, visited))
        result.add(target)
    } else {
      const declaration = declarations.get(name)
      if (!declaration) return
      if (ts.isBlock(declaration)) {
        const visit = (node: ts.Node) => {
          if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node))
            follow(node.tagName.getText(file).split('.')[0])
          ts.forEachChild(node, visit)
        }
        visit(declaration)
      } else {
        const visit = (node: ts.Node) => {
          if (ts.isIdentifier(node)) follow(node.text)
          else ts.forEachChild(node, visit)
        }
        visit(declaration)
      }
    }
  }
  follow(entry)
  return result
}

it.each(entries)('%s 在 Lego 包入口导出并渲染其对应来源', (slug, title) => {
  const name = title.split(' ')[0]
  expect(exportsByName.has(name + 'Props')).toBe(true)
  const path = exportsByName.get(name)
  expect(path).toBeDefined()
  const sources = renderedPaths(path!, name)
  if (!Object.hasOwn(pro, slug)) expect([...sources], name + ' 应渲染对应的 HeroUI Native 组件或 slot').toContain(slug)
})
