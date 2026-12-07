import { useState } from 'react'
import { Archive, ArrowDownToLine, Pencil, TrashBin } from '@gravity-ui/icons'
import { ActionBar, ListView, type ActionBarItem } from '@lego/ui-web'

const files = ['项目提案.pdf', '第四季度财报.xlsx', '品牌规范.fig', '团队合影.jpg', '会议记录.md', 'API 文档.pdf'].map(
  title => ({ key: title, title })
)
const actions: ActionBarItem[] = [
  { key: 'edit', label: '编辑', icon: <Pencil /> },
  { key: 'export', label: '导出', icon: <ArrowDownToLine /> },
  { key: 'archive', label: '归档', icon: <Archive /> },
  { key: 'delete', label: '删除', icon: <TrashBin />, divider: true, danger: true }
]

export default function Demo() {
  const [selected, setSelected] = useState<string[]>([])
  const [message, setMessage] = useState('')
  const count = selected.length
  return (
    <div style={{ width: '100%' }}>
      <ListView
        aria-label="文件"
        selectionMode="multiple"
        items={files}
        selectedKeys={selected}
        onSelectionChange={keys => {
          setSelected(keys)
          setMessage('')
        }}
      />
      <output>{message}</output>
      <div style={{ position: 'sticky', bottom: 0, contain: 'layout', height: 88, pointerEvents: 'none' }}>
        <ActionBar
          aria-label="文件批量操作"
          count={count}
          actions={actions}
          onAction={key => setMessage(`触发 ${key} · ${count} 项`)}
          closeLabel="清空选择"
          onClose={() => {
            setSelected([])
            setMessage('')
          }}
        />
      </div>
    </div>
  )
}
