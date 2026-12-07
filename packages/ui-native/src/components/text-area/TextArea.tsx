import { TextArea as NativeTextArea } from 'heroui-native/text-area'
import { nativeInputProps, type InputProps } from '../input/Input.tsx'

export type TextAreaProps = Omit<InputProps, 'multiline'>
export function TextArea(props: TextAreaProps) {
  return <NativeTextArea {...nativeInputProps(props)} multiline />
}
