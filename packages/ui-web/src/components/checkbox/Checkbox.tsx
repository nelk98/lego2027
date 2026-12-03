import { Checkbox as HeroCheckbox } from '@heroui/react/checkbox'
import { Label } from '@heroui/react/label'
import { useControlConfig, useFieldVariant } from '../config-provider/context.ts'

/** checked 由父组件控制，defaultChecked 仅在首次渲染时生效。 */
export interface ToggleProps {
  disabled?: boolean
  label: string
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  name?: string
}

export type CheckboxProps = ToggleProps

export function Checkbox({ label, checked, defaultChecked, onChange, name, ...overrides }: CheckboxProps) {
  const variant = useFieldVariant()
  const { disabled } = useControlConfig(overrides)
  return (
    <HeroCheckbox
      variant={variant}
      name={name}
      isSelected={checked}
      defaultSelected={defaultChecked}
      isDisabled={disabled}
      onChange={onChange}
    >
      <HeroCheckbox.Content>
        <HeroCheckbox.Control>
          <HeroCheckbox.Indicator />
        </HeroCheckbox.Control>
        <Label>{label}</Label>
      </HeroCheckbox.Content>
    </HeroCheckbox>
  )
}
