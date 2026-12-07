import { useState } from 'react'
import { useReducedMotion } from '../../motion/useReducedMotion.ts'
import { CheckboxIndicator } from '../checkbox/CheckboxIndicator.tsx'
import { RadioIndicator } from '../radio/RadioIndicator.tsx'
import { useIndicatorMotion } from './useIndicatorMotion.ts'
import { Animated, Pressable, StyleSheet, View, type ViewProps } from 'react-native'
import { Label } from '../label/Label.tsx'
import { SwitchIndicator } from '../switch/SwitchIndicator.tsx'
import { Description } from '../description/Description.tsx'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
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
  const colors = useNativeColors()
  const [checked, change] = useFieldValue(selected, defaultSelected, onSelectedChange)
  const reduced = useReducedMotion()
  const [pressed, setPressed] = useState(false)
  const scale = useIndicatorMotion(pressed && !disabled && !reduced && variant !== 'radio' ? 0.96 : 1, reduced, 150)
  const toggle = () => {
    if (!disabled && (variant !== 'radio' || !checked)) change(variant === 'radio' || !checked)
  }
  const indicator =
    variant === 'switch' ? (
      <SwitchIndicator checked={checked} reduced={reduced} />
    ) : (
      <View
        style={[
          styles.indicator,
          {
            boxShadow: indicatorVariant === 'primary' ? colors.fieldShadow : 'none',
            borderRadius: variant === 'radio' ? 12 : 8,
            backgroundColor:
              checked && variant === 'radio'
                ? colors.accent
                : indicatorVariant === 'secondary'
                  ? colors.defaultFill
                  : colors.field
          }
        ]}
      >
        {variant === 'radio' ? (
          <RadioIndicator checked={checked} reduced={reduced} />
        ) : (
          <CheckboxIndicator checked={checked} reduced={reduced} />
        )}
      </View>
    )
  return (
    <Pressable
      {...props}
      accessible
      accessibilityRole={variant}
      accessibilityLabel={props.accessibilityLabel ?? label}
      accessibilityHint={props.accessibilityHint ?? description}
      accessibilityState={{ ...props.accessibilityState, checked, disabled }}
      disabled={disabled}
      onPress={toggle}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={[styles.row, variant === 'checkbox' && styles.checkboxRow, { opacity: disabled ? 0.5 : 1 }, style]}
    >
      {label || description ? (
        <View style={styles.copy}>
          {!!label && <Label>{label}</Label>}
          {!!description && <Description>{description}</Description>}
        </View>
      ) : null}
      <Animated.View
        style={{ transform: [{ scale }] }}
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        {indicator}
      </Animated.View>
    </Pressable>
  )
}
const styles = StyleSheet.create({
  row: { minHeight: 44, alignItems: 'center', flexDirection: 'row', gap: 12 },
  checkboxRow: { flexDirection: 'row-reverse' },
  copy: { flexShrink: 1, flexGrow: 1 },
  indicator: { width: 24, height: 24, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }
})
