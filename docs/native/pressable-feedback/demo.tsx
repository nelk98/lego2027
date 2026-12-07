import { useState } from 'react'
import { Image, StyleSheet, View } from 'react-native'
import { Button, Card, PressableFeedback, Text } from '@lego/ui-native'
const photo = 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/neo2.jpeg'
export default function PressableFeedbackDemo() {
  const [subscribed, setSubscribed] = useState(false)
  return (
    <PressableFeedback
      feedbackVariant="scale"
      pressedScale={0.995}
      accessibilityLabel="Neo home robot"
      onPress={() => setSubscribed(true)}
      style={{ aspectRatio: 1, width: '100%', borderRadius: 24, overflow: 'hidden' }}
    >
      <Card
        style={{ flex: 1, justifyContent: 'space-between', backgroundColor: '#27272a' }}
        background={
          <>
            <Image
              source={{ uri: photo }}
              style={[StyleSheet.absoluteFill, { width: '100%', height: '100%' }]}
              resizeMode="cover"
            />
            <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0,0,0,0.25)' }]} />
            <PressableFeedback.Ripple
              animation={{ backgroundColor: { value: 'white' }, opacity: { value: [0, 0.3, 0] } }}
            />
          </>
        }
      >
        <View>
          <Text style={{ color: 'white' }}>NEO</Text>
          <Text weight="medium" style={{ color: 'white' }}>
            Home robot
          </Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <Text style={{ color: 'white' }}>Available soon</Text>
            <Text style={{ color: '#d4d4d8' }}>Get notified</Text>
          </View>
          <Button
            size="sm"
            feedbackVariant="scale"
            style={{ backgroundColor: 'white' }}
            onPress={() => setSubscribed(!subscribed)}
          >
            <Text type="body-sm" weight="medium" style={{ color: '#111' }}>
              {' '}
              {subscribed ? 'Subscribed' : 'Notify me'}{' '}
            </Text>
          </Button>
        </View>
      </Card>
    </PressableFeedback>
  )
}
