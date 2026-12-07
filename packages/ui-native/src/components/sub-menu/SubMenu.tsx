import { DisclosureContent } from '../accordion/DisclosureContent.tsx'
import { StyleSheet, View } from 'react-native'
import { MenuRows, type MenuProps } from '../menu/Menu.tsx'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
import { Chevron, Row, useValue } from '../popover/controls.tsx'
export type SubMenuProps = Omit<MenuProps, 'width' | 'placement' | 'contentContainerStyle'>

/** 在父菜单内展开子项，可嵌套使用。 */
export function SubMenu({
  label,
  items,
  children,
  disabled,
  open,
  defaultOpen = false,
  onOpenChange,
  onAction
}: SubMenuProps) {
  const c = useNativeColors()
  const [visible, setVisible] = useValue(open, defaultOpen, onOpenChange)
  return (
    <View style={visible && [styles.open, { backgroundColor: c.overlay, boxShadow: c.overlayShadow }]}>
      <Row
        label={label}
        role="menuitem"
        state={{ expanded: visible, disabled }}
        prefix={<Chevron direction={visible ? 'down' : 'right'} color={c.muted} />}
        onPress={() => setVisible(!visible)}
      />
      <DisclosureContent open={visible}>
        <View accessibilityRole="menu" style={styles.items}>
          <MenuRows nested items={items} onAction={onAction} />
          {children}
        </View>
      </DisclosureContent>
    </View>
  )
}
const styles = StyleSheet.create({ open: { borderRadius: 24 }, items: { paddingHorizontal: 6, paddingBottom: 12 } })
