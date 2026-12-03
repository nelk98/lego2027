import { useState } from 'react'
import { RadioGroup } from '@lego/ui-web'

export default function Demo() {
  const [view, setView] = useState('list')
  const options = [
    { label: '列表', value: 'list' },
    { label: '卡片', value: 'card' }
  ]
  return (
    <>
      <RadioGroup label="显示方式" options={options} value={view} onChange={setView} />
      <output>{view}</output>
    </>
  )
}
