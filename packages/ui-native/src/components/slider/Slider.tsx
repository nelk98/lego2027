import { Slider as NativeSlider } from 'heroui-native/slider'
import { useRef } from 'react'
import { StyleSheet, type ViewProps } from 'react-native'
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

export function Slider<T extends SliderValue = number>({
  value,
  defaultValue,
  minValue = 0,
  maxValue = 100,
  step = 1,
  orientation = 'horizontal',
  disabled = false,
  onChange,
  onChangeEnd,
  accessibilityLabel = '数值',
  style,
  ...props
}: SliderProps<T>) {
  const min = Number.isFinite(minValue) ? minValue : 0
  const max = Number.isFinite(maxValue) ? Math.max(min, maxValue) : min
  const interval = Number.isFinite(step) && step > 0 ? step : 1
  const [raw, change] = useFieldValue<SliderValue>(value, defaultValue ?? min, next => onChange?.(next as T))
  const gestureValue = useRef<T | undefined>(undefined)
  const range = Array.isArray(raw)
  const normalize = (number: number) => Math.min(max, Math.max(min, Number.isFinite(number) ? number : min))
  const normalized = (Array.isArray(raw) ? raw : [raw]).map(normalize).sort((a, b) => a - b)
  const output = (values: number[]) => (range ? values : values[0]) as T
  function ordered(next: SliderValue) {
    return (Array.isArray(next) ? [...next].sort((a, b) => a - b) : next) as T
  }
  // 官方提供触摸手势；原生读屏器的增减动作使用相同步长与相邻滑块边界。
  function adjust(index: number, action: string) {
    if (disabled || (action !== 'increment' && action !== 'decrement')) return
    const candidate = normalized[index] + (action === 'increment' ? interval : -interval)
    const snapped =
      candidate >= max ? max : Number((min + Math.round((candidate - min) / interval) * interval).toPrecision(14))
    const next = Math.max(normalized[index - 1] ?? min, Math.min(normalized[index + 1] ?? max, snapped))
    const result = output(normalized.map((n, i) => (i === index ? next : n)))
    if (next !== normalized[index]) change(result)
    onChangeEnd?.(result)
  }
  return (
    <NativeSlider
      {...props}
      key={range ? 'range' : 'single'}
      value={output(normalized)}
      minValue={min}
      maxValue={max}
      step={interval}
      orientation={orientation}
      isDisabled={disabled || normalized.length === 0}
      onChange={next => {
        const result = ordered(next)
        const previous = gestureValue.current ?? output(normalized)
        if (
          Array.isArray(result) &&
          Array.isArray(previous) &&
          result.length === previous.length &&
          result.every((n, i) => n === previous[i])
        )
          return
        gestureValue.current = result
        change(result)
      }}
      onChangeEnd={next => {
        // 受控调用方可以延迟回写；拖动结束时仍需提交本次交互请求的数值。
        const result = gestureValue.current ?? ordered(next)
        gestureValue.current = undefined
        onChangeEnd?.(result)
      }}
      style={[orientation === 'vertical' ? styles.vertical : styles.horizontal, style]}
    >
      <NativeSlider.Track>
        <NativeSlider.Fill />
        {normalized.map((_, index) => (
          <NativeSlider.Thumb
            key={index}
            index={index}
            accessible
            accessibilityRole="adjustable"
            accessibilityLabel={normalized.length > 1 ? accessibilityLabel + ' ' + (index + 1) : accessibilityLabel}
            accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
            onAccessibilityAction={e => adjust(index, e.nativeEvent.actionName)}
          />
        ))}
      </NativeSlider.Track>
    </NativeSlider>
  )
}
const styles = StyleSheet.create({
  horizontal: { height: 44, justifyContent: 'center' },
  vertical: { height: 180, width: 44, alignItems: 'center' }
})
