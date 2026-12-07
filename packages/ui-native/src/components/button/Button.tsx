import { useThemeColor } from 'heroui-native/hooks'
import { Button as NativeButton } from 'heroui-native/button'
import { Children, type ReactNode } from 'react'
import { feedbackOptions, type PressableFeedbackProps } from '../pressable-feedback/PressableFeedback.tsx'
import { usePressProps } from '../pressable-feedback/usePressProps.ts'
import { Spinner } from '../spinner/Spinner.tsx'
export interface ButtonProps extends Omit<PressableFeedbackProps, 'children'> {
  children?: ReactNode
  variant?: 'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost' | 'danger' | 'danger-soft'
  size?: 'sm' | 'md' | 'lg'
  isIconOnly?: boolean
  /** 加载时保留标签并禁用重复触按。 */
  isLoading?: boolean
}
function LoadingIndicator({ variant = 'primary' }: Pick<ButtonProps, 'variant'>) {
  const tone = {
    primary: 'accent-foreground',
    secondary: 'accent-soft-foreground',
    tertiary: 'foreground',
    outline: 'foreground',
    ghost: 'foreground',
    danger: 'danger-foreground',
    'danger-soft': 'danger-soft-foreground'
  } as const
  const color = useThemeColor(tone[variant])
  return <Spinner size="sm" color={color} />
}
export function useButtonProps({
  isLoading,
  isDisabled,
  disabled,
  pressedScale,
  feedbackVariant,
  accessibilityState,
  children,
  ...props
}: ButtonProps) {
  const inactive = Boolean(isLoading || isDisabled || disabled)
  const press = usePressProps({ ...props, disabled: inactive })
  const parts = Children.toArray(children)
  const isText = (part: ReactNode) => typeof part === 'string' || typeof part === 'number'
  const content = parts.every(isText)
    ? parts.join('')
    : Children.map(parts, part => (isText(part) ? <NativeButton.Label>{part}</NativeButton.Label> : part))
  return {
    props: {
      ...props,
      ...press.props,
      isDisabled: inactive,
      accessibilityState: { ...accessibilityState, disabled: inactive, busy: isLoading ?? accessibilityState?.busy },
      ...feedbackOptions(feedbackVariant, pressedScale)
    },
    children: isLoading ? (
      <>
        <LoadingIndicator variant={props.variant} />
        {typeof content === 'string' ? <NativeButton.Label>{content}</NativeButton.Label> : content}
      </>
    ) : (
      content
    )
  }
}
export function Button(props: ButtonProps) {
  const button = useButtonProps(props)
  return <NativeButton {...button.props}>{button.children}</NativeButton>
}
