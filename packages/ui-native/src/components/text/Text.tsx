import { I18nManager, Platform, Text as NativeText, type TextProps as NativeProps, type TextStyle } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'

const sizes = { h1: 36, h2: 30, h3: 24, h4: 20, h5: 18, h6: 16, body: 16, 'body-sm': 14, 'body-xs': 12, code: 14 }
const lineHeights = { h1: 40, h2: 36, h3: 32, h4: 28, h5: 28, h6: 24, body: 28, 'body-sm': 24, 'body-xs': 20, code: 20 }
const weights = { normal: '400', medium: '500', semibold: '600', bold: '700' } as const
export interface TextProps extends NativeProps {
  type?: keyof typeof sizes
  align?: 'start' | 'center' | 'end' | 'justify'
  color?: 'default' | 'muted'
  weight?: keyof typeof weights
  /** 省略超长文本；numberOfLines 可覆盖默认的一行。 */
  truncate?: boolean
}
export function Text({ type = 'body', align, color = 'default', weight, truncate, style, ...props }: TextProps) {
  const colors = useNativeColors()
  const heading = type.startsWith('h')
  const textAlign: TextStyle['textAlign'] =
    align === 'start'
      ? I18nManager.isRTL
        ? 'right'
        : 'left'
      : align === 'end'
        ? I18nManager.isRTL
          ? 'left'
          : 'right'
        : align
  return (
    <NativeText
      accessibilityRole={heading ? 'header' : undefined}
      numberOfLines={truncate ? 1 : undefined}
      {...props}
      style={[
        {
          fontSize: sizes[type],
          lineHeight: lineHeights[type],
          letterSpacing: heading ? -sizes[type] * 0.025 : undefined,
          fontWeight: weights[weight ?? (heading ? 'semibold' : 'normal')],
          fontFamily: type === 'code' ? Platform.select({ ios: 'Menlo', default: 'monospace' }) : undefined,
          color: color === 'muted' ? colors.muted : colors.text,
          textAlign
        },
        type === 'code' && {
          alignSelf: 'flex-start',
          backgroundColor: colors.defaultFill,
          borderRadius: 6,
          paddingHorizontal: 6,
          paddingVertical: 2,
          overflow: 'hidden'
        },
        style
      ]}
    />
  )
}
