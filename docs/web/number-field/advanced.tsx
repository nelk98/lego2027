import { useState } from 'react'
import { NumberField } from '@lego/ui-web'

export default function Demo() {
  const [n, setN] = useState(1.5)
  return (
    <>
      <NumberField label="时长" step={0.5} minValue={0} value={n} onChange={setN} />
      <output>{Number.isNaN(n) ? '未填写' : n + ' 小时'}</output>
    </>
  )
}
