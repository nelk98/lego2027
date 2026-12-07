import { Label as NativeLabel } from 'heroui-native/label'
import type { TextProps } from 'react-native'

export interface LabelProps extends TextProps {
  required?: boolean
}
export function Label({ children, required, onPress, onLongPress, ...props }: LabelProps) {
  return (
    <NativeLabel isRequired={required} onPress={onPress} onLongPress={onLongPress}>
      <NativeLabel.Text {...props}>{children}</NativeLabel.Text>
    </NativeLabel>
  )
}
