import type { ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import { defaultTheme, type Theme } from '@lego/core/theme'
import { getNativeComponentTheme } from '@lego/styles/native'
import { NativeThemeProvider } from '@lego/ui-native'

/** 切换文档主题时更新同一个 React 根，保留输入值和选择状态。 */
export function createNativePreview(host: HTMLElement, Demo: ComponentType, title: string) {
  const root = createRoot(host)
  return {
    render(mode: Theme['mode']) {
      const theme = { ...defaultTheme, mode }
      const colors = getNativeComponentTheme(theme)
      host.style.backgroundColor = colors.background
      host.style.color = colors.text
      root.render(
        <NativeThemeProvider theme={theme} toastInsets={{ top: 42, bottom: 20 }}>
          <header className="native-screen-heading">{title.split(' ')[0]}</header>
          <div className="native-demo-content">
            <Demo />
          </div>
        </NativeThemeProvider>
      )
    },
    unmount: () => root.unmount()
  }
}
