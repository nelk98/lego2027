import { StyleSheet, View } from 'react-native'
import { Avatar, Badge, Separator, Surface, Text } from '@lego/ui-native'

export default function Demo() {
  return (
    <Surface style={styles.list}>
      <View style={styles.row}>
        <Badge anchor={<Avatar name="林青" variant="soft" />} accessibilityLabel="3 条新消息">
          3
        </Badge>
        <View style={styles.copy}>
          <Text weight="semibold">林青</Text>
          <Text color="muted" type="body-sm">
            发来了 3 条消息
          </Text>
        </View>
      </View>
      <Separator />
      <View style={styles.row}>
        <Badge
          anchor={<Avatar name="陈雨" variant="soft" color="success" />}
          placement="bottom-right"
          accessibilityLabel="在线"
        />
        <View style={styles.copy}>
          <Text weight="semibold">陈雨</Text>
          <Text color="muted" type="body-sm">
            在线
          </Text>
        </View>
      </View>
    </Surface>
  )
}
const styles = StyleSheet.create({
  list: { padding: 18, gap: 18 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  copy: { flex: 1, gap: 3 }
})
