import { StyleSheet } from 'react-native'
import { Input, type InputProps } from '../input/Input.tsx'
export type TextAreaProps = Omit<InputProps, 'multiline'>
export function TextArea({ style, ...props }: TextAreaProps) {
  return <Input textAlignVertical="top" {...props} multiline style={[styles.input, style]} />
}
const styles = StyleSheet.create({ input: { height: 128, paddingVertical: 8 } })
