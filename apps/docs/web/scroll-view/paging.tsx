import { useRef, useState } from 'react'
import { Button, ScrollView } from '@lego/ui-web'

export default function Paging() {
  const ref = useRef<HTMLDivElement>(null)
  const [count, setCount] = useState(12)
  return (
    <div style={{ width: '100%' }}>
      <ScrollView
        ref={ref}
        style={{ height: 180 }}
        aria-label="分页记录"
        trigger="hover"
        offset={10}
        lowerThreshold={40}
        onScrollToLower={count < 36 ? () => setCount(n => Math.min(36, n + 12)) : undefined}
      >
        {Array.from({ length: count }, (_, i) => (
          <div key={i} style={{ padding: '8px 16px' }}>
            记录 {i + 1}
          </div>
        ))}
      </ScrollView>
      <p aria-live="polite">已加载 {count} / 36 条</p>
      <Button onPress={() => ref.current?.scrollTo({ top: 0 })}>回到顶部</Button>
    </div>
  )
}
