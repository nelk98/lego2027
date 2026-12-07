import { useState } from 'react'
import { View } from 'react-native'
import { Label, Description, Slider } from '@lego/ui-native'

export default function Demo() {
  const [volume, setVolume] = useState(30)
  return (
    <View style={{ gap: 8, paddingHorizontal: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Label>Volume</Label>
        <Description>{volume}</Description>
      </View>
      <Slider style={{ height: 20 }} accessibilityLabel="Volume" value={volume} onChange={setVolume} />
    </View>
  )
}
