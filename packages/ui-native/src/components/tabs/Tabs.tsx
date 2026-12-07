import { useState, type ReactNode } from 'react'
import { Tabs as Hero } from 'heroui-native/tabs'
import { NativeContent } from '../popover/NativeContent.tsx'

export interface TabItem {
  key: string
  label: string
  children?: ReactNode
  disabled?: boolean
}
export interface TabsProps {
  variant?: 'primary' | 'secondary'
  items: readonly TabItem[]
  selectedKey?: string
  defaultSelectedKey?: string
  onSelectionChange?: (key: string) => void
}

export function Tabs({ items, variant, selectedKey, defaultSelectedKey, onSelectionChange }: TabsProps) {
  const [local, setLocal] = useState(defaultSelectedKey)
  const key = selectedKey ?? (items.some(item => item.key === local) ? local : items.find(item => !item.disabled)?.key)
  function change(next: string) {
    if (next === key) return
    if (selectedKey === undefined) setLocal(next)
    onSelectionChange?.(next)
  }
  // 官方根组件始终受控；没有可用项时仍渲染禁用的标签。
  return (
    <Hero value={key ?? ''} onValueChange={change} variant={variant}>
      <Hero.List>
        <Hero.ScrollView>
          <Hero.Indicator />
          {items.map(item => (
            <Hero.Trigger key={item.key} value={item.key} isDisabled={item.disabled} accessibilityLabel={item.label}>
              <Hero.Label>{item.label}</Hero.Label>
            </Hero.Trigger>
          ))}
        </Hero.ScrollView>
      </Hero.List>
      {items.map(item => (
        <Hero.Content key={item.key} value={item.key}>
          <NativeContent>{item.children}</NativeContent>
        </Hero.Content>
      ))}
    </Hero>
  )
}
