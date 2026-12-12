import type { MarkdownOptions } from 'vitepress'
import { apiTable } from './api-table.ts'
import catalog from './catalog.ts'
import { nativeCatalog } from './native-catalog.ts'

const nativeTitles: Record<string, string> = Object.assign({}, ...Object.values(nativeCatalog))
const nativeRelated: Record<string, string> = {
  badge: 'avatar',
  'progress-bar': 'spinner',
  'number-stepper': 'slider',
  popover: 'menu',
  menu: 'sub-menu',
  'sub-menu': 'menu',
  'skeleton-group': 'skeleton',
  skeleton: 'skeleton-group',
  input: 'text-field',
  'input-group': 'input',
  radio: 'radio-group',
  'radio-group': 'radio',
  'theme-background': 'glass-view',
  'glass-view': 'theme-background',
  dialog: 'bottom-sheet',
  'bottom-sheet': 'dialog',
  'tag-group': 'chip',
  'text-field': 'field-error',
  'field-error': 'text-field'
}

const titles: Record<string, string> = Object.assign({}, ...Object.values(catalog))
const pro = new Set(['action-bar', 'list-view'])
const related: Record<string, string> = {
  'app-layout': 'scroll-view',
  'scroll-view': 'list-view',
  'action-bar': 'list-view',
  'list-view': 'action-bar'
}
const overrides: Record<string, string | null> = {
  dialog: 'modal',
  'confirm-dialog': 'modal',
  'config-provider': null
}

export function menuTitle(slug: string, title: string, platform: 'web' | 'native' = 'web') {
  const isPro = platform === 'native' ? Object.hasOwn(nativeCatalog['精选 Pro'], slug) : pro.has(slug)
  return isPro ? title + ' <span class="lego-pro-badge">Pro</span>' : title
}

function reference(slug: string) {
  if (slug === 'app-layout')
    return ' · [React Router 布局路由](https://reactrouter.com/start/declarative/routing#layout-routes) · [HeroUI Drawer](https://heroui.com/docs/react/components/drawer)'
  if (slug === 'scroll-view')
    return ' · [OverlayScrollbars 官方文档](https://github.com/KingSora/OverlayScrollbars#readme)'
  const target = slug in overrides ? overrides[slug] : slug
  if (!target) return ''
  const site = pro.has(slug) ? 'heroui.pro' : 'heroui.com'
  const label = target === 'modal' ? 'HeroUI Modal 官方文档' : pro.has(slug) ? 'HeroUI Pro 官方文档' : 'HeroUI 官方文档'
  return ` · [${label}](https://${site}/docs/react/components/${target})`
}

function addWorkbench(source: string, platform: string, slug: string) {
  const start = source.search(/^## API$/m)
  if (start < 0) return source
  const afterHeading = start + '## API'.length
  const next = source.slice(afterHeading).search(/^## /m)
  const end = next < 0 ? source.length : afterHeading + next
  const widget = `<ComponentWorkbench platform="${platform}" slug="${slug}" key="workbench-${platform}-${slug}" />`
  return source.slice(0, end).trimEnd() + '\n\n## 演练场\n\n' + widget + '\n\n' + source.slice(end)
}

export const componentDocs: NonNullable<MarkdownOptions['config']> = md => {
  md.core.ruler.before('block', 'lego-component-page', state => {
    const path = state.env.relativePath ?? ''
    const nativeSlug = /^native\/([^/]+)\/index\.md$/.exec(path)?.[1]
    if (nativeSlug && nativeTitles[nativeSlug]) {
      const name = nativeTitles[nativeSlug].split(' ')[0]
      const isPro = Object.hasOwn(nativeCatalog['精选 Pro'], nativeSlug)
      const aliases: Record<string, string> = { radio: 'radio-group', 'sub-menu': 'menu', text: 'typography' }
      const referenceUrl = ['theme-background', 'glass-view'].includes(nativeSlug)
        ? 'https://heroui.com/docs/native/getting-started/theming'
        : `https://${isPro ? 'heroui.pro' : 'heroui.com'}/docs/native/components/${aliases[nativeSlug] ?? nativeSlug}`
      const upstream = 'https://github.com/nelk98/hero-ui-native'
      const revision = 'a330c321e59c6caba7238f5277afc0e31948cc92'
      const source = isPro
        ? `[Pro 组件参考源码](${upstream}/tree/${revision}/packages/ui-native-pro/src/components/${nativeSlug})`
        : `[上游基础库版本](${upstream}/blob/${revision}/yarn.lock#L8616-L8618)`
      const header = `[原生端接入](../../mobile#ios-与-android) · [HeroUI ${isPro ? 'Native Pro' : 'Native'} 官方参考](${referenceUrl}) · ${source}\n\n\`\`\`tsx\nimport { ${name} } from '@lego/ui-native'\n\`\`\``
      const preview = `<NativeDemo name="${nativeSlug}" title="${nativeTitles[nativeSlug]}" key="native-${nativeSlug}">\n\n<<< ./demo.tsx\n\n</NativeDemo>`
      state.src = state.src
        .replace(/^<<< \.\/demo\.tsx$/m, '')
        .replace(/^## /m, () => preview + '\n\n' + header + '\n\n## ')
        .replace(/^## API$/m, () => '## API\n\n完整类型见 `' + name + 'Props`。')
      state.src = addWorkbench(state.src, 'native', nativeSlug)
      const next = nativeRelated[nativeSlug]
      if (next) state.src += `\n\n相关组件 · [${nativeTitles[next]}](../${next}/)\n`
      return
    }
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
    state.src = addWorkbench(state.src, 'web', slug)
    const next = related[slug]
    if (next) state.src += `\n\n相关组件 · [${titles[next]}](../${next}/)\n`
  })

  apiTable(md)
}
