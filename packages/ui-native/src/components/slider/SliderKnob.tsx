import { Animated, StyleSheet } from 'react-native'
import { useIndicatorMotion } from '../control-field/useIndicatorMotion.ts'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'

const spring = { damping: 15, stiffness: 200, mass: 0.5 }
export function SliderKnob({ dragging, reduced }: { dragging: boolean; reduced: boolean }) {
  const colors = useNativeColors()
  const scale = useIndicatorMotion(dragging ? 0.9 : 1, reduced, spring)
  return (
    <Animated.View
      style={[styles.knob, { backgroundColor: colors.onAccent, boxShadow: colors.fieldShadow, transform: [{ scale }] }]}
    />
  )
}
const styles = StyleSheet.create({ knob: { flex: 1, borderRadius: 12 } })
