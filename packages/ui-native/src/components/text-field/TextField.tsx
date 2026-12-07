import { TextField as NativeTextField } from 'heroui-native/text-field'
import { useRef } from 'react'
import type { TextInput } from 'react-native'
import { Description } from '../description/Description.tsx'
import { FieldError } from '../field-error/FieldError.tsx'
import { Input, type InputProps } from '../input/Input.tsx'
import { Label } from '../label/Label.tsx'

export interface TextFieldProps extends Omit<InputProps, 'ref'> {
  label: string
  required?: boolean
  description?: string
  /** 提供错误文案时默认进入无效状态，invalid 可显式覆盖。 */
  error?: string
}
export function TextField({ label, required, description, error, invalid = !!error, ...props }: TextFieldProps) {
  const input = useRef<TextInput>(null)
  return (
    <NativeTextField isRequired={required} isDisabled={props.disabled} isInvalid={invalid}>
      <Label
        required={required}
        onPress={props.disabled || props.editable === false ? undefined : () => input.current?.focus()}
      >
        {label}
      </Label>
      <Input
        accessibilityLabel={required ? label + '（必填）' : label}
        accessibilityHint={invalid && error ? error : description}
        {...props}
        ref={input}
        invalid={invalid}
      />
      {!!description && (
        <Description hideOnInvalid={!!error} invalid={invalid}>
          {description}
        </Description>
      )}
      <FieldError invalid={!!error && invalid}>{error}</FieldError>
    </NativeTextField>
  )
}
