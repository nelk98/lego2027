import {
  ThemeBackground as NativeBackground,
  type ThemeBackgroundProps as NativeBackgroundProps
} from 'heroui-native/theme-background'
import { useThemeColor } from 'heroui-native/hooks'
import { StyleSheet, type ViewProps } from 'react-native'
import type { NativeThemeColors } from '@lego/styles/native'
type BackgroundToken =
  | keyof NativeThemeColors
  | 'defaultFill'
  | 'overlay'
  | 'surfaceSecondary'
  | 'surfaceTertiary'
  | 'field'
const tokens = {
  background: 'background',
  surface: 'surface',
  text: 'foreground',
  muted: 'muted',
  border: 'border',
  accent: 'accent',
  accentInk: 'accent-soft-foreground',
  accentHover: 'accent-hover',
  onAccent: 'accent-foreground',
  success: 'success-soft-foreground',
  warning: 'warning-soft-foreground',
  danger: 'danger-soft-foreground',
  dangerFill: 'danger',
  onDanger: 'danger-foreground',
  defaultFill: 'default',
  overlay: 'overlay',
  surfaceSecondary: 'surface-secondary',
  surfaceTertiary: 'surface-tertiary',
  field: 'field'
} as const satisfies Record<BackgroundToken, NonNullable<NativeBackgroundProps['fallbackColor']>>
export function backgroundToken(color: BackgroundToken) {
  return tokens[color]
}
export interface ThemeBackgroundProps extends ViewProps {
  /** 使用当前主题的语义色填充父容器。 */
  fallbackColor?: BackgroundToken
}
export function ThemeBackground({ fallbackColor = 'background', style, ...props }: ThemeBackgroundProps) {
  const token = backgroundToken(fallbackColor)
  const color = useThemeColor(token)
  return (
    <NativeBackground
      fallbackColor={token}
      pointerEvents="none"
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
      {...props}
      style={[StyleSheet.absoluteFill, { backgroundColor: color }, style]}
    />
  )
}
