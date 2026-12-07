import { useState } from 'react'
import { Tabs } from '@lego/ui-native'

export default function Demo() {
  const [key, setKey] = useState('overview')
  return (
    <Tabs
      selectedKey={key}
      onSelectionChange={setKey}
      items={[
        { key: 'overview', label: '概览', children: '当前有 3 份草稿。' },
        { key: 'history', label: '更新记录', children: '最近一次修改了项目描述。' }
      ]}
    />
  )
}
