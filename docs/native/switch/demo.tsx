import { Switch, Surface, Separator } from '@lego/ui-native'

export default function Demo() {
  return (
    <Surface style={{ paddingVertical: 20 }}>
      <Switch label="Enable notifications" description="Receive push notifications about your account activity" />
      <Separator style={{ marginVertical: 16 }} />
      <Switch label="Dark mode" description="Switch between light and dark theme" />
      <Separator style={{ marginVertical: 16 }} />
      <Switch label="Auto-update" description="Automatically download and install updates" defaultSelected />
    </Surface>
  )
}
