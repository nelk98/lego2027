import { StyleSheet, type TextProps } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'

import { FadingFieldText } from './FadingFieldText.tsx'

export interface FieldErrorProps extends TextProps {
  /** 为 true 时显示并向辅助技术播报错误。 */ invalid?: boolean
}
export function FieldError({ invalid = false, style, ...props }: FieldErrorProps) {
  const colors = useNativeColors()
  return (
    <FadingFieldText
      visible={invalid}
      exitDuration={100}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      {...props}
      style={[styles.text, { color: colors.danger }, style]}
    />
  )
}
const styles = StyleSheet.create({ text: { fontSize: 14, lineHeight: 20 } })
