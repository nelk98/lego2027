import { View, StyleSheet } from 'react-native'
import { useNativeColors } from '../native-theme-provider/NativeThemeProvider.tsx'
import { Button, type ButtonProps } from '../button/Button.tsx'
export interface CloseButtonProps extends ButtonProps {}
export function CloseButton({ accessibilityLabel = '关闭', children, style, ...props }: CloseButtonProps) {
  const c = useNativeColors()
  return (
    <Button
      variant="tertiary"
      size="sm"
      hitSlop={12}
      isIconOnly
      accessibilityLabel={accessibilityLabel}
      {...props}
      style={state => [
        { width: 32, minWidth: 32, height: 32, minHeight: 32, padding: 0, borderRadius: 16 },
        typeof style === 'function' ? style(state) : style
      ]}
    >
      {children ?? (
        <View accessible={false} style={styles.icon}>
          {[45, -45].map(angle => (
            <View
              key={angle}
              style={[styles.stroke, { backgroundColor: c.muted, transform: [{ rotate: angle + 'deg' }] }]}
            />
          ))}
        </View>
      )}
    </Button>
  )
}

const styles = StyleSheet.create({
  icon: { width: 18, height: 18, alignItems: 'center', justifyContent: 'center' },
  stroke: { width: 14, height: 1.7, borderRadius: 1, position: 'absolute' }
})
