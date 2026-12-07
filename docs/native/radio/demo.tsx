import { useState } from 'react'
import { Radio, Surface, Separator } from '@lego/ui-native'

export default function Demo() {
  const [shipping, setShipping] = useState('standard')
  return (
    <Surface style={{ gap: 12 }} accessibilityRole="radiogroup" accessibilityLabel="Shipping">
      <Radio
        indicatorVariant="secondary"
        label="Standard Shipping"
        description="Delivered in 5-7 business days"
        selected={shipping === 'standard'}
        onSelectedChange={() => setShipping('standard')}
      />
      <Separator />
      <Radio
        indicatorVariant="secondary"
        label="Express Shipping"
        description="Delivered in 2-3 business days"
        selected={shipping === 'express'}
        onSelectedChange={() => setShipping('express')}
      />
      <Separator />
      <Radio
        indicatorVariant="secondary"
        label="Overnight Shipping"
        description="Delivered next business day"
        selected={shipping === 'overnight'}
        onSelectedChange={() => setShipping('overnight')}
      />
    </Surface>
  )
}
