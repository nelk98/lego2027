import { StyleSheet, Text, type TextProps } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'

export interface LabelProps extends TextProps {
  required?: boolean
}
export function Label({ children, required, style, ...props }: LabelProps) {
  const colors = useNativeColors()
  return (
    <Text {...props} style={[styles.label, { color: colors.text }, style]}>
      {children}
      {required && <Text style={[styles.asterisk, { color: colors.danger }]}> *</Text>}
    </Text>
  )
}
const styles = StyleSheet.create({
  label: { fontSize: 16, lineHeight: 24, fontWeight: '500' },
  asterisk: { fontSize: 18, lineHeight: 24 }
})
