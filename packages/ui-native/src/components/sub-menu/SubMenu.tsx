import { SubMenu as Hero } from 'heroui-native/sub-menu'
import { Typography } from 'heroui-native/text'
import { MenuRows, type MenuProps } from '../menu/Menu.tsx'

export type SubMenuProps = Omit<MenuProps, 'width' | 'placement' | 'contentContainerStyle'>

export function SubMenu({ label, items, children, disabled, open, defaultOpen, onOpenChange, onAction }: SubMenuProps) {
  return (
    <Hero isOpen={open} isDefaultOpen={defaultOpen} isDisabled={disabled} onOpenChange={onOpenChange}>
      <Hero.Trigger textValue={label} isDisabled={disabled}>
        <Hero.TriggerIndicator />
        <Typography>{label}</Typography>
      </Hero.Trigger>
      <Hero.Content>
        <MenuRows items={items} onAction={onAction} />
        <>{children}</>
      </Hero.Content>
    </Hero>
  )
}
