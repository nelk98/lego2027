import { useState } from 'react'
import { Pagination, SearchField, Table, type TableColumn } from '@lego/ui-web'

type FileRow = { id: number; name: string }
const files: FileRow[] = Array.from({ length: 12 }, (_, index) => ({ id: index + 1, name: '文档 ' + (index + 1) }))
const columns: TableColumn<FileRow>[] = [{ key: 'name', title: '名称', dataIndex: 'name' }]
const pageSize = 3

export default function Demo() {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const matches = files.filter(file => file.name.includes(query.trim()))
  const offset = (page - 1) * pageSize

  return (
    <>
      <SearchField
        label="按名称筛选"
        value={query}
        onChange={value => {
          setQuery(value)
          setPage(1)
        }}
      />
      <Table rowKey="id" columns={columns} dataSource={matches.slice(offset, offset + pageSize)} />
      <Pagination total={matches.length} current={page} pageSize={pageSize} onChange={setPage} />
    </>
  )
}
