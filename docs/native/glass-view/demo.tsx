import { View } from 'react-native'
import { GlassView, Text } from '@lego/ui-native'
export default function GlassViewDemo() {
  return (
    <View style={{ padding: 20, borderRadius: 24, overflow: 'hidden' }}>
      <GlassView />
      <Text>Content above the glass</Text>
    </View>
  )
}
