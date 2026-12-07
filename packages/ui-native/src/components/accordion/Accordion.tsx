import type { ReactNode } from 'react'
import { Accordion as Hero } from 'heroui-native/accordion'
import { Typography } from 'heroui-native/text'
import { NativeContent } from '../popover/NativeContent.tsx'

export interface AccordionItem {
  key: string
  prefix?: ReactNode
  label: string
  children: ReactNode
  disabled?: boolean
}
export interface AccordionProps {
  items: readonly AccordionItem[]
  /** 默认一次展开一项。允许全部收起。 */
  multiple?: boolean
  expandedKeys?: readonly string[]
  defaultExpandedKeys?: readonly string[]
  onExpandedChange?: (keys: readonly string[]) => void
}

export function Accordion({
  items,
  multiple = false,
  expandedKeys,
  defaultExpandedKeys,
  onExpandedChange
}: AccordionProps) {
  const initial = multiple ? defaultExpandedKeys?.slice() : defaultExpandedKeys?.[0]
  // 官方用 undefined 表示非受控；空数组可明确表达受控的全部收起状态。
  const value = multiple ? expandedKeys?.slice() : expandedKeys && (expandedKeys[0] ?? [])
  const change = (next: string | string[] | undefined) =>
    onExpandedChange?.(Array.isArray(next) ? next : next === undefined ? [] : [next])
  return (
    <Hero
      selectionMode={multiple ? 'multiple' : 'single'}
      isCollapsible
      defaultValue={initial}
      value={value}
      onValueChange={change}
    >
      {items.map(item => (
        <Hero.Item key={item.key} value={item.key} isDisabled={item.disabled}>
          <Hero.Trigger accessibilityLabel={item.label}>
            {item.prefix}
            <Typography style={{ flex: 1 }}>{item.label}</Typography>
            <Hero.Indicator />
          </Hero.Trigger>
          <Hero.Content>
            <NativeContent>{item.children}</NativeContent>
          </Hero.Content>
        </Hero.Item>
      ))}
    </Hero>
  )
}
