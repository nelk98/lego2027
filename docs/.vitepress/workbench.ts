import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'
import catalog from './catalog.ts'
import { nativeCatalog } from './native-catalog.ts'
import type { Plugin } from 'vite'
import type { WorkbenchField } from './theme/workbench-types.ts'

const docs = fileURLToPath(new URL('../', import.meta.url))
const native = join(docs, 'native')
const cache = join(native, '.cache/workbench')

function inspectDemo(file: ts.SourceFile) {
  const match = /\/(web|native)\/([\w-]+)\/demo\.tsx$/.exec(file.fileName)
  if (!match) throw new Error('无法识别组件示例 ' + file.fileName)
  const [, platform, slug] = match
  const titles = Object.assign({}, ...Object.values(platform === 'web' ? catalog : nativeCatalog))
  const name = titles[slug]?.split(' ')[0]
  let entry: ts.ImportDeclaration | undefined
  let symbol: ts.ImportSpecifier | undefined
  for (const node of file.statements) {
    if (
      !ts.isImportDeclaration(node) ||
      !ts.isStringLiteral(node.moduleSpecifier) ||
      node.moduleSpecifier.text !== '@lego/ui-' + platform
    )
      continue
    const bindings = node.importClause?.namedBindings
    if (!bindings || !ts.isNamedImports(bindings)) continue
    symbol = bindings.elements.find(el => (el.propertyName ?? el.name).text === name)
    if (symbol) {
      entry = node
      break
    }
  }
  if (!entry || !symbol) throw new Error(file.fileName + ' 需要从 Lego 入口导入被介绍的组件')
  const localName = symbol.name.text
  function find(node: ts.Node): ts.JsxOpeningElement | ts.JsxSelfClosingElement | undefined {
    if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && node.tagName.getText(file) === localName)
      return node
    return ts.forEachChild(node, find)
  }
  const tag = find(file)
  if (!tag) throw new Error(file.fileName + ' 中找不到 ' + symbol.name.text + ' 的 JSX')
  return { entry, symbol, tag }
}

// 只改写演练场副本的首个目标标签。路由、父级上下文、回调和同页普通示例仍由原示例提供。
function adaptDemo(file: ts.SourceFile, output = file.fileName) {
  const { tag, symbol } = inspectDemo(file)
  const names: ts.Node[] = [tag.tagName]
  if (ts.isJsxOpeningElement(tag)) names.push(tag.parent.closingElement.tagName)
  const edits = names.map(node => ({ node, text: 'WorkbenchTarget' }))
  for (const node of file.statements) {
    if (!ts.isImportDeclaration(node) || !ts.isStringLiteral(node.moduleSpecifier)) continue
    const path = node.moduleSpecifier.text
    if (path.startsWith('.') && output !== file.fileName)
      edits.push({
        node: node.moduleSpecifier,
        text: JSON.stringify('./' + relative(dirname(output), resolve(dirname(file.fileName), path)))
      })
  }
  let source = file.text
  for (const { node, text } of edits.sort((a, b) => b.node.pos - a.node.pos))
    source = source.slice(0, node.getStart(file)) + text + source.slice(node.end)
  return (
    source +
    `
import { createContext as makeContext, createElement as element, useContext as readContext } from 'react'
export const Settings = makeContext({})
function WorkbenchTarget(props) {
  return element(${symbol.name.text}, { ...props, ...readContext(Settings) })
}
`
  )
}

function fieldKind(type: ts.Type): Pick<WorkbenchField, 'kind' | 'options'> {
  const members = (type.isUnion() ? type.types : [type]).filter(
    t => !(t.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null))
  )
  if (members.length && members.every(t => t.flags & ts.TypeFlags.BooleanLike)) return { kind: 'boolean' }
  if (members.length && members.every(t => t.isStringLiteral() || t.isNumberLiteral()))
    return { kind: 'enum', options: members.map(t => (t as ts.LiteralType).value as string | number) }
  if (members.length && members.every(t => t.flags & ts.TypeFlags.NumberLike)) return { kind: 'number' }
  // HTMLInputTypeAttribute 等开放字面量联合允许自由输入，也保留已知取值。
  if (
    members.length &&
    members.every(
      t => t.flags & ts.TypeFlags.StringLike || (t.isIntersection() && t.types.some(p => p.flags & ts.TypeFlags.String))
    )
  ) {
    return { kind: 'string', options: members.filter(t => t.isStringLiteral()).map(t => t.value) }
  }
  // ReactNode、HTML 输入值等联合类型允许用纯文本替换示例内容。
  if (members.some(t => t.flags & ts.TypeFlags.String)) return { kind: 'string' }
  return { kind: 'source' }
}

