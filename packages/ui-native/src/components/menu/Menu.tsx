import { createContext, useContext, Fragment, type ComponentProps, type ReactNode } from 'react'
import { ScrollView, StyleSheet, View } from 'react-native'
import { Menu as Hero, useMenu } from 'heroui-native/menu'
import { Button } from 'heroui-native/button'
import { Separator } from 'heroui-native/separator'
import type { PopoverProps } from '../popover/Popover.tsx'
import { ToastHost } from '../toast/ToastHost.ts'
import { usePopoverContentRef } from '../popover/usePopoverContentRef.ts'

function Content(props: ComponentProps<typeof Hero.Content>) {
  const ref = usePopoverContentRef(useMenu())
  return <Hero.Content {...props} ref={ref} />
}

export interface MenuItem {
  /** 同一菜单树内唯一的操作标识。 */
  key: string
  prefix?: ReactNode
  variant?: 'default' | 'danger'
  section?: string
  label: string
  description?: string
  disabled?: boolean
}

export interface MenuProps extends Omit<PopoverProps, 'children'> {
  items?: readonly MenuItem[]
  /** 可组合 SubMenu，子菜单操作也会传至根菜单。 */
  children?: ReactNode
  onAction?: (key: string) => void
}

const MenuAction = createContext<MenuProps['onAction']>(undefined)

export function MenuRows({ items, onAction }: Pick<MenuProps, 'items' | 'onAction'>) {
  const rootAction = useContext(MenuAction)
  return (
    <>
      {items?.map((item, i) => (
        <Fragment key={item.key}>
          {item.section && item.section !== items[i - 1]?.section && (
            <>
              {i > 0 && <Separator />}
              <Hero.Label>{item.section}</Hero.Label>
            </>
          )}
          <Hero.Item
            id={item.key}
            variant={item.variant}
            isDisabled={item.disabled}
            shouldCloseOnSelect
            onPress={() => {
              onAction?.(item.key)
              rootAction?.(item.key)
            }}
          >
            <>{item.prefix}</>
            <View style={{ flex: 1 }}>
              <Hero.ItemTitle>{item.label}</Hero.ItemTitle>
              {item.description && <Hero.ItemDescription>{item.description}</Hero.ItemDescription>}
            </View>
          </Hero.Item>
        </Fragment>
      ))}
    </>
  )
}
export function Menu({
  items,
  children,
  onAction,
  label,
  open,
  defaultOpen,
  disabled,
  onOpenChange,
  width = 260,
  placement = 'bottom',
  contentContainerStyle
}: MenuProps) {
  const rows = (
    <ToastHost.Provider value={false}>
      <MenuAction.Provider value={onAction}>
        <MenuRows items={items} />
        {children}
      </MenuAction.Provider>
    </ToastHost.Provider>
  )
  return (
    <Hero
      presentation="popover"
      isOpen={open}
      isDefaultOpen={defaultOpen}
      isDisabled={disabled}
      onOpenChange={onOpenChange}
    >
      <Hero.Trigger asChild isDisabled={disabled}>
        <Button variant="secondary" accessibilityLabel={label} isDisabled={disabled} style={{ alignSelf: 'center' }}>
          {label}
        </Button>
      </Hero.Trigger>
      <Hero.Portal>
        <Hero.Overlay />
        <Content
          presentation="popover"
          width={width}
          placement={placement}
          align="center"
          style={children != null ? StyleSheet.flatten(contentContainerStyle) : undefined}
        >
          {/* 官方子菜单通过同层 zIndex 浮到遮罩上方。额外的滚动容器会裁切子菜单并拦截点击。 */}
          {children != null ? (
            rows
          ) : (
            <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={contentContainerStyle}>
              {rows}
            </ScrollView>
          )}
        </Content>
      </Hero.Portal>
    </Hero>
  )
}
