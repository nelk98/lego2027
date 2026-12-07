import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import {
  Alert,
  Avatar,
  Button,
  Card,
  Chip,
  CloseButton,
  GlassView,
  LinkButton,
  PressableFeedback,
  ScrollShadow,
  Separator,
  Skeleton,
  SkeletonGroup,
  Spinner,
  Surface,
  Text,
  ThemeBackground
} from '@lego/ui-native'
export function DisplayDemo() {
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(true)
  const [selected, setSelected] = useState('概览')
  return (
    <Card title="内容与操作" description="切换预览状态，查看加载反馈和消息。">
      <Surface style={styles.profile} background={<ThemeBackground />}>
        <Avatar name="林 青" />
        <View style={styles.details}>
          <Text weight="bold">个人空间</Text>
          <Text type="body-sm" color="muted">
            本地预览
          </Text>
        </View>
      </Surface>
      <ScrollShadow horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabs}>
        {['概览', '最近浏览', '已收藏', '离线内容', '归档内容', '活动记录'].map(label => (
          <Chip
            key={label}
            color="accent"
            variant={selected === label ? 'primary' : 'soft'}
            accessibilityState={{ selected: selected === label }}
            onPress={() => setSelected(label)}
          >
            {label}
          </Chip>
        ))}
      </ScrollShadow>
      <Separator />
      <View style={styles.preview}>
        <GlassView />
        <SkeletonGroup isLoading={loading} style={styles.details}>
          <Skeleton>
            <Text type="h5">{selected}</Text>
          </Skeleton>
          <Skeleton>
            <Text color="muted">这里展示所选分类的内容。</Text>
          </Skeleton>
        </SkeletonGroup>
        <Spinner isLoading={loading} />
      </View>
      <Button onPress={() => setLoading(!loading)}>{loading ? '显示内容' : '预览加载状态'}</Button>
      {open ? (
        <Alert title="预览已就绪" description="可关闭此消息。" status="success">
          <CloseButton accessibilityLabel="关闭预览消息" onPress={() => setOpen(false)} />
        </Alert>
      ) : (
        <LinkButton onPress={() => setOpen(true)}>再次显示消息</LinkButton>
      )}
      <PressableFeedback
        onPress={() => {
          setLoading(false)
          setOpen(true)
          setSelected('概览')
        }}
        style={styles.reset}
      >
        <Text>重置预览</Text>
      </PressableFeedback>
    </Card>
  )
}
const styles = StyleSheet.create({
  profile: { padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12 },
  details: { flex: 1, gap: 4 },
  tabs: { gap: 8, paddingVertical: 4 },
  preview: { flexDirection: 'row', alignItems: 'center', borderRadius: 12, overflow: 'hidden', padding: 12 },
  reset: { padding: 12, alignSelf: 'center' }
})