function bindingText(init: ts.JsxAttribute['initializer'], checker: ts.TypeChecker, file: ts.SourceFile) {
  if (!init) return 'true'
  if (ts.isStringLiteral(init)) return init.text
  if (!ts.isJsxExpression(init)) return init.getText(file)
  const expression = init.expression
  if (!expression) return ''
  if (ts.isIdentifier(expression)) {
    const declaration = checker.getSymbolAtLocation(expression)?.valueDeclaration
    if (
      declaration &&
      ts.isVariableDeclaration(declaration) &&
      declaration.initializer &&
      declaration.getSourceFile() === file
    ) {
      return declaration.initializer.getText(file)
    }
  }
  return expression.getText(file)
}

function schema(program: ts.Program, id: string) {
  const file = program.getSourceFile(id)
  if (!file) throw new Error('示例未纳入 TypeScript 配置 ' + id)
  const checker = program.getTypeChecker()
  const { tag, symbol, entry } = inspectDemo(file)
  const pkg = checker.getSymbolAtLocation(entry.moduleSpecifier)!
  const name = (symbol.propertyName ?? symbol.name).text
  const props = checker.getExportsOfModule(pkg).find(s => s.name === name + 'Props')
  if (!props) throw new Error(name + ' 缺少公开的 Props 类型')
  const attrs = new Map<string, string>()
  for (const attr of tag.attributes.properties) {
    if (!ts.isJsxAttribute(attr)) continue
    const init = attr.initializer
    attrs.set(attr.name.getText(file), bindingText(init, checker, file))
  }
  if (ts.isJsxOpeningElement(tag))
    attrs.set('children', file.text.slice(tag.end, tag.parent.closingElement.getStart(file)).trim())
  const propsType = checker.getDeclaredTypeOfSymbol(props)
  const properties = new Map(checker.getPropertiesOfType(propsType).map(p => [p.name, p]))
  if (propsType.isUnion()) {
    for (const member of propsType.types)
      for (const p of checker.getPropertiesOfType(member)) if (!properties.has(p.name)) properties.set(p.name, p)
  }
  return Array.from(properties.values(), property => {
    const type = checker.getTypeOfSymbolAtLocation(property, tag)
    return {
      name: property.name,
      type: checker.typeToString(type),
      ...fieldKind(type),
      binding: attrs.get(property.name)
    } satisfies WorkbenchField
  })
}

function programFor(platform: string) {
  const config = join(platform === 'web' ? docs : native, 'tsconfig.json')
  const { config: json } = ts.readConfigFile(config, ts.sys.readFile)
  const { fileNames, options } = ts.parseJsonConfigFileContent(json, ts.sys, dirname(config))
  return ts.createProgram(
    fileNames.filter(path => path.endsWith('/demo.tsx')),
    options
  )
}

export function workbench(): Plugin {
  const programs = new Map<string, ts.Program>()
  function syncNative(file: string) {
    const dest = join(cache, file.split('/').at(-2) + '.tsx')
    if (!existsSync(file)) return rmSync(dest, { force: true })
    const source = ts.createSourceFile(
      file,
      readFileSync(file, 'utf8'),
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX
    )
    const result = adaptDemo(source, dest)
    if (!existsSync(dest) || readFileSync(dest, 'utf8') !== result) writeFileSync(dest, result)
  }
  return {
    name: 'lego-component-workbench',
    enforce: 'pre',
    configResolved() {
      mkdirSync(cache, { recursive: true })
      // Metro 需要真实文件。清理已移除的组件，防止旧副本继续引入失效的依赖。
      for (const file of readdirSync(cache))
        if (file.endsWith('.tsx') && !existsSync(join(native, file.slice(0, -4), 'demo.tsx'))) rmSync(join(cache, file))
      for (const dir of readdirSync(native)) {
        const file = join(native, dir, 'demo.tsx')
        if (existsSync(file)) syncNative(file)
      }
    },
    configureServer(server) {
      server.watcher.on('all', (_event, file: string) => {
        if (/\/native\/[\w-]+\/demo\.tsx$/.test(file)) syncNative(file)
      })
    },
    handleHotUpdate({ file, server }) {
      if (!/\/(?:packages\/.*|(?:native|web)\/[\w-]+\/demo)\.tsx?$/.test(file)) return
      programs.clear()
      for (const mod of server.moduleGraph.idToModuleMap.values()) {
        if (mod.id?.includes('?workbench-fields')) server.moduleGraph.invalidateModule(mod)
      }
      server.ws.send({ type: 'full-reload' })
    },
    load(id) {
      const [file, query] = id.split('?')
      if (!/\/(web|native)\/[\w-]+\/demo\.tsx$/.test(file)) return
      if (query === 'workbench-demo') {
        this.addWatchFile(file)
        return adaptDemo(
          ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
        )
      }
      if (query !== 'workbench-fields') return
      const platform = file.startsWith(native + '/') ? 'native' : 'web'
      if (!programs.has(platform)) programs.set(platform, programFor(platform))
      return 'export default ' + JSON.stringify(schema(programs.get(platform)!, file))
    },
    buildEnd() {
      programs.clear()
    }
  }
}
