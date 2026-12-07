import { useState, type ComponentProps } from 'react'
import { View, ScrollView } from 'react-native'
import { Select as Hero, useSelect } from 'heroui-native/select'
import type { PopoverProps } from '../popover/Popover.tsx'
import { usePopoverContentRef } from '../popover/usePopoverContentRef.ts'

function Content(props: ComponentProps<typeof Hero.Content>) {
  const ref = usePopoverContentRef(useSelect())
  return <Hero.Content {...props} ref={ref} />
}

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

export function Select(props: SelectProps) {
  const {
    label,
    options,
    open,
    defaultOpen,
    disabled,
    onOpenChange,
    width = 'trigger',
    placement = 'bottom',
    contentContainerStyle
  } = props
  const [local, setLocal] = useState(props.defaultValue)
  const value = props.value ?? local
  const keys = typeof value === 'string' ? [value] : (value ?? [])
  const optionFor = (key: string) => options.find(option => option.value === key) ?? { value: key, label: key }
  const selected = keys.map(optionFor)
  const name = selected.length ? label + ' · ' + selected.map(item => item.label).join('、') : label
  const popup = (
    <>
      <Hero.Trigger accessibilityLabel={name} isDisabled={disabled}>
        <Hero.Value placeholder={label} />
        <Hero.TriggerIndicator />
      </Hero.Trigger>
      <Hero.Portal>
        <Hero.Overlay />
        <Content presentation="popover" placement={placement} align="center" width={width}>
          <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={contentContainerStyle}>
            {options.map(item => (
              <Hero.Item
                key={item.value}
                value={item.value}
                label={item.label}
                disabled={item.disabled}
                closeOnPress={!props.multiple}
              >
                <View style={{ flex: 1 }}>
                  <Hero.ItemLabel />
                  {item.description && <Hero.ItemDescription>{item.description}</Hero.ItemDescription>}
                </View>
                <Hero.ItemIndicator />
              </Hero.Item>
            ))}
          </ScrollView>
        </Content>
      </Hero.Portal>
    </>
  )
  const root = { isOpen: open, isDefaultOpen: defaultOpen, isDisabled: disabled, onOpenChange }
  if (props.multiple)
    return (
      <Hero
        {...root}
        selectionMode="multiple"
        value={selected}
        onValueChange={records => {
          const next = records.flatMap(record => (record ? [record.value] : []))
          if (props.value === undefined) setLocal(next)
          props.onValueChange?.(next)
        }}
      >
        {popup}
      </Hero>
    )
  return (
    <Hero
      {...root}
      selectionMode="single"
      value={selected[0]}
      onValueChange={record => {
        if (!record) return
        if (props.value === undefined) setLocal(record.value)
        props.onValueChange?.(record.value)
      }}
    >
      {popup}
    </Hero>
  )
}
