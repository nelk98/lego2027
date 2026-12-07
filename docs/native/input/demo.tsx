import { Input } from '@lego/ui-native'

export default function Demo() {
  return (
    <Input
      accessibilityLabel="Email"
      keyboardType="email-address"
      autoCapitalize="none"
      placeholder="Enter your email"
    />
  )
}
