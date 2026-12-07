import type { ReactNode } from 'react'
import { View, StyleSheet, type ViewProps } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
import { Text } from '../text/Text.tsx'
export interface AlertProps extends ViewProps {
  status?: 'default' | 'accent' | 'success' | 'warning' | 'danger'
  title?: string
  description?: string
  /** 可自定义提示图标，传入 null 隐藏图标。 */
  indicator?: ReactNode
}
const symbols = { default: 'ⓘ', accent: 'ⓘ', success: '✓', warning: '!', danger: '×' }
export function Alert({ status = 'default', title, description, indicator, children, style, ...props }: AlertProps) {
  const c = useNativeColors()
  const color = status === 'default' ? c.text : status === 'accent' ? c.accentInk : c[status]
  return (
    <View
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      {...props}
      style={[styles.root, { boxShadow: c.surfaceShadow, backgroundColor: c.surface }, style]}
    >
      {indicator === undefined ? (
        <Text
          accessible={false}
          accessibilityElementsHidden
          importantForAccessibility="no"
          weight="bold"
          style={[styles.indicator, { color }]}
        >
          {symbols[status]}
        </Text>
      ) : (
        indicator
      )}
      <View style={styles.content}>
        {title ? (
          <Text weight="medium" style={{ color, lineHeight: 24 }}>
            {title}
          </Text>
        ) : null}
        {description ? (
          <Text type="body-sm" color="muted" style={{ lineHeight: 20 }}>
            {description}
          </Text>
        ) : null}
        {children}
      </View>
    </View>
  )
}
const styles = StyleSheet.create({
  root: {
    borderCurve: 'continuous',
    borderRadius: 24,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12
  },
  indicator: { width: 18, lineHeight: 18, fontSize: 18, marginTop: 3.5, textAlign: 'center' },
  content: { flex: 1 }
})
