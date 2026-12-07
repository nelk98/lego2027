import { PressableFeedback as NativeFeedback } from 'heroui-native/pressable-feedback'
import type { Ref } from 'react'
import type { PressableProps, View } from 'react-native'
import { usePressProps } from './usePressProps.ts'
export interface PressableFeedbackProps extends PressableProps {
  ref?: Ref<View>
  feedbackVariant?: 'scale-highlight' | 'scale-ripple' | 'scale' | 'none'
  /** 按住时的缩放比例；显式设置时不再按宽度折算。 */
  pressedScale?: number
  isDisabled?: boolean
}
export function feedbackOptions(feedbackVariant: PressableFeedbackProps['feedbackVariant'], pressedScale?: number) {
  if (feedbackVariant === 'none') return { feedbackVariant, animation: 'disable-all' } as const
  return {
    feedbackVariant,
    animation: pressedScale === undefined ? undefined : { scale: { value: pressedScale, ignoreScaleCoefficient: true } }
  }
}
function PressableFeedbackRoot({
  feedbackVariant = 'scale-highlight',
  pressedScale,
  isDisabled,
  disabled,
  children,
  accessibilityState,
  ...props
}: PressableFeedbackProps) {
  const inactive = Boolean(disabled || isDisabled)
  const pressed = usePressProps({ ...props, disabled: inactive }, typeof children === 'function')
  return (
    <NativeFeedback
      accessibilityRole="button"
      {...props}
      {...pressed.props}
      isDisabled={inactive}
      accessibilityState={{ ...accessibilityState, disabled: inactive }}
      animation={feedbackOptions(feedbackVariant, pressedScale).animation}
    >
      {feedbackVariant === 'scale-highlight' && <NativeFeedback.Highlight />}
      {feedbackVariant === 'scale-ripple' && <NativeFeedback.Ripple />}
      {typeof children === 'function' ? children(pressed.state) : children}
    </NativeFeedback>
  )
}

/** 内容包含独立操作时，可将 Ripple 插在背景图片与前景按钮之间。 */
export const PressableFeedback: typeof PressableFeedbackRoot & { Ripple: typeof NativeFeedback.Ripple } = Object.assign(
  PressableFeedbackRoot,
  { Ripple: NativeFeedback.Ripple }
)
