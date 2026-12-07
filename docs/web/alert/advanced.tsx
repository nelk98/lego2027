import { useState } from 'react'
import { Alert, Button } from '@lego/ui-web'

export default function Demo() {
  const [done, setDone] = useState(false)
  return done ? (
    <Alert status="success" title="已恢复" />
  ) : (
    <Alert status="danger" title="加载失败">
      <Button size="small" onClick={() => setDone(true)}>
        重试
      </Button>
    </Alert>
  )
}
