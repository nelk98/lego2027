import { Description as NativeDescription } from 'heroui-native/description'
import type { TextProps } from 'react-native'

export interface DescriptionProps extends TextProps {
  invalid?: boolean
  hideOnInvalid?: boolean
}
export function Description({ invalid, ...props }: DescriptionProps) {
  return <NativeDescription {...props} isInvalid={invalid} />
}
