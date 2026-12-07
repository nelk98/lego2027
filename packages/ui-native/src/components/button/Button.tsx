import { Children, type ReactNode } from 'react'
import { StyleSheet, ActivityIndicator } from 'react-native'
import { FeedbackHost, type PressableFeedbackProps } from '../pressable-feedback/PressableFeedback.tsx'
import { Text } from '../text/Text.tsx'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
export interface ButtonProps extends Omit<PressableFeedbackProps, 'children'> {
  children?: ReactNode
  variant?: 'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost' | 'danger' | 'danger-soft'
  size?: 'sm' | 'md' | 'lg'
  isIconOnly?: boolean
  /** 加载期间忽略触按，同时向读屏器报告忙碌状态。 */
  isLoading?: boolean
}
export function Button({
  variant = 'primary',
  size = 'md',
  isIconOnly,
  isLoading,
  isDisabled,
  style,
  children,
  accessibilityState,
  ...props
}: ButtonProps) {
  const c = useNativeColors()
  const fill = {
    primary: c.accent,
    secondary: c.defaultFill,
    tertiary: c.defaultFill,
    outline: 'transparent',
    ghost: 'transparent',
    danger: c.dangerFill,
    'danger-soft': c.dangerFill + '26'
  }
  const ink = {
    primary: c.onAccent,
    secondary: c.accentSoftForeground,
    tertiary: c.text,
    outline: c.text,
    ghost: c.text,
    danger: c.onDanger,
    'danger-soft': c.danger
  }
  // JSX 插值会把一个标签拆成多个子节点，连续文字仍应共用同一份字色与字号。
  const parts = Children.toArray(children)
  const isLabel = (part: ReactNode) => typeof part === 'string' || typeof part === 'number'
  const content = parts.length && parts.every(isLabel) ? [parts.join('')] : parts
  const height = { sm: 40, md: 48, lg: 56 }[size]
  return (
    <FeedbackHost
      buttonOverlay={
        {
          primary: c.onAccent + '1a',
          secondary: c.text + '0a',
          tertiary: c.text + '0a',
          outline: c.defaultFill + '4d',
          ghost: c.defaultFill + '4d',
          danger: c.onDanger + '1a',
          'danger-soft': c.dangerFill + '0f'
        }[variant]
      }
      {...props}
      isDisabled={isDisabled || isLoading}
      accessibilityState={{ ...accessibilityState, busy: isLoading ?? accessibilityState?.busy }}
      style={state => [
        styles.button,
        {
          minHeight: height,
          borderRadius: size === 'lg' ? 32 : 24,
          gap: { sm: 6, md: 8, lg: 10 }[size],
          minWidth: isIconOnly ? height : undefined,
          paddingHorizontal: isIconOnly ? 0 : { sm: 14, md: 16, lg: 20 }[size],
          backgroundColor: fill[variant],
          borderWidth: variant === 'outline' ? 1 : 0,
          borderColor: c.border
        },
        typeof style === 'function' ? style(state) : style
      ]}
    >
      {isLoading ? <ActivityIndicator color={ink[variant]} /> : null}
      {Children.map(content, part =>
        isLabel(part) ? (
          <Text
            weight="medium"
            type={size === 'sm' ? 'body-sm' : 'body'}
            style={{
              color: ink[variant],
              fontSize: { sm: 14, md: 16, lg: 18 }[size],
              lineHeight: { sm: 20, md: 24, lg: 28 }[size]
            }}
          >
            {part}
          </Text>
        ) : (
          part
        )
      )}
    </FeedbackHost>
  )
}
const styles = StyleSheet.create({
  button: { borderCurve: 'continuous', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }
})
