import { useContext } from 'react'
import { View, type ViewProps } from 'react-native'
import { SkeletonContext, type SkeletonProps } from '../skeleton/Skeleton.tsx'
export interface SkeletonGroupProps extends ViewProps, Pick<SkeletonProps, 'isLoading' | 'variant'> {
  /** 仅作占位组时，加载结束后移除整个分组。 */
  isSkeletonOnly?: boolean
}
/** 所有后代 Skeleton 默认跟随分组，可按项覆盖。 */
export function SkeletonGroup({ isLoading, variant, isSkeletonOnly, ...props }: SkeletonGroupProps) {
  const parent = useContext(SkeletonContext)
  const loading = isLoading ?? parent.isLoading ?? true
  if (isSkeletonOnly && !loading) return null
  return (
    <SkeletonContext.Provider value={{ isLoading: loading, variant: variant ?? parent.variant }}>
      <View {...props} />
    </SkeletonContext.Provider>
  )
}
