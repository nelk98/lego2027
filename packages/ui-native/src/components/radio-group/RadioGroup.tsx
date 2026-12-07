import { Fragment } from 'react'
import { RadioGroup as NativeRadioGroup } from 'heroui-native/radio-group'
import { Radio as NativeRadio } from 'heroui-native/radio'
import { Label } from 'heroui-native/label'
import { Description } from 'heroui-native/description'
import { Separator } from 'heroui-native/separator'
import { View, type ViewProps } from 'react-native'
import type { RadioProps } from '../radio/Radio.tsx'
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
    <NativeRadioGroup
      {...props}
      value={current}
      isDisabled={disabled}
      variant={indicatorVariant}
      onValueChange={next => {
        if (next !== current) change(next)
      }}
      style={[orientation === 'horizontal' && { flexDirection: 'row', flexWrap: 'wrap' }, style]}
    >
      {options.map((option, index) => (
        <Fragment key={option.value}>
          {showDividers && index > 0 && (
            <Separator orientation={orientation === 'horizontal' ? 'vertical' : 'horizontal'} />
          )}
          <NativeRadioGroup.Item
            value={option.value}
            isDisabled={disabled || option.disabled}
            accessibilityLabel={option.label}
            accessibilityHint={option.description}
          >
            <View style={{ flex: 1 }}>
              <Label>{option.label}</Label>
              {!!option.description && <Description>{option.description}</Description>}
            </View>
            <NativeRadio variant={indicatorVariant} />
          </NativeRadioGroup.Item>
        </Fragment>
      ))}
    </NativeRadioGroup>
  )
}
