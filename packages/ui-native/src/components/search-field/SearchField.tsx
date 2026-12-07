import { StyleSheet, View } from 'react-native'
import { CloseButton } from '../close-button/CloseButton.tsx'
import { InputGroup, type InputGroupProps } from '../input-group/InputGroup.tsx'
import { useFieldValue } from '../text-field/useFieldValue.ts'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
export interface SearchFieldProps extends Omit<InputGroupProps, 'prefix' | 'suffix'> {
  onClear?: () => void
  clearLabel?: string
}
export function SearchField({
  value,
  defaultValue = '',
  onChangeText,
  onClear,
  clearLabel = '清除搜索',
  ...props
}: SearchFieldProps) {
  const [query, change] = useFieldValue(value, defaultValue, onChangeText)
  const colors = useNativeColors()
  const clear = !!query && !props.disabled && props.editable !== false
  return (
    <InputGroup
      accessibilityRole="search"
      accessibilityLabel="搜索"
      placeholder="搜索"
      returnKeyType="search"
      {...props}
      prefix={
        <View
          accessible={false}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={styles.icon}
        >
          <View style={[styles.lens, { borderColor: colors.muted }]} />
          <View style={[styles.handle, { backgroundColor: colors.muted }]} />
        </View>
      }
      value={query}
      onChangeText={change}
      suffix={
        clear ? (
          <CloseButton
            accessibilityRole="button"
            accessibilityLabel={clearLabel}
            onPress={() => {
              change('')
              onClear?.()
            }}
            hitSlop={10}
            style={styles.clear}
          />
        ) : undefined
      }
    />
  )
}
const styles = StyleSheet.create({
  icon: { width: 18, height: 18 },
  lens: { width: 13, height: 13, borderRadius: 7, borderWidth: 2 },
  handle: { position: 'absolute', width: 8, height: 2, left: 10, top: 13, transform: [{ rotate: '45deg' }] },
  clear: { width: 24, height: 24, minWidth: 24, minHeight: 24, justifyContent: 'center', alignItems: 'center' }
})
