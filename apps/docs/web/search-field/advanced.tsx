import { useState } from 'react'
import { SearchField } from '@lego/ui-web'

export default function Demo() {
  const [q, setQ] = useState('')
  return (
    <>
      <SearchField label="筛选文件" value={q} onChange={setQ} />
      <output>{['指南', '示例', '附件'].filter(x => x.includes(q)).join('、') || '无匹配结果'}</output>
    </>
  )
}
