import { View, StyleSheet, type ViewProps } from 'react-native'
import type { ReactNode } from 'react'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
export interface SurfaceProps extends ViewProps {
  variant?: 'default' | 'secondary' | 'tertiary' | 'transparent'
  /** 位于内容后方的自定义背景层。 */
  background?: ReactNode
}
export function Surface({ variant = 'default', background, style, children, ...props }: SurfaceProps) {
  const c = useNativeColors()
  const fills = {
    default: c.surface,
    secondary: c.surfaceSecondary,
    tertiary: c.surfaceTertiary,
    transparent: 'transparent'
  }
  return (
    <View
      {...props}
      style={[
        styles.surface,
        { backgroundColor: fills[variant], boxShadow: variant === 'transparent' ? 'none' : c.surfaceShadow },
        style
      ]}
    >
      {background}
      {children}
    </View>
  )
}
const styles = StyleSheet.create({
  surface: { padding: 16, borderRadius: 24, borderCurve: 'continuous', overflow: 'hidden' }
})
