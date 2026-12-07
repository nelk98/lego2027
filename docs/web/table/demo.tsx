import { Table } from '@lego/ui-web'

export default function Demo() {
  return (
    <Table
      aria-label="文件列表"
      rowKey="id"
      dataSource={[
        { id: 1, name: '使用指南', format: 'PDF' },
        { id: 2, name: '示例', format: 'TXT' }
      ]}
      columns={[
        { key: 'name', title: '名称', dataIndex: 'name' },
        { key: 'format', title: '格式', dataIndex: 'format' }
      ]}
    />
  )
}
