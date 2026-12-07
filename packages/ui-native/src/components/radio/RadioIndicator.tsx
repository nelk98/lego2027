import { Animated, Easing, StyleSheet } from 'react-native'
import { useIndicatorMotion } from '../control-field/useIndicatorMotion.ts'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'

const easing = Easing.out(Easing.ease)
export function RadioIndicator({ checked, reduced }: { checked: boolean; reduced: boolean }) {
  const colors = useNativeColors()
  const scale = useIndicatorMotion(checked ? 1 : 1.5, reduced, 300, easing)
  return (
    <Animated.View
      style={[styles.dot, { opacity: checked ? 1 : 0, backgroundColor: colors.onAccent, transform: [{ scale }] }]}
    />
  )
}
const styles = StyleSheet.create({ dot: { width: 10, height: 10, borderRadius: 5 } })
