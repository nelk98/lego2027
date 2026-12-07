import { View, StyleSheet, type ViewProps } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
export interface SeparatorProps extends ViewProps {
  orientation?: 'horizontal' | 'vertical'
  variant?: 'thin' | 'thick'
  /** 以独立像素指定线宽，优先于 variant。 */
  thickness?: number
}
export function Separator({
  orientation = 'horizontal',
  variant = 'thin',
  thickness,
  style,
  ...props
}: SeparatorProps) {
  const c = useNativeColors()
  const size = Math.max(0, thickness ?? (variant === 'thin' ? StyleSheet.hairlineWidth : 6))
  return (
    <View
      accessible={false}
      {...props}
      style={[
        { alignSelf: 'stretch', backgroundColor: c.separator },
        orientation === 'horizontal' ? { height: size } : { width: size },
        style
      ]}
    />
  )
}
