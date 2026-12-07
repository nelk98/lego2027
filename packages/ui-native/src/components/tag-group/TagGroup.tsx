import type { ReactNode } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
import { Row, toggleKey, useValue } from '../popover/controls.tsx'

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
  defaultSelectedKeys = [],
  onSelectionChange,
  onRemove
}: TagGroupProps) {
  const [keys, setKeys] = useValue(selectedKeys, defaultSelectedKeys, onSelectionChange)
  const c = useNativeColors()
  return (
    <View style={styles.list}>
      {items.map(item => {
        const selected =
          selectionMode === 'multiple' ? keys.includes(item.key) : selectionMode === 'single' && keys[0] === item.key
        return (
          <View key={item.key} style={[styles.tag, { backgroundColor: selected ? c.accentSoft : c.defaultFill }]}>
            <Row
              style={styles.item}
              prefix={item.prefix}
              color={selected ? c.accentSoftForeground : c.text}
              compact
              label={item.label}
              role="checkbox"
              state={{ checked: selected, disabled: item.disabled }}
              onPress={
                selectionMode === 'none'
                  ? undefined
                  : () => setKeys(toggleKey(keys, item.key, selectionMode === 'multiple'))
              }
            />
            {onRemove && (
              <Pressable
                accessibilityLabel={'移除' + item.label}
                accessibilityRole="button"
                disabled={item.disabled}
                accessibilityState={{ disabled: item.disabled }}
                onPress={() => onRemove(item.key)}
                style={styles.remove}
              >
                <Text style={{ color: c.muted }}>×</Text>
              </Pressable>
            )}
          </View>
        )
      })}
    </View>
  )
}
const styles = StyleSheet.create({
  list: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: {
    maxWidth: '100%',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center'
  },
  item: { paddingVertical: 0, paddingHorizontal: 0, gap: 4 },
  remove: { marginStart: 4, minWidth: 20, minHeight: 20, alignItems: 'center', justifyContent: 'center' }
})
