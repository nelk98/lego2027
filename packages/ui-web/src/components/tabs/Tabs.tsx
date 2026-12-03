import { Tabs as Hero, type TabsProps as NativeProps } from '@heroui/react/tabs'
import type { ReactNode } from 'react'

/** key 在同一组中须唯一且稳定。 */
export interface TabsItem {
  key: string
  label: string
  children: ReactNode
  disabled?: boolean
}
export type TabsProps = Omit<NativeProps, 'children' | 'items' | 'onChange'> & {
  items: readonly TabsItem[]
  label?: string
  activeKey?: string
  defaultActiveKey?: string
  onChange?: (key: string) => void
}

function Root(props: TabsProps | NativeProps) {
  if (!('items' in props) || !props.items || ('children' in props && props.children != null))
    return <Hero {...(props as NativeProps)} />
  const { items, label = '选项卡', activeKey, defaultActiveKey, onChange, ...rest } = props as TabsProps
  return (
    <Hero
      {...rest}
      selectedKey={activeKey ?? rest.selectedKey}
      defaultSelectedKey={defaultActiveKey ?? rest.defaultSelectedKey}
      onSelectionChange={key => {
        rest.onSelectionChange?.(key)
        onChange?.(String(key))
      }}
    >
      {
        <>
          <Hero.ListContainer>
            <Hero.List aria-label={label}>
              {items.map(i => (
                <Hero.Tab key={i.key} id={i.key} isDisabled={i.disabled}>
                  {i.label}
                  <Hero.Indicator />
                </Hero.Tab>
              ))}
            </Hero.List>
          </Hero.ListContainer>
          {items.map(i => (
            <Hero.Panel key={i.key} id={i.key}>
              {i.children}
            </Hero.Panel>
          ))}
        </>
      }
    </Hero>
  )
}

export const Tabs: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero)
