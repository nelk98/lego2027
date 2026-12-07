import { useEffect, useState } from 'react'
import { Animated, Easing, Platform, View, type ActivityIndicatorProps } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
import { useReducedMotion } from '../../motion/useReducedMotion.ts'
export interface SpinnerProps extends Omit<ActivityIndicatorProps, 'size' | 'color' | 'animating'> {
  size?: 'sm' | 'md' | 'lg'
  color?: 'default' | 'success' | 'warning' | 'danger' | (string & {})
  isLoading?: boolean
}
export function Spinner({
  size = 'md',
  color = 'default',
  isLoading = true,
  accessibilityLabel = '加载中',
  accessibilityState,
  hidesWhenStopped,
  style,
  ...props
}: SpinnerProps) {
  const c = useNativeColors()
  const reduced = useReducedMotion()
  const [shown, setShown] = useState(isLoading)
  const [fade] = useState(() => new Animated.Value(isLoading && !reduced ? 0 : 1))
  useEffect(() => {
    if (isLoading) setShown(true)
    if (reduced) {
      fade.setValue(isLoading ? 1 : 0)
      setShown(isLoading)
      return
    }
    const transition = Animated.timing(fade, {
      toValue: isLoading ? 1 : 0,
      duration: isLoading ? 200 : 100,
      easing: Easing.out(Easing.ease),
      useNativeDriver: Platform.OS !== 'web',
      isInteraction: false
    })
    transition.start(({ finished }) => {
      if (finished && !isLoading) setShown(false)
    })
    return () => transition.stop()
  }, [fade, isLoading, reduced])
  const [turn] = useState(() => new Animated.Value(0))
  useEffect(() => {
    if (!isLoading || reduced) return
    const cycle = Animated.loop(
      Animated.timing(turn, {
        toValue: 1,
        duration: 1000 / 1.1,
        easing: Easing.linear,
        useNativeDriver: Platform.OS !== 'web',
        isInteraction: false
      })
    )
    cycle.start()
    return () => {
      cycle.stop()
      turn.setValue(0)
    }
  }, [isLoading, reduced, turn])
  if (!shown && !isLoading) return null
  const tones: Record<string, string> = {
    default: c.accent,
    success: c.successFill,
    warning: c.warningFill,
    danger: c.dangerFill
  }
  const ink = tones[color] ?? color
  const diameter = { sm: 16, md: 24, lg: 32 }[size]
  const stroke = diameter / 8
  const radius = diameter * 0.375
  return (
    <View
      accessible={isLoading}
      accessibilityElementsHidden={!isLoading}
      importantForAccessibility={isLoading ? 'auto' : 'no-hide-descendants'}
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ ...accessibilityState, busy: true }}
      {...props}
      style={[{ width: diameter, height: diameter }, style]}
    >
      <Animated.View
        style={{
          width: diameter,
          height: diameter,
          opacity: fade,
          transform: [{ rotate: turn.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }]
        }}
      >
        {Array.from({ length: 40 }, (_, i) => {
          const angle = (((i / 39) * 320 - 70) * Math.PI) / 180
          return (
            <View
              key={i}
              style={{
                position: 'absolute',
                width: stroke,
                height: stroke,
                borderRadius: stroke / 2,
                left: (diameter - stroke) / 2 + radius * Math.cos(angle),
                top: (diameter - stroke) / 2 + radius * Math.sin(angle),
                backgroundColor: ink,
                opacity: (i + 1) / 40
              }}
            />
          )
        })}
      </Animated.View>
    </View>
  )
}
