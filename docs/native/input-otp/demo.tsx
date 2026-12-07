import { useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { Label, Description, InputOTP, Button, Toast } from '@lego/ui-native'

export default function Demo() {
  const [code, setCode] = useState('')
  const [message, setMessage] = useState('')
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  function cancelReset() {
    if (reset.current !== undefined) clearTimeout(reset.current)
  }
  useEffect(() => cancelReset, [])
  return (
    <View>
      <Label style={{ paddingHorizontal: 4 }}>Verify account</Label>
      <Description style={{ paddingHorizontal: 4, marginBottom: 10 }}>We've sent a code to a****@gmail.com</Description>
      <InputOTP
        accessibilityLabel="Verification code"
        groupSize={3}
        maxLength={6}
        pattern={/^\d+$/}
        value={code}
        onChangeText={setCode}
        onComplete={next => {
          cancelReset()
          setMessage('Code: ' + next)
          reset.current = setTimeout(() => setCode(''), 1000)
        }}
      />
      <View style={{ marginTop: 10, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' }}>
        <Description style={{ paddingHorizontal: 4 }}>Didn't receive a code?</Description>
        <Button
          size="sm"
          variant="ghost"
          style={{ paddingHorizontal: 8 }}
          onPress={() => {
            cancelReset()
            setCode('')
            setMessage('Resend requested')
          }}
        >
          Resend code
        </Button>
      </View>
      <Toast
        title={message.startsWith('Code:') ? 'Completed' : 'Verification'}
        description={message}
        open={!!message}
        variant="success"
        onOpenChange={open => {
          if (!open) setMessage('')
        }}
      />
    </View>
  )
}
