import { useState } from 'react'
import { View } from 'react-native'
import { Button, Card, Text } from '@lego/ui-native'
export default function CardDemo() {
  const [added, setAdded] = useState(false)
  const [ordered, setOrdered] = useState(false)
  return (
    <Card>
      <View style={{ gap: 4, marginBottom: 8 }}>
        <Text weight="medium" style={{ fontSize: 18, color: '#f472b6' }}>
          $450
        </Text>
        <Text weight="medium" style={{ fontSize: 18 }}>
          Living room Sofa
        </Text>
      </View>
      <Text color="muted" style={{ lineHeight: 24, marginBottom: 32 }}>
        A sofa for modern tropical rooms and baroque-inspired spaces.
      </Text>
      <View style={{ gap: 12 }}>
        <Button onPress={() => setOrdered(true)}>{ordered ? 'Order placed' : 'Buy now'}</Button>
        <Button variant="ghost" onPress={() => setAdded(!added)}>
          <Text weight="medium">{added ? 'Added to cart' : 'Add to cart'}</Text>
          <Text accessibilityElementsHidden importantForAccessibility="no" style={{ fontSize: 16 }}>
            🛒
          </Text>
        </Button>
      </View>
    </Card>
  )
}
