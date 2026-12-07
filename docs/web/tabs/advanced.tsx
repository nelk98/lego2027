import { useState } from 'react'
import { Tabs } from '@lego/ui-web'

export default function Demo() {
  const [key, setKey] = useState('b')
  return (
    <Tabs
      activeKey={key}
      onChange={setKey}
      items={[
        { key: 'a', label: '全部', children: '全部记录' },
        { key: 'b', label: '收藏', children: '已收藏记录' },
        { key: 'c', label: '归档', children: null, disabled: true }
      ]}
    />
  )
}
