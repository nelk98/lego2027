import { webRuntime, exportWebRuntime } from './web-runtime.ts'
import { nativeRuntime, exportNativeRuntime } from './native-runtime.ts'
import { exportWorkbenchEnvironments } from './workbench-environment.ts'
import { workbench } from './workbench.ts'
import playground from './playground.ts'
import { defineConfig } from 'vitepress'
import tailwind from '@tailwindcss/vite'

import { menuTitle, componentDocs } from './component-docs.ts'
import catalog from './catalog.ts'
import { nativeCatalog } from './native-catalog.ts'

export default defineConfig({
  title: 'Lego',
  markdown: { config: componentDocs },
  description: 'React 跨端组件与基础工具',
  lang: 'zh-CN',
  base: process.env.LEGO_DOCS_BASE || '/',
  outDir: process.env.LEGO_RELEASE === '1' ? 'dist' : '.cache/site',
  cacheDir: '.cache/vitepress',
  srcExclude: ['**/.cache/**', '**/.expo/**', 'dist/**'],
  async buildEnd(site) {
    exportWorkbenchEnvironments(site.outDir)
    await exportWebRuntime(site.outDir)
    exportNativeRuntime(site.outDir)
  },
  themeConfig: {
    nav: [
      { text: '指南', link: '/guide' },
      { text: '主题', link: '/theme-builder' },
      { text: 'Web 组件', link: '/web/' },
      { text: '移动端', link: '/mobile' },
      { text: '原生组件', link: '/native/' }
    ],
    sidebar: {
      '/native/': [
        {
          text: 'React Native',
          items: [
            { text: '组件总览', link: '/native/' },
            { text: '运行与主题接入', link: '/mobile#ios-与-android' }
          ]
        },
        ...Object.entries(nativeCatalog).map(([text, entries]) => ({
          text,
          collapsed: false,
          items: Object.entries(entries).map(([slug, title]) => ({
            text: menuTitle(slug, title, 'native'),
            link: '/native/' + slug + '/'
          }))
        }))
      ],
      '/': [
        {
          text: '开始使用',
          items: [
            { text: '安装与接入', link: '/guide' },
            { text: '主题与样式', link: '/theme' },
            { text: '主题编辑器', link: '/theme-builder' },
            { text: '共享逻辑与存储', link: '/foundation' },
            { text: '组件文档编写', link: '/component-authoring' }
          ]
        },
        { text: 'Web 与 Electron', items: [{ text: '组件总览', link: '/web/' }] },
        ...Object.entries(catalog).map(([text, components]) => ({
          text,
          collapsed: false,
          items: Object.entries(components).map(([slug, text]) => ({
            text: menuTitle(slug, text),
            link: '/web/' + slug + '/'
          }))
        })),
        {
          text: '移动端',
          items: [
            { text: 'Taro 与 React Native', link: '/mobile' },
            { text: '原生组件目录', link: '/native/' }
          ]
        }
      ]
    },
    sidebarMenuLabel: '目录',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清空搜索',
            displayDetails: '显示详情',
            footer: { selectText: '打开', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    },
    docFooter: { prev: '上一页', next: '下一页' },
    outline: { label: '本页内容' }
  },
  vite: {
    plugins: [workbench(), webRuntime(), nativeRuntime(), playground, tailwind()],
    esbuild: { jsx: 'automatic', jsxImportSource: 'react' },
    // 首次调参前预构建 React 与高亮依赖，避免开发服务器刷新并丢失示例状态。
    optimizeDeps: {
      entries: ['web/**/*.tsx', '.vitepress/theme/*.ts', '.vitepress/theme/*.tsx'],
      include: ['react', 'react-dom/client', 'react/jsx-runtime', 'react/jsx-dev-runtime', 'typescript']
    },
    resolve: { dedupe: ['react', 'react-dom'] },
    define: { __H5_URL__: JSON.stringify(process.env.LEGO_DOCS_H5_URL || '') }
  }
})
