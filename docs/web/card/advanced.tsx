import { useState } from 'react'
import { Button, Card } from '@lego/ui-web'

export default function Demo() {
  const [saved, setSaved] = useState(false)
  return (
    <Card
      variant="secondary"
      title="草稿"
      footer={
        <Button size="small" onClick={() => setSaved(true)}>
          保存
        </Button>
      }
    >
      {saved ? '已保存' : '尚未保存'}
    </Card>
  )
}
