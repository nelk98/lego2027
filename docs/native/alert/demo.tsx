import { View } from 'react-native'
import { Alert } from '@lego/ui-native'
export default function AlertDemo() {
  return (
    <View style={{ gap: 16 }}>
      <Alert
        title="New features available"
        description="Explore dark mode and new accessibility features in the latest update."
      />
      <Alert
        status="accent"
        title="Update available"
        description="Refresh to get the newest version of the app, including features and bug fixes."
      />
    </View>
  )
}
