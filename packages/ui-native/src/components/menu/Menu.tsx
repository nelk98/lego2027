import { useReducedMotion } from '../../motion/useReducedMotion.ts'
import { createContext, useLayoutEffect, useState, useContext, type ReactNode } from 'react'
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
import { AnchoredPopup, type PopoverProps } from '../popover/Popover.tsx'
import { Row, useValue } from '../popover/controls.tsx'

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

const MenuAction = createContext<((key: string) => void) | undefined>(undefined)
const AnimatedPressable = Animated.createAnimatedComponent(Pressable)
function MenuItemRow({ item, nested, onPress }: { item: MenuItem; nested: boolean; onPress: () => void }) {
  const c = useNativeColors()
  const reduced = useReducedMotion()
  const [pressed, setPressed] = useState(false)
  const [progress] = useState(() => new Animated.Value(0))
  useLayoutEffect(() => {
    const target = pressed && !item.disabled ? 1 : 0
    if (reduced) {
      progress.setValue(target)
      return
    }
    const motion = Animated.timing(progress, {
      toValue: target,
      duration: 150,
      useNativeDriver: false,
      isInteraction: false
    })
    motion.start()
    return () => motion.stop()
  }, [pressed, item.disabled, reduced, progress])
  const tone = item.variant === 'danger' ? c.danger : c.defaultFill
  return (
    <AnimatedPressable
      accessibilityRole="menuitem"
      accessibilityState={{ disabled: item.disabled }}
      accessibilityLabel={item.description ? item.label + '，' + item.description : item.label}
      disabled={item.disabled}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      onPress={onPress}
      style={{
        borderRadius: 16,
        backgroundColor: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [tone + '00', item.variant === 'danger' ? tone + '1a' : tone]
        }),
        transform:
          nested || reduced
            ? undefined
            : [{ scale: progress.interpolate({ inputRange: [0, 1], outputRange: [1, 0.98] }) }]
      }}
    >
      <Row
        prefix={item.prefix}
        color={item.variant === 'danger' ? c.danger : undefined}
        label={item.label}
        detail={item.description}
        state={{ disabled: item.disabled }}
      />
    </AnimatedPressable>
  )
}
export function MenuRows({
  items,
  onAction,
  nested = false
}: {
  items?: readonly MenuItem[]
  onAction?: (key: string) => void
  nested?: boolean
}) {
  const c = useNativeColors()
  const parent = useContext(MenuAction)
  return (
    <>
      {items?.map((item, i) => (
        <View key={item.key}>
          {item.section && item.section !== items[i - 1]?.section ? (
            <View
              style={[
                styles.heading,
                i > 0 && {
                  marginTop: 8,
                  borderTopWidth: StyleSheet.hairlineWidth,
                  borderColor: c.separator,
                  paddingTop: 10
                }
              ]}
            >
              <Text style={[styles.headingText, { color: c.muted }]}>{item.section}</Text>
            </View>
          ) : null}
          <MenuItemRow
            item={item}
            nested={nested}
            onPress={() => {
              onAction?.(item.key)
              parent?.(item.key)
            }}
          />
        </View>
      ))}
    </>
  )
}

/** 操作完成后请求关闭菜单。 */
export function Menu({ items, children, onAction, open, defaultOpen = false, onOpenChange, ...props }: MenuProps) {
  const [visible, setVisible] = useValue(open, defaultOpen, onOpenChange)
  return (
    <AnchoredPopup appearance="menu" {...props} open={visible} onOpenChange={setVisible}>
      <MenuAction.Provider
        value={key => {
          onAction?.(key)
          setVisible(false)
        }}
      >
        <View accessibilityRole="menu">
          <MenuRows items={items} />
          {children}
        </View>
      </MenuAction.Provider>
    </AnchoredPopup>
  )
}

const styles = StyleSheet.create({
  heading: { paddingHorizontal: 12, paddingBottom: 4 },
  headingText: { fontSize: 14, lineHeight: 20, fontWeight: '500' }
})
