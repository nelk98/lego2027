import { View, StyleSheet, type ViewProps } from 'react-native'
import type { NativeThemeColors } from '@lego/styles/native'
type BackgroundToken =
  | keyof NativeThemeColors
  | 'defaultFill'
  | 'overlay'
  | 'surfaceSecondary'
  | 'surfaceTertiary'
  | 'field'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
export interface ThemeBackgroundProps extends ViewProps {
  /** 使用当前主题的语义色填充父容器。 */
  fallbackColor?: BackgroundToken
}
export function ThemeBackground({ fallbackColor = 'background', style, ...props }: ThemeBackgroundProps) {
  const c = useNativeColors()
  return (
    <View
      pointerEvents="none"
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
      {...props}
      style={[StyleSheet.absoluteFill, { backgroundColor: c[fallbackColor] }, style]}
    />
  )
}
