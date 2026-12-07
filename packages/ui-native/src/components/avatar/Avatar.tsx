import { useEffect, useState, type ReactNode } from 'react'
import { Animated, Easing, Platform, Image, View, StyleSheet, type ImageProps, type ViewProps } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
import { Text } from '../text/Text.tsx'
import { useReducedMotion } from '../../motion/useReducedMotion.ts'
export interface AvatarProps extends ViewProps {
  name?: string
  source?: ImageProps['source']
  /** 图片加载中或加载失败时显示，默认使用姓名首字母。 */
  fallback?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  color?: 'accent' | 'default' | 'success' | 'warning' | 'danger'
  variant?: 'default' | 'soft'
  onError?: ImageProps['onError']
}
function AvatarImage({ source, onError, children }: Pick<AvatarProps, 'source' | 'onError' | 'children'>) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'failed'>('loading')
  const reduced = useReducedMotion()
  const [imageOpacity] = useState(() => new Animated.Value(0))
  const [fallbackOpacity] = useState(() => new Animated.Value(reduced ? 1 : 0))
  useEffect(() => {
    const value = status === 'loaded' ? imageOpacity : fallbackOpacity
    if (reduced) {
      value.setValue(1)
      return
    }
    const fade = Animated.timing(value, {
      toValue: 1,
      duration: 200,
      easing: Easing.ease,
      useNativeDriver: Platform.OS !== 'web',
      isInteraction: false
    })
    fade.start()
    return () => fade.stop()
  }, [status, reduced, imageOpacity, fallbackOpacity])
  const fallback = (
    <Animated.View style={{ alignItems: 'center', justifyContent: 'center', opacity: fallbackOpacity }}>
      {children}
    </Animated.View>
  )
  if (!source || status === 'failed') return fallback
  return (
    <>
      {status === 'loading' ? fallback : null}
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: imageOpacity }]}>
        <Image
          accessible={false}
          source={source}
          style={styles.image}
          resizeMode="cover"
          onLoad={() => setStatus('loaded')}
          onError={event => {
            setStatus('failed')
            onError?.(event)
          }}
        />
      </Animated.View>
    </>
  )
}
export function Avatar({
  size = 'md',
  name,
  fallback,
  source,
  color = 'accent',
  variant = 'default',
  onError,
  style,
  ...props
}: AvatarProps) {
  const c = useNativeColors()
  const ink = color === 'default' ? c.muted : color === 'accent' ? c.accentInk : c[color]
  const diameter = { sm: 40, md: 48, lg: 64 }[size]
  const initials = name
    ?.trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => Array.from(part)[0])
    .join('')
    .toUpperCase()
  const label = fallback ?? (initials || '●')
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={name ?? '头像'}
      {...props}
      style={[
        styles.root,
        {
          height: diameter,
          width: diameter,
          borderRadius: diameter / 2,
          backgroundColor: variant === 'soft' && color !== 'default' ? ink + '26' : c.defaultFill
        },
        style
      ]}
    >
      <AvatarImage key={JSON.stringify(source)} source={source} onError={onError}>
        {typeof label === 'string' || typeof label === 'number' ? (
          <Text
            weight="medium"
            style={{
              color: ink,
              fontSize: { sm: 12, md: 14, lg: 16 }[size],
              lineHeight: { sm: 16, md: 20, lg: 24 }[size]
            }}
          >
            {label}
          </Text>
        ) : (
          label
        )}
      </AvatarImage>
    </View>
  )
}
const styles = StyleSheet.create({
  root: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  image: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' }
})
