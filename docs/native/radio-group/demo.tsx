import { RadioGroup, Surface } from '@lego/ui-native'

export default function Demo() {
  return (
    <Surface>
      <RadioGroup
        showDividers
        indicatorVariant="secondary"
        accessibilityLabel="Shipping"
        defaultValue="standard"
        options={[
          { value: 'standard', label: 'Standard Shipping', description: 'Delivered in 5-7 business days' },
          { value: 'express', label: 'Express Shipping', description: 'Delivered in 2-3 business days' },
          { value: 'overnight', label: 'Overnight Shipping', description: 'Delivered next business day' }
        ]}
      />
    </Surface>
  )
}
