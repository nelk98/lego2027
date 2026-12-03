import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { ReactDemo } from './ReactDemo.ts'
import { H5Preview } from './H5Preview.ts'
import '@lego/styles/web.css'
import './site.scss'
import './style.scss'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ReactDemo', ReactDemo)
    app.component('H5Preview', H5Preview)
  }
} satisfies Theme
