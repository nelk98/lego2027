import { Fragment } from 'react'
import { InputOTP as NativeOTP } from 'heroui-native/input-otp'
import { StyleSheet, type TextInputProps } from 'react-native'
import { useFieldValue } from '../text-field/useFieldValue.ts'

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
  onChangeText,
  maxLength = 6,
  groupSize = 0,
  disabled = false,
  editable = true,
  invalid,
  pattern,
  pasteTransformer,
  onComplete,
  secureTextEntry,
  placeholder,
  placeholderTextColor,
  style,
  inputMode = 'numeric',
  onFocus,
  onBlur,
  accessibilityState,
  ...props
}: InputOTPProps) {
  const length = Number.isFinite(maxLength) ? Math.max(1, Math.floor(maxLength)) : 6
  const size = Number.isInteger(groupSize) && groupSize > 0 ? groupSize : length
  const [code, change] = useFieldValue(value, defaultValue, onChangeText)
  const locked = disabled || !editable
  function edit(next: string) {
    if (locked || next === code || (next && pattern && !new RegExp(pattern).test(next))) return
    change(next)
    if (next.length === length && code.length < length) onComplete?.(next)
  }
  function paste(text: string) {
    const digits = text.match(new RegExp('(?:^|[^0-9])([0-9]{' + length + '})(?![0-9])'))
    return digits?.[1] ?? text.replace(/[\s-]/g, '')
  }
  // 1.0.11 的宿主键入长度限制先于粘贴转换；由组件处理截断，以保留整段短信。
  // Web 未提供原生平台的透明输入样式，明确保留覆盖层以免原文透出。
  const textInputProps = {
    ...props,
    accessibilityLabel: props.accessibilityLabel ?? '验证码',
    accessibilityState: { ...accessibilityState, disabled: locked },
    secureTextEntry,
    maxLength: undefined,
    style: [styles.overlay, style]
  }
  return (
    <NativeOTP
      value={code.slice(0, length)}
      onChange={edit}
      maxLength={length}
      isDisabled={locked}
      isInvalid={invalid}
      pasteTransformer={pasteTransformer ?? paste}
      inputMode={inputMode}
      onFocus={onFocus}
      onBlur={onBlur}
      placeholder={placeholder}
      placeholderTextColor={placeholderTextColor}
      textInputProps={textInputProps}
    >
      {Array.from({ length: Math.ceil(length / size) }, (_, group) => (
        <Fragment key={group}>
          {group > 0 && <NativeOTP.Separator />}
          <NativeOTP.Group
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            style={styles.shrink}
          >
            {Array.from({ length: Math.min(size, length - group * size) }, (_, i) => {
              const index = group * size + i
              return (
                <NativeOTP.Slot key={index} index={index} style={styles.shrink}>
                  {secureTextEntry ? (
                    <>
                      <NativeOTP.SlotPlaceholder />
                      <NativeOTP.SlotValue>{code[index] ? '•' : ''}</NativeOTP.SlotValue>
                      <NativeOTP.SlotCaret />
                    </>
                  ) : undefined}
                </NativeOTP.Slot>
              )
            })}
          </NativeOTP.Group>
        </Fragment>
      ))}
    </NativeOTP>
  )
}
const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  overlay: { ...StyleSheet.absoluteFillObject, opacity: 0.02, color: 'transparent', backgroundColor: 'transparent' }
})
