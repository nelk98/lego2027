import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { Platform, Animated, Easing, StyleSheet, View, type ViewProps } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
import { useReducedMotion } from '../../motion/useReducedMotion.ts'
export interface SkeletonProps extends ViewProps {
  /** 为 false 时展示真实内容。嵌套在 SkeletonGroup 中时默认继承分组状态。 */
  isLoading?: boolean
  variant?: 'shimmer' | 'pulse' | 'none'
}
export const SkeletonContext = createContext<Pick<SkeletonProps, 'isLoading' | 'variant'>>({})
export function Skeleton({ isLoading, variant, children, style, onLayout, ...props }: SkeletonProps) {
  const group = useContext(SkeletonContext)
  const loading = isLoading ?? group.isLoading ?? true
  const animation = variant ?? group.variant ?? 'shimmer'
  const colors = useNativeColors()
  const progress = useRef(new Animated.Value(0)).current
  const motion = !useReducedMotion()
  const [width, setWidth] = useState(0)
  const [reveal] = useState(() => new Animated.Value(loading || (motion && animation !== 'none') ? 0 : 1))
  useEffect(() => {
    if (!motion || animation === 'none') {
      reveal.setValue(loading ? 0 : 1)
      return
    }
    const fade = Animated.timing(reveal, {
      toValue: loading ? 0 : 1,
      duration: 300,
      easing: Easing.linear,
      useNativeDriver: Platform.OS !== 'web',
      isInteraction: false
    })
    fade.start()
    return () => fade.stop()
  }, [reveal, loading, motion, animation])
  useEffect(() => {
    if (!loading || !motion || animation === 'none') return
    const timing = (value: number, duration: number) =>
      Animated.timing(progress, {
        toValue: value,
        duration,
        easing: animation === 'pulse' ? Easing.inOut(Easing.ease) : Easing.linear,
        useNativeDriver: Platform.OS !== 'web',
        isInteraction: false
      })
    const loop = Animated.loop(
      animation === 'pulse' ? Animated.sequence([timing(1, 1000), timing(0, 1000)]) : timing(1, 1500)
    )
    loop.start()
    return () => {
      loop.stop()
      progress.setValue(0)
    }
  }, [loading, motion, animation, progress])
  return (
    <View
      {...props}
      accessibilityState={{ ...props.accessibilityState, busy: loading }}
      onLayout={e => {
        if (loading && animation === 'shimmer') setWidth(e.nativeEvent.layout.width)
        onLayout?.(e)
      }}
      style={[loading && styles.placeholder, loading && { backgroundColor: colors.muted + '4d' }, style]}
    >
      <Animated.View
        accessibilityElementsHidden={loading}
        importantForAccessibility={loading ? 'no-hide-descendants' : 'auto'}
        pointerEvents={loading ? 'none' : 'auto'}
        style={{ opacity: reveal }}
      >
        {children}
      </Animated.View>
      {loading && motion && animation !== 'none' ? (
        <Animated.View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,

            animation === 'pulse'
              ? {
                  backgroundColor: colors.surface,
                  opacity: progress.interpolate({ inputRange: [0, 1], outputRange: [0, 0.5] })
                }
              : {
                  width: width / 2,
                  flexDirection: 'row',
                  transform: [
                    { translateX: progress.interpolate({ inputRange: [0, 1], outputRange: [-width / 2, width] }) }
                  ]
                }
          ]}
        >
          {animation === 'shimmer' &&
            Array.from({ length: 16 }, (_, i) => (
              <View
                key={i}
                style={{ flex: 1, backgroundColor: colors.surface, opacity: 0.4 * (1 - Math.abs((i - 7.5) / 8)) }}
              />
            ))}
        </Animated.View>
      ) : null}
    </View>
  )
}
const styles = StyleSheet.create({
  placeholder: { overflow: 'hidden' }
})
