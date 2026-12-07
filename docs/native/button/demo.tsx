import { View } from 'react-native'
import { Button, type ButtonProps } from '@lego/ui-native'

const variants = [
  ['primary', 'Primary'],
  ['secondary', 'Secondary'],
  ['tertiary', 'Tertiary'],
  ['ghost', 'Ghost'],
  ['danger', 'Danger'],
  ['danger-soft', 'Danger Soft']
] as const satisfies ReadonlyArray<readonly [ButtonProps['variant'], string]>

export default function ButtonDemo() {
  return (
    <View style={{ gap: 24, paddingHorizontal: 8 }}>
      {variants.map(([variant, label]) => (
        <Button key={variant} variant={variant}>
          {label}
        </Button>
      ))}
    </View>
  )
}
