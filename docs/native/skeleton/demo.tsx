import { useState } from 'react'
import { Skeleton, Text, Button, Surface } from '@lego/ui-native'

export default function SkeletonDemo() {
  const [loading, setLoading] = useState(true)
  return (
    <Surface style={{ gap: 12, padding: 12 }}>
      <Skeleton isLoading={loading}>
        <Text type="h5">沿江骑行指南</Text>
      </Skeleton>
      <Button variant="outline" onPress={() => setLoading(!loading)}>
        {loading ? '显示标题' : '预览加载'}
      </Button>
    </Surface>
  )
}
