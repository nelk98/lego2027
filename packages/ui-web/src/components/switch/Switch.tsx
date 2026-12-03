import { Switch as HeroSwitch } from '@heroui/react/switch'
import { Label } from '@heroui/react/label'
import type { ToggleProps } from '../checkbox/Checkbox.tsx'
import { heroSize, useControlConfig, type ControlSize } from '../config-provider/context.ts'

export interface SwitchProps extends ToggleProps {
  size?: ControlSize
}

export function Switch({ label, checked, defaultChecked, onChange, name, ...overrides }: SwitchProps) {
  const { disabled, size } = useControlConfig(overrides)
  return (
    <HeroSwitch
      name={name}
      size={heroSize[size]}
      isSelected={checked}
      defaultSelected={defaultChecked}
      isDisabled={disabled}
      onChange={onChange}
    >
      <HeroSwitch.Content>
        <HeroSwitch.Control>
          <HeroSwitch.Thumb />
        </HeroSwitch.Control>
        <Label>{label}</Label>
      </HeroSwitch.Content>
    </HeroSwitch>
  )
}
