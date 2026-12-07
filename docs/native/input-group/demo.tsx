import { useState } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { InputGroup, useNativeColors } from '@lego/ui-native'

export default function Demo() {
  const [visible, setVisible] = useState(false)
  const { muted } = useNativeColors()
  return (
    <InputGroup
      accessibilityLabel="Password"
      secureTextEntry={!visible}
      autoCapitalize="none"
      placeholder="Enter your password"
      prefix={
        <View accessible={false} style={styles.icon}>
          <View style={[styles.shackle, { borderColor: muted }]} />
          <View style={[styles.lock, { borderColor: muted }]} />
        </View>
      }
      suffix={
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={visible ? 'Hide password' : 'Show password'}
          hitSlop={12}
          onPress={() => setVisible(!visible)}
          style={styles.icon}
        >
          <View style={[styles.eye, { borderColor: muted }]} />
          <View style={[styles.pupil, { backgroundColor: muted }]} />
          {visible && <View style={[styles.slash, { backgroundColor: muted }]} />}
        </Pressable>
      }
    />
  )
}
const styles = StyleSheet.create({
  icon: { width: 18, height: 18, alignItems: 'center', justifyContent: 'center' },
  shackle: { position: 'absolute', top: 1, width: 8, height: 9, borderRadius: 4, borderWidth: 1.5 },
  lock: { position: 'absolute', bottom: 1, width: 13, height: 9, borderRadius: 2, borderWidth: 1.5 },
  eye: { width: 16, height: 11, borderRadius: 8, borderWidth: 1.5 },
  pupil: { position: 'absolute', width: 5, height: 5, borderRadius: 3 },
  slash: { position: 'absolute', width: 20, height: 1.5, transform: [{ rotate: '45deg' }] }
})
