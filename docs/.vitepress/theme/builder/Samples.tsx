import { useState } from 'react'
import { Button, Card, Chip, Table, TextField } from '@lego/ui-web'
export function Records() {
  const [query, setQuery] = useState('')
  const rows = ['使用指南', '示例文件', '设计草稿'].filter(name => name.includes(query)).map(name => ({ name }))
  return (
    <div className="sample-column">
      <TextField label="筛选文件" placeholder="输入名称" value={query} onChange={setQuery} />
      <Table
        rowKey="name"
        dataSource={rows}
        columns={[
          { key: 'name', title: '名称', dataIndex: 'name' },
          {
            key: 'status',
            title: '状态',
            render: row => (
              <Chip color={row.name === '设计草稿' ? 'warning' : 'accent'} variant="soft">
                {row.name === '设计草稿' ? '草稿' : '已发布'}
              </Chip>
            )
          }
        ]}
      />
    </div>
  )
}

export function Activity() {
  const [week, setWeek] = useState('本周')
  const values = week === '本周' ? [32, 54, 49, 68, 58, 83, 72] : [26, 41, 35, 52, 61, 45, 60]
  return (
    <Card title="活动概览" description="每日访问次数">
      <div className="sample-row">
        <strong className="theme-metric">{values.reduce((sum, n) => sum + n, 0)}</strong>
        <Button size="small" variant="secondary" onPress={() => setWeek(week === '本周' ? '上周' : '本周')}>
          {week}
        </Button>
      </div>
      <div className="theme-bars">
        {values.map((v, i) => (
          <div key={i}>
            <small>{v}</small>
            <i style={{ height: v + 'px' }} />
            <span>{'一二三四五六日'[i]}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}
