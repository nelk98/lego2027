import { useState } from 'react'
import { Button } from '@lego/ui-web'

export default function Demo() {
  const [busy, setBusy] = useState(false)
  const [count, setCount] = useState(0)
  return (
    <form
      onSubmit={async event => {
        event.preventDefault()
        if (busy) return
        setBusy(true)
        try {
          await new Promise(resolve => setTimeout(resolve, 800))
          setCount(n => n + 1)
        } finally {
          setBusy(false)
        }
      }}
    >
      <Button type="submit" loading={busy}>
        提交表单
      </Button>{' '}
      <output>已提交 {count} 次</output>
    </form>
  )
}
