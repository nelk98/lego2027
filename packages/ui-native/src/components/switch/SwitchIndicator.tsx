import { Animated, Easing, I18nManager, StyleSheet } from 'react-native'
import { useIndicatorMotion } from '../control-field/useIndicatorMotion.ts'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'

const spring = { damping: 120, stiffness: 1600, mass: 2 }
const easing = Easing.bezier(0.25, 0.1, 0.25, 1)
/** 由 ControlField 承担整行交互，指示器只绘制轨道与滑块。 */
export function SwitchIndicator({ checked, reduced }: { checked: boolean; reduced: boolean }) {
  const colors = useNativeColors()
  const color = useIndicatorMotion(Number(checked), reduced, 175, easing)
  const offset = useIndicatorMotion(checked ? (I18nManager.isRTL ? -16 : 16) : 0, reduced, spring)
  return (
    <Animated.View
      style={[
        styles.track,
        { backgroundColor: color.interpolate({ inputRange: [0, 1], outputRange: [colors.defaultFill, colors.accent] }) }
      ]}
    >
      <Animated.View
        style={[
          styles.thumb,
          {
            backgroundColor: color.interpolate({ inputRange: [0, 1], outputRange: ['#ffffff', colors.onAccent] }),
            boxShadow: colors.fieldShadow,
            transform: [{ translateX: offset }]
          }
        ]}
      />
    </Animated.View>
  )
}
const styles = StyleSheet.create({
  track: { width: 48, height: 24, borderRadius: 12, justifyContent: 'center' },
  thumb: { position: 'absolute', start: 2, width: 28, height: 20, borderRadius: 10 }
})
