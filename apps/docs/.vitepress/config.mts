import { defineConfig } from 'vitepress'
import tailwind from '@tailwindcss/vite'

const controls = {
  button: 'Button 按钮',
  checkbox: 'Checkbox 复选框',
  switch: 'Switch 开关',
  'radio-group': 'RadioGroup 单选组',
  select: 'Select 选择器',
  dialog: 'Dialog 对话框',
  'confirm-dialog': 'ConfirmDialog 确认框',
  'config-provider': 'ConfigProvider 配置'
}

export default defineConfig({
  title: 'Lego',
  description: 'React 跨端组件与基础工具',
  lang: 'zh-CN',
  base: process.env.LEGO_DOCS_BASE || '/',
  outDir: process.env.LEGO_RELEASE === '1' ? 'dist' : '.cache/site',
  cacheDir: '.cache/vitepress',
  srcExclude: ['.cache/**', 'dist/**'],
  themeConfig: {
    nav: [
      { text: '指南', link: '/guide' },
      { text: 'Web 组件', link: '/web/button/' },
      { text: '移动端', link: '/mobile' }
    ],
    sidebar: [
      {
        text: '开始使用',
        items: [
          { text: '安装与接入', link: '/guide' },
          { text: '主题与样式', link: '/theme' },
          { text: '共享逻辑与存储', link: '/foundation' }
        ]
      },
      {
        text: 'Web 与 Electron',
        items: Object.entries(controls).map(([key, text]) => ({ text, link: '/web/' + key + '/' }))
      },
      { text: '移动端', items: [{ text: 'Taro 与 React Native', link: '/mobile' }] }
    ],
    search: { provider: 'local' },
    docFooter: { prev: '上一页', next: '下一页' },
    outline: { label: '本页内容' }
  },
  vite: {
    plugins: [tailwind()],
    esbuild: { jsx: 'automatic', jsxImportSource: 'react' },
    resolve: { dedupe: ['react', 'react-dom'] },
    define: { __H5_URL__: JSON.stringify(process.env.LEGO_DOCS_H5_URL || '') }
  }
})
