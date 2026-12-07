import { useRef } from 'react'
import { StyleSheet, View, type TextInput } from 'react-native'
import { Description } from '../description/Description.tsx'
import { FieldError } from '../field-error/FieldError.tsx'
import { Input, type InputProps } from '../input/Input.tsx'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
import { Label } from '../label/Label.tsx'

export interface TextFieldProps extends Omit<InputProps, 'ref'> {
  label: string
  required?: boolean
  description?: string
  /** 提供错误文案时默认进入无效状态，invalid 可显式覆盖。 */
  error?: string
}
export function TextField({ label, required, description, error, invalid = !!error, ...props }: TextFieldProps) {
  const colors = useNativeColors()
  const input = useRef<TextInput>(null)
  return (
    <View style={styles.field}>
      <Label
        style={[styles.inset, invalid && { color: colors.danger }, props.disabled && styles.disabled]}
        required={required}
        onPress={props.disabled || props.editable === false ? undefined : () => input.current?.focus()}
      >
        {label}
      </Label>
      <Input
        ref={input}
        accessibilityLabel={required ? label + '（必填）' : label}
        accessibilityHint={invalid && error ? error : description}
        {...props}
        invalid={invalid}
      />
      {!!description && (
        <Description
          style={[styles.inset, props.disabled && styles.disabled]}
          hideOnInvalid={!!error}
          invalid={invalid}
        >
          {description}
        </Description>
      )}
      <FieldError style={styles.inset} invalid={!!error && invalid}>
        {error}
      </FieldError>
    </View>
  )
}
const styles = StyleSheet.create({ field: { gap: 6 }, inset: { paddingHorizontal: 6 }, disabled: { opacity: 0.5 } })
