import { useState } from 'react'
import { Skeleton, Switch } from '@lego/ui-web'

export default function Demo() {
  const [busy, setBusy] = useState(true)
  return (
    <>
      <Switch label="加载中" checked={busy} onChange={setBusy} />
      <div aria-busy={busy}>{busy ? <Skeleton style={{ width: 120, height: 24 }} /> : '内容已就绪'}</div>
    </>
  )
}
