import { Pressable, StyleSheet, type PressableProps } from 'react-native'
import type { ReactNode } from 'react'
import { Text } from '../text/Text.tsx'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
export interface ChipProps extends Omit<PressableProps, 'children'> {
  children?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  variant?: 'primary' | 'secondary' | 'tertiary' | 'soft'
  color?: 'accent' | 'default' | 'success' | 'warning' | 'danger'
}
export function Chip({
  size = 'md',
  color = 'accent',
  variant = 'primary',
  children,
  onPress,
  onLongPress,
  disabled,
  style,
  accessibilityState,
  ...props
}: ChipProps) {
  const c = useNativeColors()
  const ink = color === 'default' ? c.text : color === 'accent' ? c.accentInk : c[color]
  const actionable = Boolean(onPress || onLongPress)
  const solid = variant === 'primary'
  const primaryFills = {
    accent: c.accent,
    default: c.defaultFill,
    success: c.successFill,
    warning: c.warningFill,
    danger: c.dangerFill
  }
  const primaryLabels = {
    accent: c.onAccent,
    default: c.text,
    success: c.onSuccess,
    warning: c.onWarning,
    danger: c.onDanger
  }
  const fill = solid
    ? primaryFills[color]
    : variant === 'tertiary'
      ? 'transparent'
      : variant === 'soft' && color !== 'default'
        ? primaryFills[color] + '26'
        : c.defaultFill
  const content =
    typeof children === 'string' || typeof children === 'number' ? (
      <Text
        type={size === 'lg' ? 'body' : 'body-sm'}
        weight="medium"
        style={{
          color: solid ? primaryLabels[color] : ink,
          fontSize: { sm: 12, md: 14, lg: 16 }[size],
          lineHeight: { sm: 16, md: 20, lg: 24 }[size]
        }}
      >
        {children}
      </Text>
    ) : (
      children
    )
  return (
    <Pressable
      accessibilityRole={actionable ? 'button' : 'text'}
      {...props}
      disabled={disabled || !actionable}
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityState={{ ...accessibilityState, disabled: disabled ?? undefined }}
      style={s => [
        styles.chip,
        {
          paddingHorizontal: { sm: 8, md: 12, lg: 16 }[size],
          paddingVertical: { sm: 2, md: 4, lg: 6 }[size],
          borderRadius: { sm: 12, md: 16, lg: 24 }[size],
          backgroundColor: fill,

          opacity: disabled ? 0.45 : s.pressed ? 0.75 : 1
        },
        typeof style === 'function' ? style(s) : style
      ]}
    >
      {content}
    </Pressable>
  )
}
const styles = StyleSheet.create({
  chip: {
    overflow: 'hidden',
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'center',

    flexDirection: 'row',
    gap: 4
  }
})
