import { View } from 'react-native'
import { Surface, Text, useNativeColors } from '@lego/ui-native'
export default function SurfaceDemo() {
  const c = useNativeColors()
  return (
    <View style={{ gap: 16 }}>
      {(['default', 'secondary', 'tertiary', 'transparent'] as const).map(variant => (
        <Surface
          key={variant}
          variant={variant}
          style={[{ gap: 8 }, variant === 'transparent' && { borderWidth: 1, borderColor: c.border }]}
        >
          <Text weight="medium" style={{ lineHeight: 24 }}>
            Surface Content
          </Text>
          <Text color="muted" style={{ lineHeight: 24 }}>
            This is a {variant} surface variant. It uses{' '}
            {variant === 'transparent' ? 'bg-transparent' : 'bg-surface' + (variant === 'default' ? '' : '-' + variant)}{' '}
            styling.
          </Text>
        </Surface>
      ))}
    </View>
  )
}
