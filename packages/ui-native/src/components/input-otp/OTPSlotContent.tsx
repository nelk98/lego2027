import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Animated, Easing, StyleSheet, Text } from 'react-native'
import { fieldNativeDriver } from '../control-field/useIndicatorMotion.ts'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'

function Caret({ reduced }: { reduced: boolean }) {
  const colors = useNativeColors()
  const [pulse] = useState(() => new Animated.Value(1))
  useEffect(() => {
    pulse.setValue(1)
    if (reduced) return
    const config = {
      duration: 500,
      easing: Easing.inOut(Easing.quad),
      useNativeDriver: fieldNativeDriver,
      isInteraction: false
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { ...config, toValue: 0 }),
        Animated.timing(pulse, { ...config, toValue: 1 })
      ])
    )
    loop.start()
    return () => loop.stop()
  }, [pulse, reduced])
  return (
    <Animated.View
      style={[
        styles.caret,
        {
          backgroundColor: colors.muted,
          opacity: pulse,
          transform: [{ scaleY: pulse.interpolate({ inputRange: [0, 1], outputRange: [16 / 18, 1] }) }]
        }
      ]}
    />
  )
}

export function OTPSlotContent({
  value,
  placeholder,
  active,
  reduced,
  secure
}: {
  value?: string
  placeholder?: string
  active: boolean
  reduced: boolean
  secure?: boolean
}) {
  const colors = useNativeColors()
  const [progress] = useState(() => new Animated.Value(value && reduced ? 1 : 0))
  const [opacity] = useState(() => new Animated.Value(value && reduced ? 1 : 0))
  const last = useRef(value)
  const [exiting, setExiting] = useState(false)
  useLayoutEffect(() => {
    if (value) last.current = value
    if (reduced || (!value && !last.current)) {
      progress.setValue(Number(!!value))
      opacity.setValue(Number(!!value))
      setExiting(false)
      if (!value) last.current = undefined
      return
    }
    setExiting(!value)
    if (value) {
      progress.setValue(0)
      opacity.setValue(0)
    }
    const config = { useNativeDriver: fieldNativeDriver, isInteraction: false }
    const flip = Animated.parallel([
      Animated.timing(progress, {
        ...config,
        toValue: value ? 1 : 2,
        duration: 250,
        easing: value ? Easing.bezier(0, 0.75, 0.5, 0.9) : Easing.bezier(0.6, 0.1, 0.4, 0.8)
      }),
      Animated.timing(opacity, { ...config, toValue: Number(!!value), duration: value ? 250 : 100 })
    ])
    flip.start(({ finished }) => {
      if (finished && !value) {
        last.current = undefined
        setExiting(false)
      }
    })
    return () => flip.stop()
  }, [value, reduced, progress, opacity])
  return (
    <>
      {!value && !!placeholder && <Text style={[styles.digit, { color: colors.muted }]}>{placeholder}</Text>}
      {(!!value || exiting) && (
        <Animated.Text
          style={[
            styles.digit,
            styles.value,
            {
              color: colors.text,
              opacity,
              transform: [
                { perspective: 500 },
                { rotateX: progress.interpolate({ inputRange: [0, 1, 2], outputRange: ['-90deg', '0deg', '90deg'] }) }
              ]
            }
          ]}
        >
          {secure ? '•' : value || last.current}
        </Animated.Text>
      )}
      {active && <Caret reduced={reduced} />}
    </>
  )
}
const styles = StyleSheet.create({
  digit: { fontSize: 18, fontWeight: '600' },
  value: { position: 'absolute' },
  caret: { position: 'absolute', width: 2, height: 18, borderRadius: 1 }
})
