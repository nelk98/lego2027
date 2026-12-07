import { useState } from 'react'
import type { PressableProps, StyleProp, ViewStyle } from 'react-native'

/** 上游将 style 合并到数组中。先解析 Lego 的状态回调，避免把函数嵌入原生样式数组。 */
export function usePressProps(
  { style, onPressIn, onPressOut, onHoverIn, onHoverOut, onFocus, onBlur, testOnly_pressed, disabled }: PressableProps,
  trackChildren = false
) {
  const [pressed, setPressed] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const state = { pressed: !disabled && (pressed || Boolean(testOnly_pressed)), hovered, focused }
  const dynamic = typeof style === 'function' || trackChildren
  const props: Pick<PressableProps, 'onPressIn' | 'onPressOut' | 'onHoverIn' | 'onHoverOut' | 'onFocus' | 'onBlur'> & {
    style: StyleProp<ViewStyle>
  } = {
    style: typeof style === 'function' ? style(state) : style,
    onPressIn: dynamic
      ? event => {
          setPressed(true)
          onPressIn?.(event)
        }
      : onPressIn,
    onPressOut: dynamic
      ? event => {
          setPressed(false)
          onPressOut?.(event)
        }
      : onPressOut,
    onHoverIn: dynamic
      ? event => {
          setHovered(true)
          onHoverIn?.(event)
        }
      : onHoverIn,
    onHoverOut: dynamic
      ? event => {
          setHovered(false)
          onHoverOut?.(event)
        }
      : onHoverOut,
    onFocus: dynamic
      ? event => {
          setFocused(true)
          onFocus?.(event)
        }
      : onFocus,
    onBlur: dynamic
      ? event => {
          setFocused(false)
          onBlur?.(event)
        }
      : onBlur
  }
  return { state, props }
}
