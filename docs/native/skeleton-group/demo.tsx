import { useState } from 'react'
import { SkeletonGroup, Skeleton, Surface, Text, Button } from '@lego/ui-native'

export default function SkeletonGroupDemo() {
  const [loading, setLoading] = useState(true)
  return (
    <Surface style={{ gap: 12, padding: 12 }}>
      <SkeletonGroup isLoading={loading} variant="pulse" style={{ gap: 6 }}>
        <Skeleton>
          <Text type="h5">阅读清单</Text>
        </Skeleton>
        <Skeleton>
          <Text color="muted">本周新增两篇文章。</Text>
        </Skeleton>
      </SkeletonGroup>
      <Button onPress={() => setLoading(!loading)}>{loading ? '显示清单' : '显示占位'}</Button>
    </Surface>
  )
}
