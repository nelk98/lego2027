import { Surface, ThemeBackground, Text } from '@lego/ui-native'
export default function ThemeBackgroundDemo() {
  return (
    <Surface background={<ThemeBackground fallbackColor="surfaceSecondary" />}>
      <Text weight="medium">Surface Content</Text>
      <Text color="muted">A theme-aware background behind the content.</Text>
    </Surface>
  )
}
