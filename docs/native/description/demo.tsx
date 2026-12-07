import { View } from 'react-native'
import { Input, Label, Description } from '@lego/ui-native'

export default function Demo() {
  return (
    <View style={{ gap: 32 }}>
      <View style={{ gap: 6 }}>
        <Label style={{ paddingHorizontal: 6 }}>Email address</Label>
        <Input
          keyboardType="email-address"
          autoCapitalize="none"
          accessibilityLabel="Email address"
          placeholder="Enter your email"
        />
        <Description style={{ paddingHorizontal: 6 }}>We'll never share your email with anyone else.</Description>
      </View>
      <View style={{ gap: 6 }}>
        <Label style={{ paddingHorizontal: 6 }}>Password</Label>
        <Input accessibilityLabel="Password" secureTextEntry placeholder="Create a password" />
        <Description style={{ paddingHorizontal: 6 }}>
          Use at least 8 characters with a mix of letters, numbers, and symbols.
        </Description>
      </View>
    </View>
  )
}
