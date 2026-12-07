import { useReducedMotion } from '../../motion/useReducedMotion.ts'
import { useLayoutEffect, useState, type ReactNode } from 'react'
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type AccessibilityRole,
  type ViewStyle,
  type AccessibilityState
} from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'

export function useValue<T>(value: T | undefined, initial: T, onChange?: (next: T) => void): [T, (next: T) => void] {
  const [local, setLocal] = useState(initial)
  return [
    value === undefined ? local : value,
    next => {
      if (value === undefined) setLocal(next)
      onChange?.(next)
    }
  ]
}

/** 选择已选项时取消，单选替换，多选保留其余项。 */
export function toggleKey(keys: readonly string[], key: string, multiple: boolean) {
  if (!multiple) return keys[0] === key ? [] : [key]
  return keys.includes(key) ? keys.filter(current => current !== key) : [...keys, key]
}

export function Body({ children }: { children?: ReactNode }) {
  const colors = useNativeColors()
  return typeof children === 'string' || typeof children === 'number' ? (
    <Text style={{ color: colors.text, fontSize: 16, lineHeight: 24 }}>{children}</Text>
  ) : (
    <>{children}</>
  )
}

export function Chevron({ direction = 'right', color }: { direction?: 'up' | 'down' | 'right'; color: string }) {
  const target = { up: -135, down: 45, right: -45 }[direction]
  const reduced = useReducedMotion()
  const [rotation] = useState(() => new Animated.Value(target))
  useLayoutEffect(() => {
    if (reduced) {
      rotation.setValue(target)
      return
    }
    const turn = Animated.spring(rotation, {
      toValue: target,
      stiffness: 1000,
      damping: 140,
      mass: 4,
      useNativeDriver: Platform.OS !== 'web'
    })
    turn.start()
    return () => turn.stop()
  }, [target, rotation, reduced])
  return (
    <View accessible={false} style={styles.icon}>
      <Animated.View
        style={[
          styles.chevron,
          {
            borderColor: color,
            transform: [
              { rotate: rotation.interpolate({ inputRange: [-180, 180], outputRange: ['-180deg', '180deg'] }) }
            ]
          }
        ]}
      />
    </View>
  )
}

export function Row({
  label,
  detail,
  prefix,
  indicator,
  onPress,
  role = 'button',
  state,
  color,
  style,
  compact = false
}: {
  label: string
  detail?: string
  prefix?: ReactNode
  indicator?: ReactNode
  onPress?: () => void
  role?: AccessibilityRole
  state?: AccessibilityState
  color?: string
  style?: ViewStyle
  compact?: boolean
}) {
  const c = useNativeColors()
  const content = (
    <>
      {prefix}
      <View style={styles.label}>
        <Text style={[styles.title, compact && styles.small, { color: color ?? c.text }]}>{label}</Text>
        {detail ? <Text style={[styles.detail, { color: c.muted }]}>{detail}</Text> : null}
      </View>
      {typeof indicator === 'string' ? (
        <Text accessible={false} style={{ color: c.accent, fontSize: 16 }}>
          {indicator}
        </Text>
      ) : (
        indicator
      )}
    </>
  )
  const layout = [styles.row, style, { opacity: state?.disabled ? 0.5 : 1 }]
  return onPress ? (
    <Pressable
      accessibilityRole={role}
      accessibilityLabel={detail ? label + '，' + detail : label}
      accessibilityState={state}
      disabled={state?.disabled}
      onPress={onPress}
      style={({ pressed }) => [layout, pressed && { opacity: 0.68 }]}
    >
      {content}
    </Pressable>
  ) : (
    <View style={layout}>{content}</View>
  )
}
const styles = StyleSheet.create({
  icon: { width: 16, height: 16, alignItems: 'center', justifyContent: 'center' },
  chevron: { width: 7, height: 7, borderRightWidth: 1.6, borderBottomWidth: 1.6 },
  label: { flexShrink: 1, flexGrow: 1 },
  row: { paddingHorizontal: 10, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { fontSize: 16, lineHeight: 24, fontWeight: '500' },
  small: { fontSize: 14, lineHeight: 20 },
  detail: { fontSize: 14, lineHeight: 20 }
})
