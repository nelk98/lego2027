import type { ReactNode } from 'react'
import { StyleSheet, View } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
import { Chevron, Row } from '../popover/controls.tsx'
export interface ListGroupItem {
  key: string
  prefix?: ReactNode
  label: string
  description?: string
  disabled?: boolean
}
export interface ListGroupProps {
  items: readonly ListGroupItem[]
  onAction?: (key: string) => void
}

/** 提供 onAction 后各项可点击，否则渲染静态列表。 */
export function ListGroup({ items, onAction }: ListGroupProps) {
  const c = useNativeColors()
  return (
    <View accessibilityRole="list" style={[styles.list, { backgroundColor: c.surface, boxShadow: c.surfaceShadow }]}>
      {items.map((item, i) => (
        <View key={item.key}>
          {i > 0 && <View style={[styles.divider, { backgroundColor: c.separator }]} />}
          <Row
            prefix={item.prefix}
            style={styles.row}
            label={item.label}
            detail={item.description}
            state={{ disabled: item.disabled }}
            onPress={onAction ? () => onAction(item.key) : undefined}
            indicator={onAction ? <Chevron color={c.muted} /> : undefined}
          />
        </View>
      ))}
    </View>
  )
}
const styles = StyleSheet.create({
  list: { borderRadius: 24 },
  row: { padding: 16, paddingVertical: 16, paddingHorizontal: 16, gap: 12 },
  divider: { height: StyleSheet.hairlineWidth, marginHorizontal: 16 }
})
