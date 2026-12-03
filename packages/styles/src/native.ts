import type { Theme } from '@lego/core/theme'
import { base, highlight } from './native-tokens.ts'

/** 原生宿主可直接传入 StyleSheet 的十六进制颜色，字段与 Web、Taro 的语义变量对应。 */
export interface NativeThemeColors {
  background: string
  surface: string
  text: string
  muted: string
  border: string
  accent: string
  accentInk: string
  accentHover: string
  onAccent: string
}

export function getNativeTheme(theme: Theme): NativeThemeColors {
  const [background, surface, text, muted, border] = base[theme.mode]
  const [accent, accentInk, accentHover, onAccent] = highlight[theme.mode][theme.accent]
  return { background, surface, text, muted, border, accent, accentInk, accentHover, onAccent }
}
