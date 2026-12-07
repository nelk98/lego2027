import { SkeletonGroup as NativeGroup } from 'heroui-native/skeleton-group'
import { useContext } from 'react'
import { View, type ViewProps } from 'react-native'
import { SkeletonContext, type SkeletonProps } from '../skeleton/Skeleton.tsx'
export interface SkeletonGroupProps extends ViewProps, Pick<SkeletonProps, 'isLoading' | 'variant'> {
  /** 纯占位分组会在加载完成后卸载。 */
  isSkeletonOnly?: boolean
}
export function SkeletonGroup({ isLoading, variant, isSkeletonOnly, children, ...props }: SkeletonGroupProps) {
  const parent = useContext(SkeletonContext)
  const value = { isLoading: isLoading ?? parent?.isLoading ?? true, variant: variant ?? parent?.variant }
  // display: contents 让 Lego 的原生容器继续承担布局、事件和无障碍属性。
  return (
    <NativeGroup {...value} isSkeletonOnly={isSkeletonOnly} style={{ display: 'contents' }}>
      <SkeletonContext.Provider value={value}>
        <View {...props}>{children}</View>
      </SkeletonContext.Provider>
    </NativeGroup>
  )
}
