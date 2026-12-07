import { useEffect, useRef, useState, type Ref } from 'react'
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  StyleSheet,
  View,
  type GestureResponderEvent,
  type PressableProps
} from 'react-native'
import { useReducedMotion } from '../../motion/useReducedMotion.ts'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)
const nativeDriver = Platform.OS !== 'web'

export interface PressableFeedbackProps extends PressableProps {
  ref?: Ref<View>
  feedbackVariant?: 'scale-highlight' | 'scale-ripple' | 'scale' | 'none'
  /** 按住时的缩放比例。未设置时根据控件宽度调整缩放幅度。 */
  pressedScale?: number
  isDisabled?: boolean
}

function time(value: Animated.Value, toValue: number, duration: number, useNativeDriver = nativeDriver) {
  Animated.timing(value, {
    toValue,
    duration,
    easing: Easing.out(Easing.ease),
    useNativeDriver,
    isInteraction: false
  }).start()
}

function makeRipple() {
  return { progress: new Animated.Value(2), x: 0, y: 0, radius: 0, duration: 750 }
}

/** 供 Button 在标签下方绘制与按钮变体一致的按压颜色。 */
export function FeedbackHost({
  feedbackVariant = 'scale-highlight',
  pressedScale,
  isDisabled,
  disabled,
  accessibilityState,
  style,
  children,
  onLayout,
  onPressIn,
  onPressOut,
  testOnly_pressed,
  onHoverIn,
  onHoverOut,
  onFocus,
  onBlur,
  buttonOverlay,
  ...props
}: PressableFeedbackProps & { buttonOverlay?: string }) {
  const colors = useNativeColors()
  const reduced = useReducedMotion()
  const inactive = Boolean(disabled || isDisabled)
  const enabled = !inactive && !reduced && feedbackVariant !== 'none'
  const rippleEnabled = enabled && feedbackVariant === 'scale-ripple' && Platform.OS !== 'android'
  const [pressed, setPressed] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const pressState = { pressed: !inactive && (Boolean(testOnly_pressed) || pressed), hovered, focused }
  const [stringScale] = useState(() => new Animated.Value(1))
  const [scale] = useState(() => new Animated.Value(1))
  const [highlight] = useState(() => new Animated.Value(0))
  const [ripples] = useState(() => [makeRipple(), makeRipple()])
  const activeRipple = useRef(0)
  const layout = useRef({ width: 0, height: 0 })
  const flat = StyleSheet.flatten(typeof style === 'function' ? style(pressState) : style) ?? {}
  const stringTransform = typeof flat.transform === 'string' ? flat.transform : undefined
  const scaleValue = stringTransform ? stringScale : scale
  const scaleStyle = stringTransform
    ? stringScale.interpolate({
        inputRange: [0, 1],
        outputRange: [stringTransform + ' scale(0)', stringTransform + ' scale(1)']
      })
    : [...(Array.isArray(flat.transform) ? flat.transform : []), { scale }]
  const tone = buttonOverlay ?? colors.text
  const strength = buttonOverlay ? 1 : 0.1
  useEffect(() => {
    return () => {
      scale.stopAnimation()
      stringScale.stopAnimation()
      highlight.stopAnimation()
      ripples.forEach(layer => layer.progress.stopAnimation())
    }
  }, [scale, stringScale, highlight, ripples])
  useEffect(() => {
    if (!enabled) {
      scale.setValue(1)
      stringScale.setValue(1)
      highlight.setValue(0)
      ripples.forEach(layer => layer.progress.setValue(2))
    }
    if (inactive) setPressed(false)
  }, [enabled, inactive, scale, stringScale, highlight, ripples])
  function pressIn(event: GestureResponderEvent) {
    setPressed(true)
    if (enabled) {
      const { width, height } = layout.current
      time(scaleValue, pressedScale ?? Math.max(0.8, 1 - 4.5 / (width || 300)), 300, nativeDriver && !stringTransform)
      if (feedbackVariant === 'scale-highlight') time(highlight, strength, 200)
      if (rippleEnabled) {
        activeRipple.current = 1 - activeRipple.current
        const layer = ripples[activeRipple.current]
        const diagonal = Math.hypot(width, height)
        layer.x = Number.isFinite(event.nativeEvent.locationX) ? event.nativeEvent.locationX : width / 2
        layer.y = Number.isFinite(event.nativeEvent.locationY) ? event.nativeEvent.locationY : height / 2
        layer.radius = diagonal * 1.25
        layer.duration = Math.max(750, Math.min(2000, (1000 * diagonal) / 450))
        layer.progress.setValue(0)
        time(layer.progress, 1, layer.duration)
      }
    }
    onPressIn?.(event)
  }
  function pressOut(event: GestureResponderEvent) {
    setPressed(false)
    if (enabled) {
      time(scaleValue, 1, 300, nativeDriver && !stringTransform)
      if (feedbackVariant === 'scale-highlight') time(highlight, 0, 200)
      if (rippleEnabled) {
        const layer = ripples[activeRipple.current]
        time(layer.progress, 2, layer.duration)
      }
    }
    onPressOut?.(event)
  }
  const mask =
    enabled && (feedbackVariant === 'scale-highlight' || rippleEnabled) ? (
      <View
        pointerEvents="none"
        accessible={false}
        importantForAccessibility="no-hide-descendants"
        accessibilityElementsHidden
        style={[
          StyleSheet.absoluteFill,
          {
            overflow: 'hidden',
            borderRadius: flat.borderRadius,
            borderTopLeftRadius: flat.borderTopLeftRadius,
            borderTopRightRadius: flat.borderTopRightRadius,
            borderBottomLeftRadius: flat.borderBottomLeftRadius,
            borderBottomRightRadius: flat.borderBottomRightRadius
          }
        ]}
      >
        {feedbackVariant === 'scale-highlight' ? (
          <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: tone, opacity: highlight }]} />
        ) : (
          ripples.map((layer, index) => (
            <Animated.View
              key={index}
              style={{
                position: 'absolute',
                left: layer.x - layer.radius,
                top: layer.y - layer.radius,
                width: 2 * layer.radius,
                height: 2 * layer.radius,
                borderRadius: layer.radius,
                backgroundColor: tone,
                opacity: layer.progress.interpolate({ inputRange: [0, 1, 2], outputRange: [0, strength, 0] }),
                transform: [{ scale: layer.progress.interpolate({ inputRange: [0, 1, 2], outputRange: [0, 1, 1] }) }]
              }}
            />
          ))
        )}
      </View>
    ) : null
  return (
    <AnimatedPressable
      accessibilityRole="button"
      android_ripple={
        enabled && feedbackVariant === 'scale-ripple' ? { color: buttonOverlay ?? colors.border + '55' } : undefined
      }
      {...props}
      testOnly_pressed={testOnly_pressed}
      disabled={inactive}
      accessibilityState={{ ...accessibilityState, disabled: inactive }}
      onLayout={event => {
        layout.current = event.nativeEvent.layout
        onLayout?.(event)
      }}
      onHoverIn={e => {
        if (Platform.OS === 'web') setHovered(true)
        onHoverIn?.(e)
      }}
      onHoverOut={e => {
        if (Platform.OS === 'web') setHovered(false)
        onHoverOut?.(e)
      }}
      onFocus={e => {
        if (Platform.OS === 'web') setFocused(true)
        onFocus?.(e)
      }}
      onBlur={e => {
        if (Platform.OS === 'web') setFocused(false)
        onBlur?.(e)
      }}
      onPressIn={pressIn}
      onPressOut={pressOut}
      style={[flat, inactive && { opacity: 0.45 }, enabled && { transform: scaleStyle }]}
    >
      {typeof children === 'function' ? (
        state => (
          <>
            {buttonOverlay && mask}
            {children(state)}
            {!buttonOverlay && mask}
          </>
        )
      ) : (
        <>
          {buttonOverlay && mask}
          {children}
          {!buttonOverlay && mask}
        </>
      )}
    </AnimatedPressable>
  )
}
export function PressableFeedback(props: PressableFeedbackProps) {
  return <FeedbackHost {...props} />
}
