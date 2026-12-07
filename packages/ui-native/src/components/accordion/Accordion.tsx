import { DisclosureContent } from './DisclosureContent.tsx'
import type { ReactNode } from 'react'
import { StyleSheet, View } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
import { Body, Chevron, Row, toggleKey, useValue } from '../popover/controls.tsx'

export interface AccordionItem {
  key: string
  prefix?: ReactNode
  label: string
  children: ReactNode
  disabled?: boolean
}
export interface AccordionProps {
  items: readonly AccordionItem[]
  /** 默认一次展开一项。允许全部收起。 */
  multiple?: boolean
  expandedKeys?: readonly string[]
  defaultExpandedKeys?: readonly string[]
  onExpandedChange?: (keys: readonly string[]) => void
}

export function Accordion({
  items,
  multiple = false,
  expandedKeys,
  defaultExpandedKeys = [],
  onExpandedChange
}: AccordionProps) {
  const [keys, setKeys] = useValue(expandedKeys, defaultExpandedKeys, onExpandedChange)
  const colors = useNativeColors()
  return (
    <View>
      {items.map((item, index) => {
        const expanded = multiple ? keys.includes(item.key) : keys[0] === item.key
        return (
          <View key={item.key}>
            {index > 0 && <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: colors.separator }} />}
            <Row
              prefix={item.prefix}
              style={styles.trigger}
              label={item.label}
              indicator={<Chevron direction={expanded ? 'up' : 'down'} color={colors.muted} />}
              state={{ expanded, disabled: item.disabled }}
              onPress={() => setKeys(toggleKey(keys, item.key, multiple))}
            />
            <DisclosureContent open={expanded}>
              <View style={styles.panel}>
                <Body>{item.children}</Body>
              </View>
            </DisclosureContent>
          </View>
        )
      })}
    </View>
  )
}
const styles = StyleSheet.create({
  trigger: { paddingHorizontal: 12, paddingVertical: 16, gap: 12 },
  panel: { paddingHorizontal: 12, paddingBottom: 16 }
})
