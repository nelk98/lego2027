import { StyleSheet, Text, type TextProps } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'

import { FadingFieldText } from '../field-error/FadingFieldText.tsx'

export interface DescriptionProps extends TextProps {
  invalid?: boolean
  hideOnInvalid?: boolean
}
export function Description({ invalid, hideOnInvalid, style, ...props }: DescriptionProps) {
  const colors = useNativeColors()
  if (hideOnInvalid)
    return (
      <FadingFieldText
        {...props}
        visible={!invalid}
        exitDuration={150}
        style={[styles.text, { color: colors.muted }, style]}
      />
    )
  return <Text {...props} style={[styles.text, { color: invalid ? colors.danger : colors.muted }, style]} />
}
const styles = StyleSheet.create({ text: { fontSize: 14, lineHeight: 20 } })
