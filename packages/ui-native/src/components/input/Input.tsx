import { Input as NativeInput } from 'heroui-native/input'
import type { Ref } from 'react'
import type { TextInput, TextInputProps } from 'react-native'

export interface InputProps extends TextInputProps {
  ref?: Ref<TextInput>
  disabled?: boolean
  invalid?: boolean
}

/** 多种输入框共用同一套可编辑状态和读屏状态映射。 */
export function nativeInputProps({ disabled, invalid, editable = true, accessibilityState, ...props }: InputProps) {
  return {
    ...props,
    isDisabled: disabled,
    isInvalid: invalid,
    editable: editable && !disabled,
    accessibilityState: { ...accessibilityState, disabled: !!disabled || !editable }
  }
}
export function Input(props: InputProps) {
  return <NativeInput {...nativeInputProps(props)} />
}
