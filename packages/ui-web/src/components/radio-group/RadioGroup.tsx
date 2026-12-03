import { Radio } from '@heroui/react/radio'
import { RadioGroup as HeroRadioGroup } from '@heroui/react/radio-group'
import { Label } from '@heroui/react/label'
import type { ChoiceProps } from '../select/Select.tsx'
import { useControlConfig, useFieldVariant } from '../config-provider/context.ts'

export type RadioGroupProps = ChoiceProps

export function RadioGroup({ label, options, value, defaultValue, onChange, name, ...overrides }: RadioGroupProps) {
  const variant = useFieldVariant()
  const { disabled } = useControlConfig(overrides)
  return (
    <HeroRadioGroup
      variant={variant}
      aria-label={label}
      orientation="horizontal"
      name={name}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      isDisabled={disabled}
    >
      {options.map(option => (
        <Radio key={option.value} value={option.value} isDisabled={option.disabled}>
          <Radio.Content>
            <Radio.Control>
              <Radio.Indicator />
            </Radio.Control>
            <Label>{option.label}</Label>
          </Radio.Content>
        </Radio>
      ))}
    </HeroRadioGroup>
  )
}
