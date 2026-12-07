import './global.css'
import { PreviewColors } from './PreviewColors.tsx'
import { Uniwind } from 'uniwind'
import { registerRootComponent } from 'expo'
import { useSyncExternalStore, type ComponentType } from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { NativeThemeProvider } from '@lego/ui-native'
import { defaultTheme } from '@lego/core/theme'
import { getNativeComponentTheme } from '@lego/styles/native'
import { nativeCatalog } from '../.vitepress/native-catalog.ts'

declare const require: {
  context(
    path: string,
    recursive: boolean,
    pattern: RegExp
  ): {
    keys(): string[]
    (path: string): { default: ComponentType }
  }
}
const demos = require.context('.', true, /^\.\/[^/]+\/demo\.tsx$/)
const slug = new URLSearchParams(location.search).get('component') ?? ''
const path = './' + slug + '/demo.tsx'
const Demo = demos.keys().includes(path) ? demos(path).default : undefined
const titles = Object.assign({}, ...Object.values(nativeCatalog)) as Record<string, string>
const title = titles[slug]?.split(' ')[0] ?? 'Native'
document.title = title + ' · Lego'

const media = matchMedia('(prefers-color-scheme: dark)')
function mode(): 'light' | 'dark' {
  const stored = localStorage.getItem('vitepress-theme-appearance')
  return stored === 'dark' || (stored !== 'light' && media.matches) ? 'dark' : 'light'
}
Uniwind.setTheme(mode())
function subscribe(notify: () => void) {
  const update = () => {
    Uniwind.setTheme(mode())
    notify()
  }
  window.addEventListener('storage', update)
  media.addEventListener('change', update)
  return () => {
    window.removeEventListener('storage', update)
    media.removeEventListener('change', update)
  }
}
function Preview() {
  const theme = { ...defaultTheme, mode: useSyncExternalStore(subscribe, mode) }
  const colors = getNativeComponentTheme(theme)
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <PreviewColors>
          <NativeThemeProvider theme={theme} toastInsets={{ top: 42, bottom: 20 }}>
            <main className="native-screen" style={{ backgroundColor: colors.background, color: colors.text }}>
              <header className="native-screen-heading">{title}</header>
              <div className="native-demo-content">{Demo ? <Demo /> : '找不到此组件示例。'}</div>
            </main>
          </NativeThemeProvider>
        </PreviewColors>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}
registerRootComponent(Preview)
