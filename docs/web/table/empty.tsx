import { useState } from 'react'
import { Switch, Table } from '@lego/ui-web'

export default function Demo() {
  const [busy, setBusy] = useState(false)
  return (
    <>
      <Switch label="正在请求" checked={busy} onChange={setBusy} />
      <Table<{ id: number }>
        rowKey="id"
        columns={[{ key: 'id', title: '编号', dataIndex: 'id' }]}
        dataSource={[]}
        loading={busy}
        emptyText="没有匹配记录"
      />
    </>
  )
}
