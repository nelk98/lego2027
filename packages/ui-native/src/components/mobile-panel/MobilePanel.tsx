import type { ReactNode } from 'react'
import { View, Text, StyleSheet } from 'react-native'
import type { MobilePanelProps as PanelProps } from '@lego/shared/mobile-controls'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'

export type MobilePanelProps = PanelProps<ReactNode>

export function MobilePanel({ title, label, children }: MobilePanelProps) {
  const colors = useNativeColors()
  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.heading}>
        <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>
          {title}
        </Text>
        {label ? <Text style={{ color: colors.muted }}>{label}</Text> : null}
      </View>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 18, borderWidth: 1, gap: 12 },
  heading: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 4 },
  title: { fontSize: 18, fontWeight: '700' }
})
