import { Animated, Easing, StyleSheet, View } from 'react-native'
import { useIndicatorMotion } from '../control-field/useIndicatorMotion.ts'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'

const strokeEasing = Easing.out(Easing.ease)
export function CheckboxIndicator({ checked, reduced }: { checked: boolean; reduced: boolean }) {
  const colors = useNativeColors()
  const reveal = useIndicatorMotion(Number(checked), reduced, 100)
  const stroke = useIndicatorMotion(
    Number(checked),
    reduced,
    150,
    checked ? strokeEasing : undefined,
    checked ? 100 : 0
  )
  const corners = useIndicatorMotion(checked ? 0 : 8, reduced, 50)
  return (
    <Animated.View
      style={[
        styles.fill,
        {
          backgroundColor: colors.accent,
          opacity: reveal,
          borderRadius: corners,
          transform: [
            { translateX: reveal.interpolate({ inputRange: [0, 1], outputRange: [-4, 0] }) },
            { scale: reveal.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }) }
          ]
        }
      ]}
    >
      <View style={styles.glyph}>
        <View style={[styles.segment, styles.short]}>
          <Animated.View
            style={[
              styles.stroke,
              {
                backgroundColor: colors.onAccent,
                transform: [
                  { scaleX: stroke.interpolate({ inputRange: [0, 0.366], outputRange: [0, 1], extrapolate: 'clamp' }) }
                ]
              }
            ]}
          />
        </View>
        <View style={[styles.segment, styles.long]}>
          <Animated.View
            style={[
              styles.stroke,
              {
                backgroundColor: colors.onAccent,
                transform: [
                  { scaleX: stroke.interpolate({ inputRange: [0.366, 1], outputRange: [0, 1], extrapolate: 'clamp' }) }
                ]
              }
            ]}
          />
        </View>
      </View>
    </Animated.View>
  )
}
const styles = StyleSheet.create({
  fill: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
  glyph: { width: 18, height: 18 },
  segment: { position: 'absolute', height: 2.5, transformOrigin: 'left center' },
  short: { left: 4, top: 8.25, width: 5.32, transform: [{ rotate: '41deg' }] },
  long: { left: 8, top: 11.75, width: 9.22, transform: [{ rotate: '-49deg' }] },
  stroke: { flex: 1, borderRadius: 1.25, transformOrigin: 'left center' }
})
