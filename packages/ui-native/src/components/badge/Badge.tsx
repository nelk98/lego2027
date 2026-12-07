import type { ReactNode } from 'react'
import { StyleSheet, Text, View, type ViewProps } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'

export interface BadgeProps extends ViewProps {
  /** 文本和数字显示为胶囊，省略时显示圆点。 */
  children?: ReactNode
  /** 提供锚点后，徽标叠在锚点的指定角。 */
  anchor?: ReactNode
  placement?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'
}

export function Badge({ children, anchor, placement = 'top-right', style, ...props }: BadgeProps) {
  const colors = useNativeColors()
  const indicator = (
    <View
      {...props}
      pointerEvents="none"
      style={[
        styles.badge,
        children == null ? styles.dot : styles.pill,
        { backgroundColor: colors.accent },
        anchor != null && [styles.overlay, styles[placement]],
        style
      ]}
    >
      {typeof children === 'number' || typeof children === 'string' ? (
        <Text style={[styles.text, { color: colors.onAccent }]}>{children}</Text>
      ) : (
        children
      )}
    </View>
  )
  return anchor == null ? (
    indicator
  ) : (
    <View style={styles.anchor}>
      {anchor}
      {indicator}
    </View>
  )
}

const styles = StyleSheet.create({
  anchor: { alignSelf: 'flex-start' },
  badge: { alignSelf: 'flex-start', alignItems: 'center', justifyContent: 'center', borderRadius: 20 },
  pill: { minWidth: 20, minHeight: 20, paddingHorizontal: 6 },
  dot: { width: 10, height: 10 },
  text: { fontSize: 12, fontWeight: '700' },
  overlay: { position: 'absolute' },
  'top-right': { top: -4, right: -4 },
  'top-left': { top: -4, left: -4 },
  'bottom-right': { bottom: -4, right: -4 },
  'bottom-left': { bottom: -4, left: -4 }
})
