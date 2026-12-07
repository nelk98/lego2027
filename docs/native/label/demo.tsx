import { useRef } from 'react'
import { View, type TextInput } from 'react-native'
import { Label, Input } from '@lego/ui-native'

export default function Demo() {
  const username = useRef<TextInput>(null)
  const password = useRef<TextInput>(null)
  return (
    <View style={{ gap: 32 }}>
      <View style={{ gap: 6 }}>
        <Label style={{ paddingHorizontal: 6 }} onPress={() => username.current?.focus()}>
          Username
        </Label>
        <Input ref={username} accessibilityLabel="Username" placeholder="Choose a username" />
      </View>
      <View style={{ gap: 6 }}>
        <Label style={{ paddingHorizontal: 6 }} required onPress={() => password.current?.focus()}>
          Password
        </Label>
        <Input ref={password} accessibilityLabel="Password, required" placeholder="Create a password" secureTextEntry />
      </View>
    </View>
  )
}
