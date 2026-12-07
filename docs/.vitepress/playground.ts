import ts from 'typescript'
import { controls, type DemoSource } from './controls.ts'

// 仅编译文档基本示例时注入调参入口。原始示例可独立复制、编译，不依赖站点。
export default {
  name: 'lego-demo-controls',
  enforce: 'pre' as const,
  transform(text: string, id: string) {
    const slug = id.match(/\/web\/([\w-]+)\/demo\.tsx$/)?.[1]
    if (!slug) return
    const name = slug
      .split('-')
      .map(part => part[0].toUpperCase() + part.slice(1))
      .join('')
    if (!controls[name]) return
    const file = ts.createSourceFile(id, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
    const demo = file.statements.find(node => ts.isFunctionDeclaration(node) && node.name?.text === 'Demo')
    function find(node: ts.Node): ts.JsxSelfClosingElement | ts.JsxOpeningElement | undefined {
      if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && node.tagName.getText(file) === name)
        return node
      return ts.forEachChild(node, find)
    }
    const tag = demo && find(demo)
    if (!demo || !ts.isFunctionDeclaration(demo) || demo.parameters.length || !tag)
      throw new Error('无法定位调参示例 ' + id)
    const attributes: DemoSource['attributes'] = {}
    for (const attr of tag.attributes.properties) {
      if (ts.isJsxAttribute(attr)) attributes[attr.name.getText(file)] = [attr.getStart(file), attr.end]
    }
    const source: DemoSource = { name, text, insert: tag.tagName.end, attributes }
    const args = demo.parameters.pos
    const end = tag.attributes.end
    return {
      code:
        text.slice(0, args) +
        '__settings' +
        text.slice(args, end) +
        ' {...__settings}' +
        text.slice(end) +
        '\nexport const demoSource=' +
        JSON.stringify(source),
      map: null
    }
  }
}
