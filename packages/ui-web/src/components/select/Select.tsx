import { Select as HeroSelect } from '@heroui/react/select'
import { ListBox } from '@heroui/react/list-box'
import { ListBoxItem } from '@heroui/react/list-box-item'
import { useControlConfig, useFieldVariant } from '../config-provider/context.ts'

/** value 用作选中值与列表 key，在同一组选项中须唯一。 */
export interface ChoiceOption {
  label: string
  value: string
  disabled?: boolean
}

export interface ChoiceProps {
  disabled?: boolean
  label: string
  options: readonly ChoiceOption[]
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  name?: string
}

export type SelectProps = ChoiceProps

/** 用字符串值标识选项，所有弹层、键盘和焦点处理交给 HeroUI。 */
export function Select({ label, options, value, defaultValue, onChange, name, ...overrides }: SelectProps) {
  const variant = useFieldVariant()
  const { disabled } = useControlConfig(overrides)
  return (
    <HeroSelect
      variant={variant}
      aria-label={label}
      name={name}
      value={value}
      defaultValue={defaultValue}
      onChange={key => {
        if (key !== null) onChange?.(String(key))
      }}
      isDisabled={disabled}
    >
      <HeroSelect.Trigger>
        <HeroSelect.Value />
        <HeroSelect.Indicator />
      </HeroSelect.Trigger>
      <HeroSelect.Popover>
        <ListBox>
          {options.map(option => (
            <ListBoxItem key={option.value} id={option.value} textValue={option.label} isDisabled={option.disabled}>
              {option.label}
              <ListBoxItem.Indicator />
            </ListBoxItem>
          ))}
        </ListBox>
      </HeroSelect.Popover>
    </HeroSelect>
  )
}
