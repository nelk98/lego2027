import { useState } from 'react'
import { Menu, Text } from '@lego/ui-native'

export default function Demo() {
  const [section, setSection] = useState('')
  const items = [
    { key: 'profile', label: '个人资料' },
    { key: 'settings', label: '设置' }
  ]
  return (
    <>
      <Menu label="账户操作" items={items} onAction={setSection} />
      {section ? <Text>已选择{items.find(item => item.key === section)?.label}</Text> : null}
    </>
  )
}
