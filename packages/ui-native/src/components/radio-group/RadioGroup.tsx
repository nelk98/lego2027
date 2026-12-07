import { Fragment } from 'react'
import { Separator } from '../separator/Separator.tsx'
import { StyleSheet, View, type ViewProps } from 'react-native'
import { Radio, type RadioProps } from '../radio/Radio.tsx'
import { useFieldValue } from '../text-field/useFieldValue.ts'

export interface RadioGroupOption {
  value: string
  label: string
  description?: string
  disabled?: boolean
}
export interface RadioGroupProps extends Omit<ViewProps, 'children'> {
  /** 选项值应在组内唯一。 */
  options: readonly RadioGroupOption[]
  indicatorVariant?: RadioProps['indicatorVariant']
  value?: string
  defaultValue?: string
  disabled?: boolean
  /** 在相邻选项间显示分隔线。 */
  showDividers?: boolean
  orientation?: 'horizontal' | 'vertical'
  onValueChange?: (value: string) => void
}
export function RadioGroup({
  options,
  value,
  defaultValue,
  disabled,
  onValueChange,
  orientation = 'vertical',
  showDividers = false,
  indicatorVariant,
  style,
  ...props
}: RadioGroupProps) {
  const [current, change] = useFieldValue<string | undefined>(value, defaultValue, next => {
    if (next !== undefined) onValueChange?.(next)
  })
  return (
    <View
      {...props}
      accessibilityRole="radiogroup"
      style={[styles.group, orientation === 'horizontal' && styles.horizontal, style]}
    >
      {options.map((option, index) => (
        <Fragment key={option.value}>
          {showDividers && index > 0 && (
            <Separator orientation={orientation === 'horizontal' ? 'vertical' : 'horizontal'} />
          )}
          <Radio
            indicatorVariant={indicatorVariant}
            label={option.label}
            description={option.description}
            disabled={disabled || option.disabled}
            selected={option.value === current}
            onSelectedChange={() => change(option.value)}
          />
        </Fragment>
      ))}
    </View>
  )
}
const styles = StyleSheet.create({
  group: { gap: 12 },
  horizontal: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 }
})
