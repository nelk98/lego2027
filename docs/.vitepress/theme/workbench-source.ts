import { parse } from '@babel/parser'
import type { JSXAttribute, JSXElement, Node } from '@babel/types'
import { transform } from 'sucrase'
import type { Settings } from './workbench-types.ts'

type Binding = { text: string; value?: Settings[string]; dynamic?: boolean }
type Edit = { start: number; end: number; text: string }

function slice(source: string, node: Node) {
  return source.slice(node.start!, node.end!)
}

function findTarget(source: string, component: string, pkg: string) {
  const file = parse(source, { sourceType: 'module', plugins: ['jsx', 'typescript'] })
  const names = new Set<string>()
  for (const statement of file.program.body) {
    if (statement.type !== 'ImportDeclaration' || statement.source.value !== pkg || statement.importKind === 'type')
      continue
    for (const spec of statement.specifiers) {
      if (spec.type === 'ImportNamespaceSpecifier') names.add(spec.local.name + '.' + component)
      if (spec.type === 'ImportSpecifier' && spec.importKind !== 'type') {
        const name = spec.imported.type === 'Identifier' ? spec.imported.name : spec.imported.value
        if (name === component) names.add(spec.local.name)
      }
    }
  }
  if (!names.size) return
  function visit(node: Node): JSXElement | undefined {
    if (node.type === 'JSXElement' && names.has(slice(source, node.openingElement.name))) return node
    for (const child of Object.values(node)) {
      for (const value of Array.isArray(child) ? child : [child]) {
        if (!value || typeof value.type !== 'string') continue
        const match = visit(value)
        if (match) return match
      }
    }
  }
  return visit(file.program)
}

function bindingOf(source: string, node: Node): Binding {
  if (node.type === 'JSXExpressionContainer') return bindingOf(source, node.expression)
  const text = slice(source, node)
  if (node.type === 'BooleanLiteral' || node.type === 'NumericLiteral' || node.type === 'StringLiteral')
    return { text, value: node.value }
  if (node.type === 'UnaryExpression' && node.argument.type === 'NumericLiteral') {
    if (node.operator === '-') return { text, value: -node.argument.value }
    if (node.operator === '+') return { text, value: node.argument.value }
  }
  if (node.type === 'JSXText') {
    const lines = node.value.split(/\r\n|\n|\r/)
    const value = lines
      .map((line, i) => {
        let part = line.replace(/\t/g, ' ')
        if (i !== 0) part = part.trimStart()
        if (i !== lines.length - 1) part = part.trimEnd()
        return part
      })
      .filter(Boolean)
      .join(' ')
    return { text, value }
  }
  return { text, dynamic: true }
}

/** 读取演练场所调组件的第一处 JSX 绑定。表达式只显示源码，编辑器不会执行它。 */
export function inspectSource(source: string, component: string, pkg: string) {
  const target = findTarget(source, component, pkg)
  const bindings: Record<string, Binding> = Object.create(null)
  if (target) {
    for (const attr of target.openingElement.attributes) {
      if (attr.type === 'JSXSpreadAttribute') {
        // 后面的展开属性可能覆盖之前的字面量，无法静态给出最终值。
        for (const name of Object.keys(bindings)) bindings[name] = { text: slice(source, attr), dynamic: true }
      } else
        bindings[slice(source, attr.name)] = attr.value ? bindingOf(source, attr.value) : { text: 'true', value: true }
    }
    const children = target.children.filter(
      child => !(child.type === 'JSXExpressionContainer' && child.expression.type === 'JSXEmptyExpression')
    )
    if (children.length === 1) bindings.children = bindingOf(source, children[0])
    if (children.length > 1)
      bindings.children = {
        text: source.slice(target.openingElement.end!, target.closingElement!.start!),
        dynamic: true
      }
  }
  return { found: Boolean(target), bindings }
}

function applyEdits(source: string, edits: Edit[]) {
  for (const { start, end, text } of edits.sort((a, b) => b.start - a.start || b.end - a.end))
    source = source.slice(0, start) + text + source.slice(end)
  return source
}

function attribute(name: string, value: Settings[string]) {
  if (typeof value === 'string' && !/[&"<>\r\n\t]/.test(value)) return name + '="' + value + '"'
  return name + '={' + JSON.stringify(value) + '}'
}

/** 只改写草稿首个目标的指定属性。后置展开、嵌套 children 和字符串转义遵循 JSX 的取值顺序。 */
export function writeFields(source: string, component: string, pkg: string, settings: Settings) {
  if (!Object.keys(settings).length) return source
  const target = findTarget(source, component, pkg)
  if (!target) return source
  const tag = target.openingElement
  const attrs = tag.attributes
  const lastSpread = attrs.reduce((index, attr, i) => (attr.type === 'JSXSpreadAttribute' ? i : index), -1)
  const edits: Edit[] = []
  const added: string[] = []
  for (const [name, value] of Object.entries(settings)) {
    const matches = attrs.filter(
      (attr): attr is JSXAttribute => attr.type === 'JSXAttribute' && slice(source, attr.name) === name
    )
    const body = name === 'children' && target.closingElement
    const winner = !body && matches.at(-1)
    const inPlace = winner && attrs.indexOf(winner) > lastSpread ? winner : undefined
    for (const attr of matches) {
      edits.push({
        start: attr.start!,
        end: attr.end!,
        text: attr === inPlace ? attribute(name, value) : ''
      })
    }
    if (body) edits.push({ start: tag.end!, end: body.start!, text: '{' + JSON.stringify(value) + '}' })
    else if (!inPlace) added.push(attribute(name, value))
  }
  if (added.length) {
    const position = (attrs.at(-1) ?? tag.typeParameters ?? tag.typeArguments ?? tag.name).end!
    edits.push({ start: position, end: position, text: ' ' + added.join(' ') })
  }
  return applyEdits(source, edits)
}

/** 将编辑过的 TSX 编译为预览框加载的 CommonJS；找不到目标时仍可独立运行默认导出。 */
export function compileSource(source: string, component: string, pkg: string) {
  const target = findTarget(source, component, pkg)
  if (target) {
    // 避开读者自定义的标识符，面板更新沿用同一个组件类型和 Context。
    let prefix = 'LegoWorkbench'
    while (source.includes(prefix)) prefix += '_'
    const name = target.openingElement.name
    const original = slice(source, name)
    const tags = target.closingElement ? [name, target.closingElement.name] : [name]
    source = applyEdits(
      source,
      tags.map(tag => ({ start: tag.start!, end: tag.end!, text: prefix + 'Target' }))
    )
    source += `
import * as ${prefix}React from 'react'
const ${prefix}Context = ${prefix}React.createContext({})
export { ${prefix}Context as Settings }
function ${prefix}Target(props) {
  return ${prefix}React.createElement(${original}, { ...props, ...${prefix}React.useContext(${prefix}Context) })
}
`
  }
  return transform(source, { transforms: ['typescript', 'jsx', 'imports'], jsxRuntime: 'automatic', production: true })
    .code
}
