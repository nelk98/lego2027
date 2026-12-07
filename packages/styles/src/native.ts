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
  success: string
  warning: string
  danger: string
  dangerFill: string
  onDanger: string
  onAccent: string
}

export function getNativeTheme(theme: Theme): NativeThemeColors {
  const [background, surface, text, muted, border] = base[theme.mode]
  const [accent, accentInk, accentHover, onAccent] = highlight[theme.mode][theme.accent]
  const { green, amber, red } = highlight[theme.mode]
  const [dangerFill, danger, , onDanger] = red
  return {
    success: green[1],
    warning: amber[1],
    danger,
    dangerFill,
    onDanger,
    background,
    surface,
    text,
    muted,
    border,
    accent,
    accentInk,
    accentHover,
    onAccent
  }
}

/** Native 组件主题。表面、浮层、分隔线和字段沿用 HeroUI Native 1.0.11 的语义；
 * 非默认强调色取自宿主选中的 Lego 色板。 */
export function getNativeComponentTheme(theme: Theme) {
  const palette = getNativeTheme(theme)
  const dark = theme.mode === 'dark'
  const surface = dark ? '#18181b' : '#ffffff'
  const text = dark ? '#fcfcfc' : '#18181b'
  const accent = theme.accent === 'blue' ? '#0485f7' : palette.accent
  const fieldShadow = dark ? 'none' : '0 2px 4px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06), 0 0 1px rgba(0,0,0,0.06)'
  const accentSoftForeground = theme.accent === 'blue' ? (dark ? '#509ffa' : '#1a6ec6') : palette.accentInk
  return {
    ...palette,
    background: dark ? '#060607' : '#f5f5f5',
    surface,
    text,
    muted: dark ? '#9f9fa9' : '#71717a',
    border: dark ? '#28282c' : '#dddee1',
    accent,
    accentInk: accentSoftForeground,
    onAccent: theme.accent === 'blue' ? '#fcfcfc' : palette.onAccent,
    accentSoft: accent + '26',
    accentSoftForeground,
    danger: dark ? '#e76964' : '#cc3738',
    dangerFill: dark ? '#db3b3e' : '#ff383c',
    onDanger: '#fcfcfc',
    success: dark ? '#7ada93' : '#2a8f4e',
    successFill: '#17c964',
    onSuccess: '#18181b',
    warning: dark ? '#fad094' : '#a0702e',
    warningFill: dark ? '#f7b750' : '#f5a524',
    onWarning: '#18181b',
    surfaceSecondary: dark ? '#232325' : '#efeff0',
    surfaceTertiary: dark ? '#262728' : '#eaeaeb',
    separator: dark ? '#47474b' : '#aaaaad',
    defaultFill: dark ? '#27272a' : '#ebebec',
    field: surface,
    segment: dark ? '#46464c' : '#ffffff',
    overlay: surface,
    backdrop: '#00000033',
    fieldShadow,
    surfaceShadow: fieldShadow,
    overlayShadow: dark
      ? 'inset 0 0 1px rgba(255,255,255,0.2)'
      : '0 2px 8px rgba(0,0,0,0.02), 0 -6px 12px rgba(0,0,0,0.01), 0 14px 28px rgba(0,0,0,0.03)'
  }
}
