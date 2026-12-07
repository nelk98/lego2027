import { Skeleton as NativeSkeleton } from 'heroui-native/skeleton'
import { SkeletonGroup as NativeGroup } from 'heroui-native/skeleton-group'
import { useContext, createContext, useState } from 'react'
import { StyleSheet, View, type ViewProps } from 'react-native'
export interface SkeletonProps extends ViewProps {
  /** 为 false 时恢复内容，省略则继承最近分组。 */
  isLoading?: boolean
  variant?: 'shimmer' | 'pulse' | 'none'
}
export const SkeletonContext = createContext<Pick<SkeletonProps, 'isLoading' | 'variant'> | null>(null)
export function Skeleton({ children, isLoading, variant, accessibilityState, onLayout, ...props }: SkeletonProps) {
  const group = useContext(SkeletonContext)
  const loading = isLoading ?? group?.isLoading ?? true
  const effect = variant ?? group?.variant
  const [pulseSize, setPulseSize] = useState({ width: 0, height: 0 })
  const Placeholder = group ? NativeGroup.Item : NativeSkeleton
  // 上游占位时卸载 children。让真实内容参与测量并保留状态，上游只负责等尺寸的占位与动效。
  return (
    <View
      {...props}
      onLayout={event => {
        if (effect === 'pulse') {
          const { width, height } = event.nativeEvent.layout
          setPulseSize(old => (old.width === width && old.height === height ? old : { width, height }))
        }
        onLayout?.(event)
      }}
      accessibilityState={{ ...accessibilityState, busy: loading }}
    >
      <View
        pointerEvents={loading ? 'none' : undefined}
        accessibilityElementsHidden={loading}
        importantForAccessibility={loading ? 'no-hide-descendants' : 'auto'}
        style={loading ? styles.hidden : undefined}
      >
        {children}
      </View>
      {loading && (
        <View
          pointerEvents="none"
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={StyleSheet.absoluteFill}
        >
          <Placeholder
            isLoading
            variant={effect}
            style={[
              effect === 'pulse' ? pulseSize : StyleSheet.absoluteFill,
              { borderRadius: StyleSheet.flatten(props.style)?.borderRadius }
            ]}
          />
        </View>
      )}
    </View>
  )
}
const styles = StyleSheet.create({ hidden: { opacity: 0 } })
