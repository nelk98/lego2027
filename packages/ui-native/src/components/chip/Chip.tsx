import { Chip as NativeChip } from 'heroui-native/chip'
import { Children, type ReactNode } from 'react'
import type { PressableProps } from 'react-native'
import { usePressProps } from '../pressable-feedback/usePressProps.ts'
export interface ChipProps extends Omit<PressableProps, 'children'> {
  children?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  variant?: 'primary' | 'secondary' | 'tertiary' | 'soft'
  color?: 'accent' | 'default' | 'success' | 'warning' | 'danger'
}
export function Chip({ children, disabled, accessibilityState, ...props }: ChipProps) {
  const actionable = Boolean(props.onPress || props.onLongPress)
  const pressed = usePressProps({ ...props, disabled: disabled || !actionable })
  const parts = Children.toArray(children)
  const isText = (node: ReactNode) => typeof node === 'string' || typeof node === 'number'
  const label = parts.every(isText)
    ? parts.join('')
    : Children.map(parts, node => (isText(node) ? <NativeChip.Label>{node}</NativeChip.Label> : node))
  return (
    <NativeChip
      accessibilityRole={actionable ? 'button' : 'text'}
      {...props}
      {...pressed.props}
      disabled={disabled || !actionable}
      accessibilityState={{ ...accessibilityState, disabled: disabled ?? undefined }}
    >
      {label}
    </NativeChip>
  )
}
