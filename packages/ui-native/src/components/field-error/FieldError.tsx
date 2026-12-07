import { FieldError as NativeFieldError } from 'heroui-native/field-error'
import type { TextProps } from 'react-native'

export interface FieldErrorProps extends TextProps {
  /** 为 true 时显示并向辅助技术播报错误。 */ invalid?: boolean
}
export function FieldError({
  invalid = false,
  children,
  style,
  accessibilityRole = 'alert',
  accessibilityLiveRegion = 'polite',
  ...props
}: FieldErrorProps) {
  return (
    <NativeFieldError
      isInvalid={invalid}
      accessibilityRole={accessibilityRole}
      accessibilityLiveRegion={accessibilityLiveRegion}
      textProps={{ ...props, style }}
    >
      {children}
    </NativeFieldError>
  )
}
