import { useState, type ReactNode } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { Input, type InputProps } from '../input/Input.tsx'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'

export interface InputGroupProps extends InputProps {
  prefix?: ReactNode
  suffix?: ReactNode
}
export function InputGroup({ prefix, suffix, style, ...props }: InputGroupProps) {
  const colors = useNativeColors()
  const [prefixWidth, setPrefixWidth] = useState(0)
  const [suffixWidth, setSuffixWidth] = useState(0)
  const renderAffix = (content: ReactNode, edge: 'start' | 'end', setWidth: (width: number) => void) => {
    if (content == null || typeof content === 'boolean') return null
    return (
      <View
        onLayout={event => setWidth(event.nativeEvent.layout.width)}
        pointerEvents="box-none"
        style={[styles.affix, styles[edge], props.disabled && styles.disabled]}
      >
        {typeof content === 'string' || typeof content === 'number' ? (
          <Text style={{ color: colors.muted }}>{content}</Text>
        ) : (
          content
        )}
      </View>
    )
  }
  // 由完整宽度的 Input 绘制背景与焦点环。两侧内容的实测宽度为输入文字留出空间。
  return (
    <View>
      {renderAffix(prefix, 'start', setPrefixWidth)}
      <Input
        {...props}
        style={[
          prefix != null && typeof prefix !== 'boolean' && prefixWidth > 0 && { paddingStart: prefixWidth },
          suffix != null && typeof suffix !== 'boolean' && suffixWidth > 0 && { paddingEnd: suffixWidth },
          style
        ]}
      />
      {renderAffix(suffix, 'end', setSuffixWidth)}
    </View>
  )
}
const styles = StyleSheet.create({
  affix: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    zIndex: 1,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center'
  },
  start: { start: 0 },
  end: { end: 0 },
  disabled: { opacity: 0.5 }
})
