import { Avatar as NativeAvatar, useAvatar } from 'heroui-native/avatar'
import type { ReactNode } from 'react'
import { StyleSheet, type ImageProps, type ViewProps } from 'react-native'
export interface AvatarProps extends ViewProps {
  name?: string
  source?: ImageProps['source']
  /** 图片加载中或失败时显示；默认取姓名前两个词的首字符。 */
  fallback?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  color?: 'accent' | 'default' | 'success' | 'warning' | 'danger'
  variant?: 'default' | 'soft'
  onError?: ImageProps['onError']
}
function AvatarPlaceholder({
  size,
  color,
  variant,
  children
}: Pick<AvatarProps, 'size' | 'color' | 'variant' | 'children'>) {
  const { status } = useAvatar()
  // 上游 Fallback 在 error 状态挂载。加载期间以同一套官方外观显示备用内容。
  if (status === 'loading')
    return (
      <NativeAvatar
        size={size}
        color={color}
        variant={variant}
        accessible={false}
        pointerEvents="none"
        style={StyleSheet.absoluteFill}
      >
        <NativeAvatar.Fallback>{children}</NativeAvatar.Fallback>
      </NativeAvatar>
    )
  return <NativeAvatar.Fallback>{children}</NativeAvatar.Fallback>
}
export function Avatar({
  name,
  source,
  fallback,
  onError,
  accessibilityLabel = name ?? '头像',
  ...props
}: AvatarProps) {
  const initials = name
    ?.trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(word => Array.from(word)[0])
    .join('')
    .toUpperCase()
  return (
    <NativeAvatar
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
      alt={accessibilityLabel}
      {...props}
    >
      <NativeAvatar.Image source={source} onError={onError} />
      <AvatarPlaceholder size={props.size} color={props.color} variant={props.variant}>
        {fallback ?? (initials || '●')}
      </AvatarPlaceholder>
    </NativeAvatar>
  )
}
