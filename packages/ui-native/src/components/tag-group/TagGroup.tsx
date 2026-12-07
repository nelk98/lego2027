import type { ReactNode } from 'react'
import { TagGroup as Hero } from 'heroui-native/tag-group'

export interface TagItem {
  key: string
  prefix?: ReactNode
  label: string
  disabled?: boolean
}
export interface TagGroupProps {
  items: readonly TagItem[]
  selectionMode?: 'none' | 'single' | 'multiple'
  selectedKeys?: readonly string[]
  defaultSelectedKeys?: readonly string[]
  onSelectionChange?: (keys: readonly string[]) => void
  /** 点击移除按钮后由调用方更新 items。 */
  onRemove?: (key: string) => void
}

export function TagGroup({
  items,
  selectionMode = 'none',
  selectedKeys,
  defaultSelectedKeys,
  onSelectionChange,
  onRemove
}: TagGroupProps) {
  const normalize = (keys: readonly string[] | undefined) =>
    selectionMode === 'single' ? keys?.slice(0, 1) : selectionMode === 'none' ? [] : keys
  return (
    <Hero
      selectionMode={selectionMode}
      selectedKeys={normalize(selectedKeys)}
      defaultSelectedKeys={normalize(defaultSelectedKeys)}
      onSelectionChange={keys => onSelectionChange?.(Array.from(keys, String))}
      onRemove={onRemove && (keys => keys.forEach(key => onRemove(String(key))))}
    >
      <Hero.List>
        {items.map(item => (
          <Hero.Item id={item.key} key={item.key} isDisabled={item.disabled} accessibilityLabel={item.label}>
            {item.prefix}
            <Hero.ItemLabel>{item.label}</Hero.ItemLabel>
            {onRemove && <Hero.ItemRemoveButton accessibilityLabel={'移除' + item.label} />}
          </Hero.Item>
        ))}
      </Hero.List>
    </Hero>
  )
}
