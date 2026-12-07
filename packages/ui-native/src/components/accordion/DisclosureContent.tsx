import { useState, type ReactNode } from 'react'
import { Animated, StyleSheet, View } from 'react-native'
import { usePresence } from '../popover/usePresence.ts'

/** 以未裁切的内容测量自然高度，支持换行、异步内容与设备旋转。 */
export function DisclosureContent({ open, children }: { open: boolean; children: ReactNode }) {
  const { present, progress } = usePresence(open, 'disclosure')
  const [height, setHeight] = useState(0)
  if (!present) return null
  return (
    <Animated.View
      accessibilityElementsHidden={!open}
      importantForAccessibility={open ? 'auto' : 'no-hide-descendants'}
      pointerEvents={open ? 'auto' : 'none'}
      style={{
        overflow: 'hidden',
        height: progress.interpolate({ inputRange: [0, 1], outputRange: [0, height] }),
        opacity: progress
      }}
    >
      <View collapsable={false} style={styles.inner} onLayout={event => setHeight(event.nativeEvent.layout.height)}>
        {children}
      </View>
    </Animated.View>
  )
}
const styles = StyleSheet.create({ inner: { position: 'absolute', top: 0, left: 0, right: 0 } })
