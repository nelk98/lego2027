import { LinkButton as NativeLink } from 'heroui-native/link-button'
import { Platform } from 'react-native'
import { useButtonProps, type ButtonProps } from '../button/Button.tsx'
type WebKeyEvent = {
  key: string
  repeat: boolean
  defaultPrevented: boolean
  preventDefault(): void
  currentTarget: { tagName: string; click(): void }
}
export interface LinkButtonProps extends Omit<ButtonProps, 'variant'> {}
export function LinkButton(props: LinkButtonProps) {
  const button = useButtonProps({ ...props, variant: 'ghost' })
  // RN Web 的无 href 链接通过 click 复用宿主的激活回调。
  const browserKeys =
    Platform.OS === 'web'
      ? {
          onKeyDown(event: WebKeyEvent) {
            if (
              event.key === 'Enter' &&
              !event.repeat &&
              !event.defaultPrevented &&
              event.currentTarget.tagName === 'DIV' &&
              !button.props.isDisabled
            ) {
              event.preventDefault()
              event.currentTarget.click()
            }
          }
        }
      : {}
  // LinkButton 运行时将反馈模式原样传给 Button，声明仅列出其默认高亮模式。
  const upstream = button.props as React.ComponentProps<typeof NativeLink>
  return (
    <NativeLink accessibilityRole="link" {...browserKeys} {...upstream}>
      {button.children}
    </NativeLink>
  )
}
