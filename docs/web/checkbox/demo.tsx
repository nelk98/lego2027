import { useState } from 'react'
import { Checkbox } from '@lego/ui-web'

export default function Demo() {
  const [enabled, setEnabled] = useState(false)
  return (
    <>
      <Checkbox label="显示说明" checked={enabled} onChange={setEnabled} />
      {enabled && <span>说明已显示</span>}
    </>
  )
}
