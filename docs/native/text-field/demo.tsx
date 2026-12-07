import { TextField } from '@lego/ui-native'

export default function Demo() {
  return (
    <TextField
      required
      label="Email"
      keyboardType="email-address"
      autoCapitalize="none"
      placeholder="Enter your email"
      description="We'll never share your email with anyone else."
    />
  )
}
