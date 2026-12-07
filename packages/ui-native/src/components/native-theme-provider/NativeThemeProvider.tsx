import { createContext, useContext, type ReactNode } from 'react'
import type { Insets } from 'react-native'
import { ToastViewport } from '../toast/ToastViewport.tsx'
import { defaultTheme, type Theme } from '@lego/core/theme'
import { getNativeComponentTheme } from '@lego/styles/native'

const NativeColors = createContext(getNativeComponentTheme(defaultTheme))

/** 将共用主题转换为原生控件可直接使用的语义色。可嵌套 Provider 覆盖局部主题。 */
export function NativeThemeProvider({
  theme,
  children,
  toastInsets
}: {
  theme: Theme
  children?: ReactNode
  /** 最外层通知视口距离宿主边缘的安全区。宿主已处于安全区域内时可省略。 */
  toastInsets?: Insets
}) {
  return (
    <NativeColors.Provider value={getNativeComponentTheme(theme)}>
      <ToastViewport insets={toastInsets}>{children}</ToastViewport>
    </NativeColors.Provider>
  )
}

export function useNativeColors() {
  return useContext(NativeColors)
}
