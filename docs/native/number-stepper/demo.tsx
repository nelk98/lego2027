import { View } from 'react-native'
import { NumberStepper } from '@lego/ui-native'

export default function Demo() {
  return (
    <View style={{ alignSelf: 'center' }}>
      <NumberStepper defaultValue={0} />
    </View>
  )
}
