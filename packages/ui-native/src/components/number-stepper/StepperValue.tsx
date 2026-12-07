import { useLayoutEffect, useRef, useState } from 'react'
import { Animated, Easing, Platform, StyleSheet, View } from 'react-native'
import { useReducedMotion } from '../../motion/useReducedMotion.ts'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'

export function StepperValue({ value, label, text }: { value: number; label: string; text: string }) {
  const { text: color } = useNativeColors()
  const reduced = useReducedMotion()
  const [phase] = useState(() => new Animated.Value(1))
  const previous = useRef({ value, text })
  const [outgoing, setOutgoing] = useState<{ text: string; distance: number } | null>(null)

  useLayoutEffect(() => {
    const last = previous.current
    previous.current = { value, text }
    if (last.value === value || reduced) {
      setOutgoing(null)
      phase.setValue(1)
      return
    }
    setOutgoing({ text: last.text, distance: value > last.value ? 16 : -16 })
    phase.setValue(0)
    const motion = Animated.timing(phase, {
      toValue: 1,
      duration: 400,
      easing: Easing.bezier(0.175, 0.885, 0.32, 1.275),
      useNativeDriver: Platform.OS !== 'web',
      isInteraction: false
    })
    motion.start(({ finished }) => {
      if (finished) setOutgoing(null)
    })
    return () => motion.stop()
  }, [phase, reduced, text, value])

  function frame(from: number, to: number) {
    return phase.interpolate({ inputRange: [0, 1], outputRange: [from, to] })
  }
  return (
    <View style={styles.viewport}>
      {outgoing && !reduced && (
        <Animated.Text
          aria-hidden
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={[
            styles.value,
            styles.outgoing,
            {
              color,
              opacity: frame(1, 0),
              transform: [{ translateY: frame(0, -outgoing.distance) }, { scale: frame(1, 0.7) }]
            }
          ]}
        >
          {outgoing.text}
        </Animated.Text>
      )}
      <Animated.Text
        accessibilityLabel={label}
        accessibilityLiveRegion="polite"
        style={[
          styles.value,
          { color },
          outgoing &&
            !reduced && {
              opacity: phase,
              transform: [{ translateY: frame(outgoing.distance, 0) }, { scale: frame(0.7, 1) }]
            }
        ]}
      >
        {text}
      </Animated.Text>
    </View>
  )
}
const styles = StyleSheet.create({
  viewport: { alignItems: 'center' },
  outgoing: { position: 'absolute' },
  value: {
    minWidth: 24,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '500',
    textAlign: 'center',
    fontVariant: ['tabular-nums']
  }
})
