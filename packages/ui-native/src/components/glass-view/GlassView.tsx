import { GlassView as NativeGlass } from 'heroui-native/glass-view'
import { ThemeBackground as NativeBackground } from 'heroui-native/theme-background'
import type { ReactNode } from 'react'
import { Platform, StyleSheet, type ViewProps } from 'react-native'
import { backgroundToken, type ThemeBackgroundProps } from '../theme-background/ThemeBackground.tsx'
export interface GlassViewProps extends ThemeBackgroundProps {
  /** 可替换 iOS 宿主的默认模糊图层；其他平台由上游绘制回退色。 */
  blurLayer?: ReactNode
  forceFallbackColor?: boolean
}
export function GlassView({
  blurLayer,
  forceFallbackColor,
  fallbackColor = 'overlay',
  style,
  children,
  ...props
}: GlassViewProps) {
  const common: ViewProps & { fallbackColor: ReturnType<typeof backgroundToken> } = {
    pointerEvents: 'none',
    accessible: false,
    importantForAccessibility: 'no-hide-descendants',
    accessibilityElementsHidden: true,
    ...props,
    style: [StyleSheet.absoluteFill, style],
    fallbackColor: backgroundToken(fallbackColor)
  }
  if (Platform.OS === 'ios' && blurLayer != null && !forceFallbackColor)
    return (
      <NativeBackground {...common}>
        {blurLayer}
        {children}
      </NativeBackground>
    )
  return (
    <NativeGlass {...common} forceFallbackColor={forceFallbackColor}>
      {children}
    </NativeGlass>
  )
}
