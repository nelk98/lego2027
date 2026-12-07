import { View } from 'react-native'
import { Text } from '@lego/ui-native'
export default function TextDemo() {
  return (
    <View style={{ gap: 16 }}>
      {(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const).map((type, index) => (
        <Text key={type} type={type}>
          Heading {index + 1}
        </Text>
      ))}
      <Text>Body text</Text>
      <Text type="body-sm">Small body text</Text>
      <Text type="body-xs">Extra-small body text</Text>
      <Text type="code">const x = 42;</Text>
    </View>
  )
}
