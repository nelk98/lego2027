import { useState, type Ref } from 'react'
import { StyleSheet, TextInput, type TextInputProps } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'

export interface InputProps extends TextInputProps {
  ref?: Ref<TextInput>
  disabled?: boolean
  invalid?: boolean
}
export function Input({
  ref,
  disabled = false,
  invalid,
  editable = true,
  style,
  onFocus,
  onBlur,
  accessibilityState,
  ...props
}: InputProps) {
  const colors = useNativeColors()
  const [focused, setFocused] = useState(false)
  return (
    <TextInput
      ref={ref}
      placeholderTextColor={colors.muted}
      selectionColor={invalid ? colors.danger : colors.accent}
      underlineColorAndroid="transparent"
      {...props}
      editable={editable && !disabled}
      accessibilityState={{ ...accessibilityState, disabled: disabled || !editable }}
      onFocus={event => {
        setFocused(true)
        onFocus?.(event)
      }}
      onBlur={event => {
        setFocused(false)
        onBlur?.(event)
      }}
      style={[
        styles.input,
        {
          backgroundColor: colors.field,
          color: colors.text,
          outlineStyle: 'solid',
          outlineWidth: invalid || focused ? 1.5 : 0,
          outlineColor: invalid ? colors.danger : colors.accent,
          boxShadow: colors.fieldShadow
        },
        disabled && styles.disabled,
        style
      ]}
    />
  )
}
const styles = StyleSheet.create({
  input: {
    minHeight: 48,
    borderRadius: 14,
    borderCurve: 'continuous',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 0,
    fontSize: 16
  },
  disabled: { opacity: 0.5 }
})
