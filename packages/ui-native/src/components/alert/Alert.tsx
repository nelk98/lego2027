import { Alert as NativeAlert } from 'heroui-native/alert'
import type { ReactNode } from 'react'
import type { ViewProps } from 'react-native'
export interface AlertProps extends ViewProps {
  status?: 'default' | 'accent' | 'success' | 'warning' | 'danger'
  title?: string
  description?: string
  /** 传入 null 可隐藏状态图标。 */
  indicator?: ReactNode
}
export function Alert({ title, description, indicator, children, ...props }: AlertProps) {
  return (
    <NativeAlert accessibilityRole="alert" accessibilityLiveRegion="polite" {...props}>
      {indicator !== null && <NativeAlert.Indicator>{indicator}</NativeAlert.Indicator>}
      <NativeAlert.Content>
        {title && <NativeAlert.Title>{title}</NativeAlert.Title>}
        {description && <NativeAlert.Description>{description}</NativeAlert.Description>}
        {children}
      </NativeAlert.Content>
    </NativeAlert>
  )
}
