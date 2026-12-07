import { useLayoutEffect, useRef, useState } from 'react'
import { Animated, Easing, StyleSheet, type TextProps } from 'react-native'
import { useReducedMotion } from '../../motion/useReducedMotion.ts'
import { fieldNativeDriver } from '../control-field/useIndicatorMotion.ts'

/** 隐藏时保留最后一帧的文案至淡出结束；辅助技术立刻忽略它。 */
export function FadingFieldText({
  visible,
  exitDuration,
  children,
  style,
  ...props
}: TextProps & { visible: boolean; exitDuration: number }) {
  const reduced = useReducedMotion()
  const [opacity] = useState(() => new Animated.Value(visible && reduced ? 1 : 0))
  const [mounted, setMounted] = useState(visible)
  const content = useRef(children)
  useLayoutEffect(() => {
    if (visible) content.current = children
  }, [visible, children])
  useLayoutEffect(() => {
    if (reduced) {
      opacity.setValue(Number(visible))
      setMounted(visible)
      return
    }
    if (visible) setMounted(true)
    const fade = Animated.timing(opacity, {
      toValue: Number(visible),
      duration: visible ? 150 : exitDuration,
      easing: Easing.out(Easing.ease),
      useNativeDriver: fieldNativeDriver,
      isInteraction: false
    })
    fade.start(({ finished }) => {
      if (finished && !visible) setMounted(false)
    })
    return () => fade.stop()
  }, [visible, exitDuration, reduced, opacity])
  if (!visible && (!mounted || reduced)) return null
  const targetOpacity = StyleSheet.flatten(style)?.opacity ?? 1
  const fadeOpacity =
    typeof targetOpacity !== 'number'
      ? targetOpacity
      : targetOpacity === 1
        ? opacity
        : opacity.interpolate({ inputRange: [0, 1], outputRange: [0, targetOpacity] })
  return (
    <Animated.Text
      {...props}
      accessibilityElementsHidden={!visible || props.accessibilityElementsHidden}
      importantForAccessibility={visible ? props.importantForAccessibility : 'no-hide-descendants'}
      style={[style, { opacity: fadeOpacity }]}
    >
      {visible ? children : content.current}
    </Animated.Text>
  )
}
