import { useState } from 'react'
import { Select } from '@lego/ui-web'

export default function Demo() {
  const [view, setView] = useState('list')
  const options = [
    { label: '列表', value: 'list' },
    { label: '卡片', value: 'card' }
  ]
  return (
    <>
      <Select label="显示方式" options={options} value={view} onChange={setView} />
      <output>{view}</output>
    </>
  )
}
