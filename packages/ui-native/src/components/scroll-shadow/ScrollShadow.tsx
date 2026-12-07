import { ScrollShadow as NativeShadow } from 'heroui-native/scroll-shadow'
import { LinearGradient } from 'expo-linear-gradient'
import { forwardRef } from 'react'
import { ScrollView, type ScrollViewProps, type StyleProp, type ViewStyle } from 'react-native'
export interface ScrollShadowProps extends ScrollViewProps {
  orientation?: 'vertical' | 'horizontal'
  visibility?: 'auto' | 'top' | 'bottom' | 'left' | 'right' | 'both' | 'none'
  isEnabled?: boolean
  size?: number
  color?: string
  /** 应用在阴影视口外层，style 仍传给内部滚动容器。 */
  containerStyle?: StyleProp<ViewStyle>
}
// 上游接管直接子节点的 onScroll 以更新边缘渐变，宿主同时派发原始 RN 事件给调用方。
const ScrollHost = forwardRef<ScrollView, ScrollViewProps & { onUserScroll?: ScrollViewProps['onScroll'] }>(
  ({ onScroll, onUserScroll, ...props }, ref) => (
    <ScrollView
      {...props}
      ref={ref}
      onScroll={
        onUserScroll
          ? event => {
              onScroll?.(event)
              onUserScroll(event)
            }
          : onScroll
      }
    />
  )
)
export function ScrollShadow({
  visibility,
  isEnabled,
  size,
  color,
  containerStyle,
  orientation,
  horizontal = orientation === 'horizontal',
  onScroll,
  ...props
}: ScrollShadowProps) {
  return (
    <NativeShadow
      visibility={visibility}
      animation={
        visibility && visibility !== 'auto' && visibility !== 'none' ? { opacity: { value: [1, 1] } } : undefined
      }
      isEnabled={isEnabled}
      size={size}
      color={color}
      style={containerStyle}
      orientation={horizontal ? 'horizontal' : 'vertical'}
      LinearGradientComponent={LinearGradient}
    >
      <ScrollHost {...props} horizontal={horizontal} onUserScroll={onScroll} />
    </NativeShadow>
  )
}
