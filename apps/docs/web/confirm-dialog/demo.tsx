import { useState } from 'react'
import { ConfirmDialog } from '@lego/ui-web'

export default function Demo() {
  const [count, setCount] = useState(0)
  return (
    <>
      <ConfirmDialog title="确认增加次数？" triggerLabel="增加一次" onConfirm={() => setCount(n => n + 1)} />
      <output>已确认 {count} 次</output>
    </>
  )
}
