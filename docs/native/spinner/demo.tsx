import { View } from 'react-native'
import { Spinner } from '@lego/ui-native'
export default function SpinnerDemo() {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 16 }}>
      {(['sm', 'md', 'lg'] as const).map(size => (
        <Spinner key={size} size={size} />
      ))}
    </View>
  )
}
