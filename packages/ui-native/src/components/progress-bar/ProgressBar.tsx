import { useEffect, useState } from 'react'
import { Animated, Easing, Platform, I18nManager, StyleSheet, Text, View, type ViewProps } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'

import { useReducedMotion } from '../../motion/useReducedMotion.ts'

export interface ProgressBarProps extends Omit<ViewProps, 'children'> {
  label?: string
  /** 超出范围时取最近边界。空范围或非有限输入显示为 0%。 */
  value?: number
  minValue?: number
  maxValue?: number
  /** 未知总量时显示循环指示器，并隐藏百分比。 */
  indeterminate?: boolean
}

function IndeterminateFill({ color, width }: { color: string; width: number }) {
  const [phase] = useState(() => new Animated.Value(0))
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced || !width) return
    phase.setValue(0)
    const loop = Animated.loop(
      Animated.timing(phase, {
        toValue: 1,
        duration: 1500,
        easing: Easing.bezier(0.65, 0, 0.35, 1),
        useNativeDriver: Platform.OS !== 'web',
        isInteraction: false
      })
    )
    loop.start()
    return () => loop.stop()
  }, [phase, reduced, width])
  const direction = I18nManager.isRTL ? -1 : 1
  const translateX = phase.interpolate({
    inputRange: [0, 1],
    outputRange: [-width * 0.4 * direction, width * direction]
  })
  return (
    <Animated.View
      style={[
        styles.fill,
        { backgroundColor: color, width: '40%', transform: [{ translateX: reduced ? 0 : translateX }] }
      ]}
    />
  )
}

function DeterminateFill({ percentage, color }: { percentage: number; color: string }) {
  const reduced = useReducedMotion()
  const [progress] = useState(() => new Animated.Value(percentage))
  useEffect(() => {
    if (reduced) {
      progress.setValue(percentage)
      return
    }
    // 百分比宽度参与布局，需要 JS 驱动。
    const animation = Animated.timing(progress, {
      toValue: percentage,
      duration: 300,
      useNativeDriver: false,
      isInteraction: false
    })
    animation.start()
    return () => animation.stop()
  }, [percentage, progress, reduced])
  const width = progress.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] })
  return <Animated.View style={[styles.fill, { backgroundColor: color, width }]} />
}

export function ProgressBar({
  value = 0,
  minValue = 0,
  maxValue = 100,
  label,
  indeterminate = false,
  style,
  ...props
}: ProgressBarProps) {
  const colors = useNativeColors()
  const [width, setWidth] = useState(0)
  const valid = Number.isFinite(minValue) && Number.isFinite(maxValue) && maxValue > minValue && Number.isFinite(value)
  const percentage = valid ? Math.max(0, Math.min(100, ((value - minValue) / (maxValue - minValue)) * 100)) : 0
  const rounded = Math.round(percentage)
  const valueText = rounded + '%'
  // RN Web 通过独立的 ARIA 属性输出范围，原生读屏使用同一组 accessibilityValue。
  const range =
    props.accessibilityValue ?? (indeterminate ? undefined : { min: 0, max: 100, now: rounded, text: valueText })
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityState={{ busy: indeterminate }}
      accessibilityValue={range}
      aria-valuemin={range?.min}
      aria-valuemax={range?.max}
      aria-valuenow={range?.now}
      aria-valuetext={range?.text}
      {...props}
      style={[styles.stack, style]}
    >
      <View style={styles.labels}>
        {label && <Text style={{ color: colors.text }}>{label}</Text>}
        {!indeterminate && <Text style={{ color: colors.muted }}>{valueText}</Text>}
      </View>
      <View
        onLayout={event => setWidth(event.nativeEvent.layout.width)}
        style={[styles.track, { backgroundColor: colors.border }]}
      >
        {indeterminate ? (
          <IndeterminateFill color={colors.accent} width={width} />
        ) : (
          <DeterminateFill percentage={percentage} color={colors.accent} />
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  stack: { gap: 6 },
  labels: { flexDirection: 'row', justifyContent: 'space-between' },
  track: { height: 8, borderRadius: 4, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 4 }
})
