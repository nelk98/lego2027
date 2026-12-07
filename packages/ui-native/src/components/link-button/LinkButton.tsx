import { Platform } from 'react-native'
import { Button, type ButtonProps } from '../button/Button.tsx'
type WebKeyEvent = {
  key: string
  repeat: boolean
  defaultPrevented: boolean
  preventDefault(): void
  currentTarget: { tagName: string; click(): void }
}
export interface LinkButtonProps extends Omit<ButtonProps, 'variant'> {}
export function LinkButton({ style, ...props }: LinkButtonProps) {
  // RN Web 在没有 href 的 link 角色上不会派发键盘 click，交由现有 onPress 统一处理。
  const browserKeys =
    Platform.OS === 'web'
      ? {
          onKeyDown(event: WebKeyEvent) {
            const host = event.currentTarget
            if (
              event.key === 'Enter' &&
              !event.repeat &&
              !event.defaultPrevented &&
              host.tagName === 'DIV' &&
              !props.disabled &&
              !props.isDisabled &&
              !props.isLoading
            ) {
              event.preventDefault()
              host.click()
            }
          }
        }
      : {}
  return (
    <Button
      accessibilityRole="link"
      variant="ghost"
      feedbackVariant="scale"
      {...browserKeys}
      {...props}
      style={state => [
        { minHeight: 0, height: 'auto', paddingHorizontal: 0, paddingVertical: 0 },
        typeof style === 'function' ? style(state) : style
      ]}
    />
  )
}
