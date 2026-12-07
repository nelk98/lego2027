import type { ReactNode } from 'react'
import { InputGroup as NativeInputGroup } from 'heroui-native/input-group'
import { Typography as Text } from 'heroui-native/text'
import { nativeInputProps, type InputProps } from '../input/Input.tsx'

export interface InputGroupProps extends InputProps {
  prefix?: ReactNode
  suffix?: ReactNode
}
export function InputGroup({ prefix, suffix, ...props }: InputGroupProps) {
  function content(node: ReactNode) {
    return typeof node === 'string' || typeof node === 'number' ? <Text color="muted">{node}</Text> : node
  }
  return (
    <NativeInputGroup isDisabled={props.disabled}>
      {prefix != null && typeof prefix !== 'boolean' && (
        <NativeInputGroup.Prefix>{content(prefix)}</NativeInputGroup.Prefix>
      )}
      <NativeInputGroup.Input {...nativeInputProps(props)} />
      {suffix != null && typeof suffix !== 'boolean' && (
        <NativeInputGroup.Suffix>{content(suffix)}</NativeInputGroup.Suffix>
      )}
    </NativeInputGroup>
  )
}
