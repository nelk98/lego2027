import './global.css'
import { PreviewBoundary } from '../.vitepress/theme/PreviewBoundary.tsx'
import { PreviewColors } from './PreviewColors.tsx'
import { Uniwind } from 'uniwind'
import { registerRootComponent } from 'expo'
import { useEffect, useState, useSyncExternalStore, type Context, type ComponentType } from 'react'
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
    (path: string): { default: ComponentType; Settings?: Context<Record<string, unknown>> }
  }
}
const demos = require.context('.', true, /^\.\/[^/]+\/(?:demo|api\/[\w-]+)\.tsx$/)
const benches = require.context('./.cache/workbench', false, /\.tsx$/)
const params = new URLSearchParams(location.search)
const slug = params.get('component') ?? ''
const path = './' + slug + '/' + (params.get('example') ?? 'demo.tsx')
const benchPath = './' + slug + '.tsx'
const bench = params.has('workbench') && benches.keys().includes(benchPath) ? benches(benchPath) : undefined
const Demo = bench?.default ?? (demos.keys().includes(path) ? demos(path).default : undefined)

function Example() {
  const [settings, setSettings] = useState<Record<string, unknown>>({})
  useEffect(() => {
    if (!bench) return
    function receive(event: MessageEvent) {
      if (event.origin === location.origin && event.source === parent && event.data?.type === 'lego-workbench-settings')
        setSettings(event.data.settings)
    }
    window.addEventListener('message', receive)
    parent.postMessage({ type: 'lego-workbench-ready' }, location.origin)
    return () => window.removeEventListener('message', receive)
  }, [])
  if (!Demo) return '找不到此组件示例。'
  return bench?.Settings ? (
    <PreviewBoundary settings={settings}>
      <bench.Settings.Provider value={settings}>
        <Demo />
      </bench.Settings.Provider>
    </PreviewBoundary>
  ) : (
    <Demo />
  )
}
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
              <div className="native-demo-content">
                <Example />
              </div>
            </main>
          </NativeThemeProvider>
        </PreviewColors>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}
registerRootComponent(Preview)
