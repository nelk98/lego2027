import { CloseButton as NativeClose } from 'heroui-native/close-button'
import { useButtonProps, type ButtonProps } from '../button/Button.tsx'
export interface CloseButtonProps extends ButtonProps {}
export function CloseButton({ accessibilityLabel = '关闭', ...props }: CloseButtonProps) {
  const button = useButtonProps({ variant: 'tertiary', ...props })
  return (
    <NativeClose accessibilityLabel={accessibilityLabel} {...button.props}>
      {props.children != null || props.isLoading ? button.children : undefined}
    </NativeClose>
  )
}
