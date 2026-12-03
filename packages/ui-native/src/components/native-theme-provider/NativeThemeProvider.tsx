import { createContext, useContext, type ReactNode } from 'react'
import { defaultTheme, type Theme } from '@lego/core/theme'
import { getNativeTheme } from '@lego/styles/native'

const NativeColors = createContext(getNativeTheme(defaultTheme))

/** 将共用主题转换为原生控件可直接使用的语义色。可嵌套 Provider 覆盖局部主题。 */
export function NativeThemeProvider({ theme, children }: { theme: Theme; children?: ReactNode }) {
  return <NativeColors.Provider value={getNativeTheme(theme)}>{children}</NativeColors.Provider>
}

export function useNativeColors() {
  return useContext(NativeColors)
}
