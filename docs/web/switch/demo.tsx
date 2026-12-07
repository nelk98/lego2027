import { useState } from 'react'
import { Switch } from '@lego/ui-web'

export default function Demo() {
  const [enabled, setEnabled] = useState(false)
  return (
    <>
      <Switch label="显示说明" checked={enabled} onChange={setEnabled} />
      {enabled && <span>说明已显示</span>}
    </>
  )
}
