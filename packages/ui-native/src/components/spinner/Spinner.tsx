import { Spinner as NativeSpinner } from 'heroui-native/spinner'
import type { ActivityIndicatorProps } from 'react-native'
export interface SpinnerProps extends Omit<ActivityIndicatorProps, 'size' | 'color' | 'animating'> {
  size?: 'sm' | 'md' | 'lg'
  color?: 'default' | 'success' | 'warning' | 'danger' | (string & {})
  isLoading?: boolean
}
export function Spinner({
  isLoading = true,
  accessibilityLabel = '加载中',
  accessibilityState,
  hidesWhenStopped,
  ...props
}: SpinnerProps) {
  return (
    <NativeSpinner
      accessible={isLoading}
      accessibilityElementsHidden={!isLoading}
      importantForAccessibility={isLoading ? 'auto' : 'no-hide-descendants'}
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ ...accessibilityState, busy: isLoading }}
      {...props}
      isLoading={isLoading}
    />
  )
}
