import { View } from 'react-native'
import { Chip } from '@lego/ui-native'
export default function ChipDemo() {
  return (
    <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center', justifyContent: 'center' }}>
      <Chip size="sm">Small</Chip>
      <Chip size="md">Medium</Chip>
      <Chip size="lg">Large</Chip>
    </View>
  )
}
