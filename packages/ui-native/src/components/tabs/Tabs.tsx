import { useReducedMotion } from '../../motion/useReducedMotion.ts'
import { useLayoutEffect, useState, type ReactNode } from 'react'
import { Animated, type LayoutRectangle, ScrollView, StyleSheet, View } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
import { Body, Row, useValue } from '../popover/controls.tsx'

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
function TabIndicator({ layout, primary }: { layout: LayoutRectangle; primary: boolean }) {
  const c = useNativeColors()
  const reduced = useReducedMotion()
  const [position] = useState(() => ({
    x: new Animated.Value(layout.x),
    width: new Animated.Value(layout.width),
    height: new Animated.Value(layout.height)
  }))
  useLayoutEffect(() => {
    const motions = (['x', 'width', 'height'] as const).map(axis => {
      const value = position[axis]
      if (reduced) {
        value.setValue(layout[axis])
        return
      }
      // 宽高是布局属性；与横向位置在同一 JS 帧驱动，避免宽度改变时脱节。
      const spring = Animated.spring(value, {
        toValue: layout[axis],
        stiffness: 1200,
        damping: 120,
        useNativeDriver: false
      })
      spring.start()
      return spring
    })
    return () => motions.forEach(motion => motion?.stop())
  }, [position, layout, reduced])
  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      style={[
        styles.indicator,
        primary
          ? {
              top: layout.y,
              height: position.height,
              borderRadius: 24,
              backgroundColor: c.segment,
              boxShadow: c.surfaceShadow
            }
          : { bottom: 0, height: 2, backgroundColor: c.accent },
        { width: position.width, transform: [{ translateX: position.x }] }
      ]}
    />
  )
}
/** 默认显示首个可用标签，只有当前面板挂载。 */
export function Tabs({ variant = 'primary', items, selectedKey, defaultSelectedKey, onSelectionChange }: TabsProps) {
  const [key, setKey] = useValue(
    selectedKey,
    defaultSelectedKey ?? items.find(item => !item.disabled)?.key ?? '',
    onSelectionChange
  )
  const [layouts, setLayouts] = useState<Record<string, LayoutRectangle>>({})
  const c = useNativeColors()
  const current =
    items.find(i => i.key === key) ?? (selectedKey === undefined ? items.find(i => !i.disabled) : undefined)
  const primary = variant === 'primary'
  return (
    <View style={styles.group}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.list,
          primary
            ? { backgroundColor: c.defaultFill, padding: 3, borderRadius: 24 }
            : { borderBottomWidth: 1, borderColor: c.border }
        ]}
        horizontal
        showsHorizontalScrollIndicator={false}
        accessibilityRole="tablist"
      >
        {current && layouts[current.key] && <TabIndicator layout={layouts[current.key]} primary={primary} />}
        {items.map(item => (
          <View
            key={item.key}
            collapsable={false}
            onLayout={event => {
              const next = event.nativeEvent.layout
              setLayouts(old => {
                const prev = old[item.key]
                if (
                  prev &&
                  prev.x === next.x &&
                  prev.y === next.y &&
                  prev.width === next.width &&
                  prev.height === next.height
                )
                  return old
                return { ...old, [item.key]: next }
              })
            }}
          >
            <Row
              style={styles.trigger}
              color={current?.key === item.key ? c.text : c.muted}
              role="tab"
              label={item.label}
              state={{ selected: current?.key === item.key, disabled: item.disabled }}
              onPress={() => {
                if (current?.key !== item.key) setKey(item.key)
              }}
            />
          </View>
        ))}
      </ScrollView>
      <Body>{current?.children}</Body>
    </View>
  )
}
const styles = StyleSheet.create({
  group: { gap: 8 },
  scroll: { alignSelf: 'flex-start', maxWidth: '100%', flexGrow: 0 },
  list: { alignItems: 'center', gap: 4 },
  indicator: { position: 'absolute', left: 0 },
  trigger: { paddingHorizontal: 12, paddingVertical: 6 }
})
