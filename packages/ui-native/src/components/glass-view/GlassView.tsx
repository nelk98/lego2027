import type { ReactNode } from 'react'
import { Platform } from 'react-native'
import { ThemeBackground, type ThemeBackgroundProps } from '../theme-background/ThemeBackground.tsx'
export interface GlassViewProps extends ThemeBackgroundProps {
  /** iOS 宿主可提供自己的模糊图层。其他平台使用主题实色。 */
  blurLayer?: ReactNode
  forceFallbackColor?: boolean
}
export function GlassView({
  blurLayer,
  forceFallbackColor,
  children,
  style,
  fallbackColor = 'overlay',
  ...props
}: GlassViewProps) {
  const nativeBlur = Platform.OS === 'ios' && !forceFallbackColor && blurLayer != null
  return (
    <ThemeBackground
      fallbackColor={fallbackColor}
      style={[nativeBlur && { backgroundColor: 'transparent' }, style]}
      {...props}
    >
      {nativeBlur ? blurLayer : null}
      {children}
    </ThemeBackground>
  )
}
