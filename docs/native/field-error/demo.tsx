import { useState } from 'react'
import { View } from 'react-native'
import { Switch, Label, Input, FieldError } from '@lego/ui-native'

export default function Demo() {
  const [showError, setShowError] = useState(false)
  return (
    <View style={{ gap: 32 }}>
      <View style={{ gap: 6 }}>
        <Label required style={{ paddingHorizontal: 6 }}>
          Username
        </Label>
        <Input editable={false} accessibilityLabel="Username" placeholder="Enter username" />
        <FieldError invalid={showError} style={{ paddingHorizontal: 6 }}>
          Username is already taken
        </FieldError>
      </View>
      <Switch
        label="Show Error"
        description="Toggle error state for the username field"
        selected={showError}
        onSelectedChange={setShowError}
      />
    </View>
  )
}
