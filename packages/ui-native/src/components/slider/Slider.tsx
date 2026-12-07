import { useReducedMotion } from '../../motion/useReducedMotion.ts'
import { SliderKnob } from './SliderKnob.tsx'
import { useRef, useState } from 'react'
import { I18nManager, StyleSheet, View, type GestureResponderEvent, type ViewProps } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
import { useFieldValue } from '../text-field/useFieldValue.ts'

export type SliderValue = number | number[]
export interface SliderProps<T extends SliderValue = number> extends Omit<ViewProps, 'children'> {
  /** 数组表示区间，各滑块从小到大排列，拖动时不能跨过相邻滑块。 */
  value?: T
  defaultValue?: T
  minValue?: number
  maxValue?: number
  step?: number
  disabled?: boolean
  orientation?: 'horizontal' | 'vertical'
  onChange?: (value: T) => void
  /** 点击、拖动或辅助功能调节结束时触发。 */
  onChangeEnd?: (value: T) => void
}

const thumbLength = 28
const clamp = (n: number, low: number, high: number) => Math.max(low, Math.min(high, n))

export function Slider<T extends SliderValue = number>({
  value,
  defaultValue,
  minValue = 0,
  maxValue = 100,
  step = 1,
  disabled = false,
  orientation = 'horizontal',
  onChange,
  onChangeEnd,
  accessibilityLabel = '数值',
  style,
  ...props
}: SliderProps<T>) {
  const colors = useNativeColors()
  const min = Number.isFinite(minValue) ? minValue : 0
  const max = Number.isFinite(maxValue) ? Math.max(min, maxValue) : min
  const interval = Number.isFinite(step) && step > 0 ? step : 1
  const [current, change] = useFieldValue<SliderValue>(value, defaultValue ?? min, next => onChange?.(next as T))
  const values = (Array.isArray(current) ? current : [current])
    .map(n => clamp(Number.isFinite(n) ? n : min, min, max))
    .sort((a, b) => a - b)
  const [size, setSize] = useState(0)
  const reduced = useReducedMotion()
  const [dragging, setDragging] = useState<number | null>(null)
  const active = useRef<number | null>(null)
  const draft = useRef<number[]>([])
  const choosingThumb = useRef(false)
  const vertical = orientation === 'vertical'
  const travel = Math.max(0, size - thumbLength)
  const position = (n: number) => (max === min ? 0 : (n - min) / (max - min)) * travel
  const output = (next: number[]) => (Array.isArray(current) ? next : next[0]) as T
  function update(index: number, raw: number) {
    const rawStep = raw >= max ? max : min + Math.round((raw - min) / interval) * interval
    const next = clamp(
      Number(rawStep.toPrecision(14)),
      draft.current[index - 1] ?? min,
      draft.current[index + 1] ?? max
    )
    if (next !== draft.current[index]) {
      draft.current = draft.current.map((n, i) => (i === index ? next : n))
      change(output(draft.current))
    }
  }
  function valueAt(event: GestureResponderEvent) {
    const { locationX, locationY } = event.nativeEvent
    const offset = vertical ? size - locationY : I18nManager.isRTL ? size - locationX : locationX
    return min + clamp((offset - thumbLength / 2) / travel, 0, 1) * (max - min)
  }
  function dragTo(raw: number) {
    let index = active.current
    if (index === null) return
    // 多个滑块重合时，首次移动的方向决定应拖动哪一端。
    if (choosingThumb.current && raw !== draft.current[index]) {
      if (raw > draft.current[index]) {
        while (draft.current[index + 1] === draft.current[index]) index++
      } else {
        while (draft.current[index - 1] === draft.current[index]) index--
      }
      active.current = index
      choosingThumb.current = false
    }
    setDragging(index)
    update(index, raw)
  }
  function start(event: GestureResponderEvent) {
    if (!travel || !values.length || disabled) return
    const raw = valueAt(event)
    active.current = values.reduce(
      (closest, n, i) => (Math.abs(n - raw) < Math.abs(values[closest] - raw) ? i : closest),
      0
    )
    draft.current = values
    choosingThumb.current = true
    dragTo(raw)
  }
  function finish() {
    if (active.current !== null) onChangeEnd?.(output(draft.current))
    active.current = null
    setDragging(null)
  }
  const startPosition = values.length > 1 ? position(values[0]) : 0
  const endPosition = values.length ? position(values[values.length - 1]) : 0
  return (
    <View
      {...props}
      style={[vertical ? styles.vertical : styles.horizontal, disabled && styles.disabled, style]}
      onLayout={event => {
        setSize(vertical ? event.nativeEvent.layout.height : event.nativeEvent.layout.width)
        props.onLayout?.(event)
      }}
      onStartShouldSetResponder={() => !disabled && travel > 0 && values.length > 0}
      onResponderGrant={start}
      onResponderMove={event => {
        if (!disabled && travel) dragTo(valueAt(event))
      }}
      onResponderRelease={finish}
      onResponderTerminate={finish}
      onResponderTerminationRequest={() => false}
    >
      <View
        pointerEvents="none"
        style={[
          styles.rail,
          vertical ? styles.verticalRail : styles.horizontalRail,
          { backgroundColor: colors.defaultFill }
        ]}
      >
        <View
          style={[
            styles.fill,
            { backgroundColor: colors.accent },
            vertical
              ? { bottom: startPosition, height: endPosition - startPosition + thumbLength, width: '100%' }
              : { start: startPosition, width: endPosition - startPosition + thumbLength, height: '100%' }
          ]}
        />
      </View>
      {values.map((n, i) => (
        <View
          key={i}
          pointerEvents="none"
          accessible
          accessibilityRole="adjustable"
          accessibilityLabel={values.length > 1 ? accessibilityLabel + ' ' + (i + 1) : accessibilityLabel}
          accessibilityState={{ disabled }}
          accessibilityValue={{ min: values[i - 1] ?? min, max: values[i + 1] ?? max, now: n }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={({ nativeEvent }) => {
            if (disabled || !['increment', 'decrement'].includes(nativeEvent.actionName)) return
            draft.current = values
            update(i, n + (nativeEvent.actionName === 'increment' ? interval : -interval))
            onChangeEnd?.(output(draft.current))
          }}
          style={[
            styles.thumb,
            { backgroundColor: colors.accent },
            vertical ? styles.verticalThumb : styles.horizontalThumb,
            vertical ? { bottom: position(n) } : { start: position(n) }
          ]}
        >
          <SliderKnob reduced={reduced} dragging={i === dragging && !disabled} />
        </View>
      ))}
    </View>
  )
}
const styles = StyleSheet.create({
  horizontal: { height: 44, justifyContent: 'center' },
  vertical: { height: 180, width: 44, alignItems: 'center' },
  disabled: { opacity: 0.5 },
  rail: { position: 'absolute', borderRadius: 12 },
  horizontalRail: { height: 20, left: 0, right: 0 },
  verticalRail: { width: 20, top: 0, bottom: 0 },
  fill: { position: 'absolute', borderRadius: 12 },
  thumb: { position: 'absolute', borderRadius: 12, padding: 2 },
  horizontalThumb: { width: thumbLength, height: 20 },
  verticalThumb: { height: thumbLength, width: 20 }
})
