import { Checkbox, Surface, Separator } from '@lego/ui-native'

export default function Demo() {
  return (
    <Surface style={{ paddingVertical: 20 }}>
      <Checkbox
        label="Subscribe to newsletter"
        description="Get weekly updates about new features and tips"
        indicatorVariant="secondary"
        defaultSelected
      />
      <Separator style={{ marginVertical: 16 }} />
      <Checkbox
        label="Marketing communications"
        description="Receive promotional emails and special offers"
        indicatorVariant="secondary"
      />
      <Separator style={{ marginVertical: 16 }} />
      <Checkbox
        label="Accept terms and conditions"
        description="Agree to our Terms of Service and Privacy Policy"
        indicatorVariant="secondary"
      />
    </Surface>
  )
}
