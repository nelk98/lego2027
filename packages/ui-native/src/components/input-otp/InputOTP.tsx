import { useReducedMotion } from '../../motion/useReducedMotion.ts'
import { OTPSlotContent } from './OTPSlotContent.tsx'
import { Fragment, useState } from 'react'
import { TextInput, View, StyleSheet, type TextInputProps } from 'react-native'
import { useFieldValue } from '../text-field/useFieldValue.ts'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'

export interface InputOTPProps extends Omit<TextInputProps, 'children' | 'multiline'> {
  disabled?: boolean
  invalid?: boolean
  /** 校验完整输入，清空始终允许。 */
  pattern?: RegExp
  /** 每组格数；提供正整数时，在相邻分组之间显示短横线。 */
  groupSize?: number
  pasteTransformer?: (text: string) => string
  /** 用户输入从未填满变为填满时触发。 */
  onComplete?: (code: string) => void
}
export function InputOTP({
  value,
  defaultValue = '',
  maxLength = 6,
  pattern,
  groupSize = 0,
  pasteTransformer,
  onComplete,
  onChangeText,
  disabled = false,
  editable = true,
  invalid,
  style,
  onFocus,
  onBlur,
  secureTextEntry,
  placeholder,
  ...props
}: InputOTPProps) {
  const reduced = useReducedMotion()
  const colors = useNativeColors()
  const [code, change] = useFieldValue(value, defaultValue, onChangeText)
  const [focused, setFocused] = useState(false)
  const length = Number.isFinite(maxLength) ? Math.max(1, Math.floor(maxLength)) : 6
  function edit(text: string) {
    if (disabled || !editable) return
    const pasted = text.length > code.length + 1
    // 短信可能包含整句文字；也兼容分组数字或字母验证码。
    let candidate = text
    if (pasted) {
      const digits = text.match(new RegExp('(?:^|[^0-9])([0-9]{' + length + '})(?![0-9])'))
      candidate = pasteTransformer ? pasteTransformer(text) : (digits?.[1] ?? text.replace(/[\s-]/g, ''))
    }
    const next = candidate.slice(0, length)
    if (next && pattern && !new RegExp(pattern.source, pattern.flags).test(next)) return
    if (next === code) return
    change(next)
    if (next.length === length && code.length < length) onComplete?.(next)
  }
  return (
    <View style={[styles.group, (disabled || !editable) && styles.disabled]}>
      <View
        style={styles.cells}
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        {Array.from({ length }, (_, i) => (
          <Fragment key={i}>
            {groupSize > 0 && Number.isInteger(groupSize) && i > 0 && i % groupSize === 0 && (
              <View style={[styles.separator, { backgroundColor: colors.separator }]} />
            )}
            <View
              style={[
                styles.cell,
                {
                  outlineWidth: invalid || (focused && i === Math.min(code.length, length - 1)) ? 2 : 0,
                  boxShadow: colors.fieldShadow,
                  outlineStyle: 'solid',
                  outlineColor: invalid ? colors.danger : colors.accent,
                  backgroundColor: colors.field
                }
              ]}
            >
              <OTPSlotContent
                value={code[i]}
                placeholder={placeholder?.[i]}
                active={focused && i === code.length}
                reduced={reduced}
                secure={secureTextEntry}
              />
            </View>
          </Fragment>
        ))}
      </View>
      <TextInput
        accessibilityLabel="验证码"
        autoComplete="one-time-code"
        textContentType="oneTimeCode"
        inputMode="numeric"
        autoCorrect={false}
        {...props}
        editable={editable && !disabled}
        accessibilityState={{ ...props.accessibilityState, disabled: disabled || !editable }}
        secureTextEntry={secureTextEntry}
        value={code.slice(0, length)}
        onChangeText={edit}
        selection={{ start: Math.min(code.length, length), end: Math.min(code.length, length) }}
        caretHidden
        onFocus={event => {
          setFocused(true)
          onFocus?.(event)
        }}
        onBlur={event => {
          setFocused(false)
          onBlur?.(event)
        }}
        style={[styles.input, style]}
      />
    </View>
  )
}
const styles = StyleSheet.create({
  group: { position: 'relative' },
  cells: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cell: {
    width: 44,
    flexShrink: 1,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    borderCurve: 'continuous'
  },
  separator: { width: 8, height: 2, borderRadius: 1, opacity: 0.5 },
  input: { ...StyleSheet.absoluteFillObject, opacity: 0.02, color: 'transparent', backgroundColor: 'transparent' },
  disabled: { opacity: 0.5 }
})
