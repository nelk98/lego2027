import { useEffect, useState, useRef } from 'react'
import {
  Animated,
  Platform,
  ScrollView,
  View,
  StyleSheet,
  type ScrollViewProps,
  type StyleProp,
  type ViewStyle
} from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
import { useReducedMotion } from '../../motion/useReducedMotion.ts'
export interface ScrollShadowProps extends ScrollViewProps {
  /** 阴影显示在滚动视口内侧，横向滚动使用左右边缘。 */
  orientation?: 'vertical' | 'horizontal'
  visibility?: 'auto' | 'top' | 'bottom' | 'left' | 'right' | 'both' | 'none'
  isEnabled?: boolean
  size?: number
  color?: string
  containerStyle?: StyleProp<ViewStyle>
}
export function ScrollShadow({
  visibility = 'auto',
  isEnabled = true,
  size = 50,
  color,
  containerStyle,
  orientation,
  horizontal = orientation === 'horizontal',
  onLayout,
  onContentSizeChange,
  onScroll,
  scrollEventThrottle = 16,
  ...props
}: ScrollShadowProps) {
  const c = useNativeColors()
  const metrics = useRef({ viewport: 0, content: 0, offset: 0 })
  const [edges, setEdges] = useState({ start: 0, end: 0 })
  function updateMetrics(partial: Partial<typeof metrics.current>) {
    const { viewport, content, offset } = Object.assign(metrics.current, partial)
    const overflows = viewport > 0 && content - viewport > 1
    const ramp = Math.max(1, size / 4)
    const start = overflows ? Math.max(0, Math.min(1, offset / ramp)) : 0
    const end = overflows ? Math.max(0, Math.min(1, (content - viewport - offset) / ramp)) : 0
    setEdges(previous => (previous.start === start && previous.end === end ? previous : { start, end }))
  }
  useEffect(() => {
    updateMetrics({})
  }, [size])
  const start = horizontal ? 'left' : 'top'
  const end = horizontal ? 'right' : 'bottom'
  return (
    <View style={[styles.frame, containerStyle]}>
      <ScrollView
        {...props}
        horizontal={horizontal}
        scrollEventThrottle={scrollEventThrottle}
        onLayout={e => {
          updateMetrics({ viewport: horizontal ? e.nativeEvent.layout.width : e.nativeEvent.layout.height })
          onLayout?.(e)
        }}
        onContentSizeChange={(w, h) => {
          updateMetrics({ content: horizontal ? w : h })
          onContentSizeChange?.(w, h)
        }}
        onScroll={e => {
          updateMetrics({ offset: horizontal ? e.nativeEvent.contentOffset.x : e.nativeEvent.contentOffset.y })
          onScroll?.(e)
        }}
      />
      {([start, end] as const).map((side, i) => (
        <Edge
          key={side}
          side={side}
          size={size}
          color={color ?? c.background}
          amount={visibility === 'auto' ? (i === 0 ? edges.start : edges.end) : 1}
          enabled={isEnabled && (visibility === 'auto' || visibility === 'both' || visibility === side)}
        />
      ))}
    </View>
  )
}
function Edge({
  side,
  size,
  amount,
  enabled,
  color
}: {
  side: 'left' | 'top' | 'right' | 'bottom'
  size: number
  amount: number
  enabled: boolean
  color: string
}) {
  const reduced = useReducedMotion()
  const [opacity] = useState(() => new Animated.Value(enabled ? amount : 0))
  const [visible, setVisible] = useState(enabled && amount > 0)
  useEffect(() => {
    if (enabled || reduced) {
      opacity.setValue(enabled ? amount : 0)
      setVisible(enabled && amount > 0)
      return
    }
    const exit = Animated.timing(opacity, {
      toValue: 0,
      duration: 200,
      useNativeDriver: Platform.OS !== 'web',
      isInteraction: false
    })
    exit.start(({ finished }) => {
      if (finished) setVisible(false)
    })
    return () => exit.stop()
  }, [reduced, opacity, enabled, amount])
  if (!visible) return null
  const horizontal = side === 'left' || side === 'right'
  const start = side === 'left' || side === 'top'
  const extent = Math.max(0, size)
  const placement: ViewStyle = horizontal ? { top: 0, bottom: 0, width: extent } : { left: 0, right: 0, height: extent }
  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.edge, placement, { [side]: 0, opacity, flexDirection: horizontal ? 'row' : 'column' }]}
    >
      {Array.from({ length: 24 }, (_, i) => (
        <View key={i} style={{ flex: 1, backgroundColor: color, opacity: ((start ? 23 - i : i) / 23) ** 1.5 }} />
      ))}
    </Animated.View>
  )
}
const styles = StyleSheet.create({ frame: { overflow: 'hidden', flexShrink: 1 }, edge: { position: 'absolute' } })
