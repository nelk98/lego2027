import type { MarkdownOptions } from 'vitepress'
import catalog from './catalog.ts'

const titles: Record<string, string> = Object.assign({}, ...Object.values(catalog))
const pro = new Set(['action-bar', 'list-view'])
const related: Record<string, string> = {
  'scroll-view': 'list-view',
  'action-bar': 'list-view',
  'list-view': 'action-bar'
}
const overrides: Record<string, string | null> = {
  dialog: 'modal',
  'confirm-dialog': 'modal',
  'config-provider': null
}

export function menuTitle(slug: string, title: string) {
  return pro.has(slug) ? title + ' <span class="lego-pro-badge">Pro</span>' : title
}

function reference(slug: string) {
  if (slug === 'scroll-view')
    return ' · [OverlayScrollbars 官方文档](https://github.com/KingSora/OverlayScrollbars#readme)'
  const target = slug in overrides ? overrides[slug] : slug
  if (!target) return ''
  const site = pro.has(slug) ? 'heroui.pro' : 'heroui.com'
  const label = target === 'modal' ? 'HeroUI Modal 官方文档' : pro.has(slug) ? 'HeroUI Pro 官方文档' : 'HeroUI 官方文档'
  return ` · [${label}](https://${site}/docs/react/components/${target})`
}

export const componentDocs: NonNullable<MarkdownOptions['config']> = md => {
  md.core.ruler.before('block', 'lego-component-page', state => {
    const slug = /^web\/([^/]+)\/index\.md$/.exec(state.env.relativePath ?? '')?.[1]
    if (!slug || !titles[slug]) return
    const name = titles[slug].split(' ')[0]
    const type = name + 'Props' + (['table', 'list-view'].includes(slug) ? '<T>' : '')
    const header = [
      '[安装与样式](../../guide#web-应用)' + reference(slug),
      '```tsx\nimport { ' + name + " } from '@lego/ui-web'\n```"
    ].join('\n\n')
    state.src = state.src
      .replace(/^## /m, () => header + '\n\n## ')
      .replace(/^## API$/m, () => '## API\n\n完整类型见 `' + type + '`。「—」表示无固定默认值。')
    const next = related[slug]
    if (next) state.src += `\n\n相关组件 · [${titles[next]}](../${next}/)\n`
  })

  // 窄屏按行展示时从真实表头生成字段名，避免列序变化或子类型表格误标。
  md.core.ruler.after('inline', 'lego-api-labels', state => {
    if (!state.env.relativePath?.startsWith('web/')) return
    let headers: string[] = []
    let column = 0
    state.tokens.forEach((token, index) => {
      if (token.type === 'table_open') headers = []
      if (token.type === 'tr_open') column = 0
      if (token.type === 'th_open') {
        token.attrSet('scope', 'col')
        headers.push(state.tokens[index + 1].content)
      }
      if (token.type === 'td_open') token.attrSet('data-label', headers[column++] ?? '')
    })
  })
}
