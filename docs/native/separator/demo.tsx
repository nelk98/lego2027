import { View } from 'react-native'
import { Surface, Separator, Text } from '@lego/ui-native'
export default function SeparatorDemo() {
  return (
    <Surface variant="secondary" style={{ alignSelf: 'center', paddingHorizontal: 24, paddingVertical: 28 }}>
      <Text weight="medium" style={{ lineHeight: 24 }}>
        HeroUI Native
      </Text>
      <Text type="body-sm" color="muted" style={{ lineHeight: 20 }}>
        A modern React Native component library.
      </Text>
      <Separator style={{ marginVertical: 16 }} />
      <View style={{ height: 20, flexDirection: 'row', alignItems: 'center' }}>
        {['Components', 'Themes', 'Examples'].map((name, i) => (
          <View key={name} style={{ height: 20, flexDirection: 'row', alignItems: 'center' }}>
            {i > 0 && <Separator orientation="vertical" style={{ marginHorizontal: 12 }} />}
            <Text type="body-sm" style={{ lineHeight: 20 }}>
              {name}
            </Text>
          </View>
        ))}
      </View>
    </Surface>
  )
}
