import './global.css'
import { LivePreview } from '../.vitepress/theme/LivePreview.tsx'
import type { Settings } from '../.vitepress/theme/workbench-types.ts'
import * as React from 'react'
import * as jsx from 'react/jsx-runtime'
import * as Native from 'react-native'
import * as Lego from '@lego/ui-native'
import { PreviewColors } from './PreviewColors.tsx'
import { Uniwind } from 'uniwind'
import { registerRootComponent } from 'expo'
import { useState, useCallback, useSyncExternalStore, type Context, type ComponentType } from 'react'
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
    (path: string): { default: ComponentType; Settings?: Context<Settings> }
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

const modules = { react: React, 'react/jsx-runtime': jsx, 'react-native': Native, '@lego/ui-native': Lego }
const titles = Object.assign({}, ...Object.values(nativeCatalog)) as Record<string, string>
const title = titles[slug]?.split(' ')[0] ?? 'Native'
document.title = title + ' · Lego'

const media = matchMedia('(prefers-color-scheme: dark)')
function mode(): 'light' | 'dark' {
  const stored = !bench && localStorage.getItem('vitepress-theme-appearance')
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
  const stored = useSyncExternalStore(subscribe, mode)
  const [frameMode, setFrameMode] = useState<'light' | 'dark'>()
  const receiveTheme = useCallback((dark: boolean) => {
    const next = dark ? 'dark' : 'light'
    Uniwind.setTheme(next)
    setFrameMode(next)
  }, [])
  const theme = { ...defaultTheme, mode: frameMode ?? stored }
  const colors = getNativeComponentTheme(theme)
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <PreviewColors>
          <NativeThemeProvider theme={theme} toastInsets={{ top: 42, bottom: 20 }}>
            <main className="native-screen" style={{ backgroundColor: colors.background, color: colors.text }}>
              <header className="native-screen-heading">{title}</header>
              <div className="native-demo-content">
                {bench ? (
                  <LivePreview modules={modules} initialDemo={bench} onTheme={receiveTheme} />
                ) : Demo ? (
                  <Demo />
                ) : (
                  '找不到此组件示例。'
                )}
              </div>
            </main>
          </NativeThemeProvider>
        </PreviewColors>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}
registerRootComponent(Preview)
