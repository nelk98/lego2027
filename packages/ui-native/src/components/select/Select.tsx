import { View } from 'react-native'
import { AnchoredPopup, type PopoverProps } from '../popover/Popover.tsx'
import { Row, useValue } from '../popover/controls.tsx'

export interface SelectOption {
  value: string
  label: string
  description?: string
  disabled?: boolean
}
interface BaseProps extends Omit<PopoverProps, 'children'> {
  options: readonly SelectOption[]
}
export type SelectProps = BaseProps &
  (
    | { multiple?: false; value?: string; defaultValue?: string; onValueChange?: (value: string) => void }
    | {
        multiple: true
        value?: readonly string[]
        defaultValue?: readonly string[]
        onValueChange?: (values: readonly string[]) => void
      }
  )

/** 单选后关闭，多选保持展开；value 中的标识须与 options 对应。 */
export function Select(props: SelectProps) {
  const { options, open, defaultOpen = false, onOpenChange, label, disabled } = props
  const [visible, setVisible] = useValue(open, defaultOpen, onOpenChange)
  const [value, setValue] = useValue<string | readonly string[] | undefined>(props.value, props.defaultValue, next => {
    if (props.multiple && Array.isArray(next)) props.onValueChange?.(next)
    if (!props.multiple && typeof next === 'string') props.onValueChange?.(next)
  })
  const keys = typeof value === 'string' ? [value] : (value ?? [])
  const names = options.filter(option => keys.includes(option.value)).map(option => option.label)
  return (
    <AnchoredPopup
      appearance="select"
      width={props.width}
      placement={props.placement}
      contentContainerStyle={props.contentContainerStyle}
      triggerText={names.length ? names.join('、') : label}
      placeholder={!names.length}
      label={names.length ? label + ' · ' + names.join('、') : label}
      disabled={disabled}
      open={visible}
      onOpenChange={setVisible}
    >
      <View accessibilityRole={props.multiple ? 'list' : 'radiogroup'}>
        {options.map(option => {
          const checked = keys.includes(option.value)
          return (
            <Row
              key={option.value}
              label={option.label}
              style={{ paddingHorizontal: 8, paddingVertical: 12 }}
              detail={option.description}
              role={props.multiple ? 'checkbox' : 'radio'}
              state={{ checked, disabled: option.disabled }}
              indicator={checked ? '✓' : undefined}
              onPress={() => {
                if (props.multiple)
                  setValue(checked ? keys.filter(key => key !== option.value) : [...keys, option.value])
                else {
                  setValue(option.value)
                  setVisible(false)
                }
              }}
            />
          )
        })}
      </View>
    </AnchoredPopup>
  )
}
