import { useState } from 'react'
import { Button, Table } from '@lego/ui-web'

export default function Demo() {
  const [name, setName] = useState('')
  return (
    <>
      <Table
        rowKey={row => row.name}
        dataSource={[{ name: '草稿' }]}
        columns={[
          { key: 'name', title: '名称', dataIndex: 'name' },
          {
            key: 'action',
            title: '操作',
            render: row => (
              <Button size="small" onClick={() => setName(row.name)}>
                查看
              </Button>
            )
          }
        ]}
      />
      <output>{name}</output>
    </>
  )
}
