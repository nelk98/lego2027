import { ControlField as NativeControlField } from 'heroui-native/control-field'
import { Checkbox as NativeCheckbox } from 'heroui-native/checkbox'
import { Radio as NativeRadio } from 'heroui-native/radio'
import { Switch as NativeSwitch } from 'heroui-native/switch'
import { Label } from 'heroui-native/label'
import { Description } from 'heroui-native/description'
import type { KeyboardEvent } from 'react'
import { Platform, View, type ViewProps } from 'react-native'
import { useFieldValue } from '../text-field/useFieldValue.ts'

export interface ControlFieldProps extends Omit<ViewProps, 'children'> {
  label?: string
  description?: string
  variant?: 'switch' | 'checkbox' | 'radio'
  /** 复选框和单选按钮位于表面容器内时，secondary 使用中性色填充。 */
  indicatorVariant?: 'primary' | 'secondary'
  selected?: boolean
  defaultSelected?: boolean
  disabled?: boolean
  onSelectedChange?: (selected: boolean) => void
}
// 整行提供名称、状态和操作。官方指示器和 Label 内部的 Pressable 仅负责展示。
const fieldChildProps = {
  accessible: false,
  focusable: false,
  tabIndex: -1,
  role: 'none',
  'aria-hidden': true
} as const

export function ControlField({
  label,
  description,
  variant = 'switch',
  indicatorVariant = 'primary',
  selected,
  defaultSelected = false,
  onSelectedChange,
  disabled = false,
  style,
  ...props
}: ControlFieldProps) {
  const [checked, change] = useFieldValue(selected, defaultSelected, onSelectedChange)
  function select(next: boolean) {
    if (!disabled && (variant !== 'radio' || !checked)) change(variant === 'radio' || next)
  }
  // RN Web 的 Pressable 只为 button 角色处理空格，选择控件保留各自的语义。
  const webKeys = Platform.OS === 'web' && {
    onKeyDown(event: KeyboardEvent) {
      if (event.key !== ' ') return
      event.preventDefault()
      if (!event.repeat) select(!checked)
    }
  }
  const indicator = (
    <NativeControlField.Indicator
      variant={variant}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {variant === 'radio' ? (
        <NativeRadio {...fieldChildProps} variant={indicatorVariant} />
      ) : variant === 'checkbox' ? (
        <NativeCheckbox {...fieldChildProps} variant={indicatorVariant} />
      ) : (
        <NativeSwitch {...fieldChildProps} />
      )}
    </NativeControlField.Indicator>
  )
  return (
    <NativeControlField
      {...props}
      {...webKeys}
      aria-checked={checked}
      isSelected={checked}
      isDisabled={disabled}
      onSelectedChange={select}
      accessible
      accessibilityRole={variant}
      accessibilityLabel={props.accessibilityLabel ?? label}
      accessibilityHint={props.accessibilityHint ?? description}
      accessibilityState={{ ...props.accessibilityState, checked, disabled }}
      style={[{ minHeight: 44 }, style]}
    >
      {variant === 'checkbox' && indicator}
      {label || description ? (
        <View style={{ flex: 1 }}>
          {!!label && (
            <Label {...fieldChildProps} pointerEvents="none">
              {label}
            </Label>
          )}
          {!!description && <Description>{description}</Description>}
        </View>
      ) : null}
      {variant !== 'checkbox' && indicator}
    </NativeControlField>
  )
}
