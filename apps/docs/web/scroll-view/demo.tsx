import { ScrollView } from '@lego/ui-web'

export default function Demo() {
  return (
    <ScrollView aria-label="阅读目录" style={{ height: 200, width: '100%' }}>
      {Array.from({ length: 30 }, (_, i) => (
        <div key={i} style={{ padding: '8px 16px' }}>
          第 {i + 1} 章　阅读笔记
        </div>
      ))}
    </ScrollView>
  )
}
