import { Pressable, Text, StyleSheet } from 'react-native'
import type { MobileChoiceProps } from '@lego/shared/mobile-controls'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'

export function MobileChoice({ label, selected = false, disabled = false, onChoose }: MobileChoiceProps) {
  const colors = useNativeColors()
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onChoose}
      style={({ pressed }) => [
        styles.choice,
        {
          backgroundColor: selected ? colors.accent : colors.surface,
          borderColor: selected ? colors.accent : colors.border,
          opacity: disabled ? 0.48 : pressed ? 0.76 : 1
        }
      ]}
    >
      <Text style={[styles.label, { color: selected ? colors.onAccent : colors.text }]}>
        {selected ? '✓ ' : ''}
        {label}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  choice: {
    minHeight: 44,
    minWidth: 60,
    paddingHorizontal: 11,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1
  },
  label: { fontSize: 15, fontWeight: '600' }
})
