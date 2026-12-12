import type { MarkdownOptions } from 'vitepress'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const columns = ['属性', '说明', '类型', '默认值']

// 仅识别全部由字面量组成的枚举。保留函数、对象及普通联合类型的完整签名。
function enumValues(type: string) {
  const values = type.split('|').map(value => value.trim())
  if (values.length < 2 || !values.every(value => /^(?:'[\w-]+'|"[\w-]+"|[a-z][\w-]*)$/.test(value))) return []
  if (
    values.some(value => /^(string|number|boolean|undefined|null|unknown|object|symbol|bigint|never|any)$/.test(value))
  )
    return []
  return values.map(value => value.replace(/^['"]|['"]$/g, ''))
}

export const apiTable: NonNullable<MarkdownOptions['config']> = md => {
  const escape = md.utils.escapeHtml
  md.core.ruler.after('inline', 'lego-api-table', state => {
    const path = state.env.relativePath ?? ''
    const page = /^(web|native)\/([\w-]+)\/index\.md$/.exec(path)
    if (!page) return
    const [, platform, slug] = page
    const previews = state.env.frontmatter?.apiPreviews ?? {}
    for (const [field, file] of Object.entries(previews)) {
      const pattern = platform === 'web' ? /^api\/[\w-]+\.tsx$/ : /^(?:demo|api\/[\w-]+)\.tsx$/
      if (
        typeof file !== 'string' ||
        !pattern.test(file) ||
        !existsSync(resolve(dirname(state.env.realPath ?? state.env.path), file))
      ) {
        throw new Error(`${path} 的 apiPreviews.${field} 需要指向本组件目录中的有效 TSX 示例：${file}`)
      }
    }

    // 读取 Markdown 表头定位各列，保留单元格中的行内代码、链接及必填标注。
    const bench = state.tokens.find(token => token.content.startsWith('<ComponentWorkbench '))
    let inApi = false
    for (let start = 0; start < state.tokens.length; start++) {
      if (state.tokens[start].type === 'heading_open' && state.tokens[start].tag === 'h2')
        inApi = state.tokens[start + 1]?.content === 'API'
      if (state.tokens[start].type !== 'table_open') continue
      const end = state.tokens.findIndex((token, index) => index > start && token.type === 'table_close')
      if (end < 0) break
      const tokens = state.tokens.slice(start + 1, end)
      const rows: (typeof state.tokens)[] = []
      let cells: typeof state.tokens = []
      for (const token of tokens) {
        if (token.type === 'tr_open') cells = []
        if (token.type === 'inline') cells.push(token)
        if (token.type === 'tr_close') rows.push(cells)
      }
      const headers = rows.shift()?.map(cell => cell.content) ?? []
      if (headers.length !== columns.length || !columns.every(label => headers.includes(label))) continue
      if (bench && inApi) {
        const documented: Record<string, { note: string; initial: string }> = {}
        for (const row of rows) {
          const cell = (label: string) => row[headers.indexOf(label)].content.replaceAll('`', '').trim()
          for (const field of cell('属性').split(/\s*\/\s*/))
            documented[field] = { note: cell('说明'), initial: cell('默认值') }
        }
        bench.content = bench.content.replace(' />', ' :documented="' + escape(JSON.stringify(documented)) + '" />')
        inApi = false
      }
      const lines = ['<ApiTable v-slot="{ selected, toggle }"><thead><tr>']
      for (const label of columns) lines.push(`<th scope="col">${label}</th>`)
      lines.push('</tr></thead><tbody>')
      for (const [index, row] of rows.entries()) {
        const [name, description, type, initial] = columns.map(label => row[headers.indexOf(label)])
        const field = name.children?.[0]?.content ?? name.content
        const preview = Object.hasOwn(previews, field) ? previews[field] : undefined
        const typeText = type.children?.[0]?.content ?? type.content
        const values = enumValues(typeText)
        const render = (cell: typeof name) => md.renderer.renderInline(cell.children ?? [], md.options, state.env)
        const detailId = `api-detail-${start}-${index}`
        const title = preview
          ? `<button type="button" aria-controls="${detailId}" :aria-expanded="selected === ${index}" @click="toggle(${index})">${render(name)}</button>`
          : render(name)
        const typeHtml = values.length
          ? `<span class="api-values">${values.map(value => `<code>${escape(value)}</code>`).join('')}</span>`
          : render(type)
        const contents = [title, render(description), typeHtml, render(initial)]
        lines.push(
          '<tr class="api-field">',
          ...contents.map((html, col) => `<td data-label="${columns[col]}">${html}</td>`),
          '</tr>'
        )
        if (!preview) continue
        lines.push(
          `<tr class="api-detail" id="${detailId}" v-show="selected === ${index}"><td colspan="4"><div class="api-panel">`
        )
        const attributes = `v-if="selected === ${index}" name="${escape(slug)}" file="${escape(preview)}"`
        if (platform === 'native') {
          const src = resolve(dirname(state.env.realPath ?? state.env.path), preview)
          state.env.includes?.push(src)
          const code = escape(readFileSync(src, 'utf8').trimEnd())
          lines.push(
            `<NativeDemo ${attributes} title="${escape(field)}"><pre><code v-pre>${code}</code></pre></NativeDemo>`
          )
        } else {
          lines.push(`<ApiPreview ${attributes} field="${escape(field)}" />`)
        }
        lines.push('</div></td></tr>')
      }
      lines.push('</tbody></ApiTable>')
      const result = new state.Token('html_block', '', 0)
      result.content = lines.join('')
      state.tokens.splice(start, end - start + 1, result)
    }
  })
}
