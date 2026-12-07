import { useState } from 'react'
import { View } from 'react-native'
import { Button, Checkbox, Dialog, LinkButton, Text } from '@lego/ui-native'
export default function LinkButtonDemo() {
  const [agreed, setAgreed] = useState(false)
  const [message, setMessage] = useState('')
  return (
    <View style={{ alignSelf: 'center', width: '100%', maxWidth: 320, gap: 24 }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 8 }}>
        <Checkbox accessibilityLabel="Agree to the terms" selected={agreed} onSelectedChange={setAgreed} />
        <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' }}>
          <Text type="body-sm" color="muted">
            I agree to the{' '}
          </Text>
          <LinkButton size="sm" onPress={() => setMessage('Terms of Service')}>
            Terms of Service
          </LinkButton>
          <Text type="body-sm" color="muted">
            {' '}
            and{' '}
          </Text>
          <LinkButton size="sm" onPress={() => setMessage('Privacy Policy')}>
            Privacy Policy
          </LinkButton>
        </View>
      </View>
      <Button isDisabled={!agreed} onPress={() => setMessage('Sign up')}>
        Sign up
      </Button>
      <Dialog
        open={Boolean(message)}
        title={message}
        onOpenChange={open => {
          if (!open) setMessage('')
        }}
      >
        <Button onPress={() => setMessage('')}>OK</Button>
      </Dialog>
    </View>
  )
}
