import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { StyleSheet, View, type ViewProps } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
import { PressableFeedback } from '../pressable-feedback/PressableFeedback.tsx'
import { StepperValue } from './StepperValue.tsx'

export interface NumberStepperProps extends Omit<ViewProps, 'children'> {
  /** 传入 value 后由父组件提交新值。 */
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  minValue?: number
  maxValue?: number
  /** 有限正数。无效步长、颠倒的范围或禁用状态都会禁用按钮。 */
  step?: number
  disabled?: boolean
  formatValue?: (value: number) => string
}

function StepButton({
  increment,
  disabled,
  onStep,
  label
}: {
  increment: boolean
  disabled: boolean
  onStep: () => void
  label: string
}) {
  const colors = useNativeColors()
  const repeat = useRef<ReturnType<typeof setInterval> | undefined>(undefined)
  const action = useRef(onStep)
  useLayoutEffect(() => {
    action.current = onStep
  }, [onStep])
  function stop() {
    if (repeat.current !== undefined) clearInterval(repeat.current)
    repeat.current = undefined
  }
  useEffect(() => {
    if (disabled) stop()
    return stop
  }, [disabled])
  return (
    <PressableFeedback
      feedbackVariant="scale"
      pressedScale={0.95}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      hitSlop={3}
      onPress={onStep}
      onLongPress={() => {
        stop()
        action.current()
        repeat.current = setInterval(() => action.current(), 120)
      }}
      onPressOut={stop}
      style={[styles.button, { backgroundColor: colors.field, boxShadow: colors.fieldShadow }]}
    >
      <View style={styles.glyph} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
        <View style={[styles.stroke, { backgroundColor: colors.text }]} />
        {increment && <View style={[styles.stroke, styles.vertical, { backgroundColor: colors.text }]} />}
      </View>
    </PressableFeedback>
  )
}

export function NumberStepper({
  value,
  defaultValue = 0,
  onValueChange,
  minValue = -Infinity,
  maxValue = Infinity,
  step = 1,
  disabled = false,
  formatValue,
  accessibilityLabel = '数量',
  style,
  ...props
}: NumberStepperProps) {
  const colors = useNativeColors()
  const [local, setLocal] = useState(defaultValue)
  const initial = value ?? local
  const valid = Number.isFinite(initial) && minValue <= maxValue && minValue < Infinity && maxValue > -Infinity
  const current = valid ? Math.min(maxValue, Math.max(minValue, initial)) : 0
  const locked = disabled || !valid || !Number.isFinite(step) || step <= 0
  function change(direction: number) {
    if (locked) return
    // 使用有效数位去除十进制步长累加时产生的浮点尾差。
    const next = Math.min(maxValue, Math.max(minValue, Number((current + step * direction).toPrecision(15))))
    if (next === current || !Number.isFinite(next)) return
    if (value === undefined) setLocal(next)
    onValueChange?.(next)
  }
  return (
    <View {...props} style={[styles.group, { backgroundColor: colors.defaultFill }, style]}>
      <StepButton
        increment={false}
        label={'减少' + accessibilityLabel}
        disabled={locked || current <= minValue}
        onStep={() => change(-1)}
      />
      <StepperValue value={current} text={formatValue?.(current) ?? String(current)} label={accessibilityLabel} />
      <StepButton
        increment
        label={'增加' + accessibilityLabel}
        disabled={locked || current >= maxValue}
        onStep={() => change(1)}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  group: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 8, padding: 2, borderRadius: 24 },
  button: { padding: 10, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  glyph: { width: 18, height: 18, alignItems: 'center', justifyContent: 'center' },
  stroke: { position: 'absolute', width: 14, height: 1.6, borderRadius: 1 },
  vertical: { transform: [{ rotate: '90deg' }] }
})
