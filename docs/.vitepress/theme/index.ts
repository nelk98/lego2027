import { ComponentWorkbench } from './ComponentWorkbench.ts'
import { ApiPreview } from './ApiPreview.ts'
import { ApiTable } from './ApiTable.ts'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { h } from 'vue'
import { DocsScrollView } from './DocsScrollView.ts'
import { NativeDemo } from './NativeDemo.ts'
import { ReactDemo } from './ReactDemo.ts'
import { H5Preview } from './H5Preview.ts'
import '@lego/styles/web.css'
import '@lego/ui-web/components.css'
import './site.scss'
import './style.scss'

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'layout-top': () => h(DocsScrollView),
      'sidebar-nav-after': () => h(DocsScrollView, { sidebar: true })
    }),
  enhanceApp({ app }) {
    app.component('ComponentWorkbench', ComponentWorkbench)
    app.component('ApiPreview', ApiPreview)
    app.component('ApiTable', ApiTable)
    app.component('ReactDemo', ReactDemo)
    app.component('NativeDemo', NativeDemo)
    app.component('H5Preview', H5Preview)
  }
} satisfies Theme
