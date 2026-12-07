import { View } from 'react-native'
import { Avatar } from '@lego/ui-native'
const images = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/'
export default function AvatarDemo() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
      {(
        [
          ['sm', 'blue'],
          ['md', 'purple'],
          ['lg', 'red']
        ] as const
      ).map(([size, color]) => (
        <Avatar
          key={size}
          size={size}
          source={{ uri: images + color + '.jpg' }}
          fallback={size.toUpperCase()}
          accessibilityLabel={color + ' avatar'}
        />
      ))}
    </View>
  )
}
