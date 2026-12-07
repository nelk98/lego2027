import { useState } from 'react'
import { Pagination } from '@lego/ui-web'

export default function Demo() {
  const [page, setPage] = useState(4)
  return (
    <>
      <Pagination total={230} pageSize={20} current={page} onChange={setPage} />
      <output>起始记录 {(page - 1) * 20 + 1}</output>
    </>
  )
}
