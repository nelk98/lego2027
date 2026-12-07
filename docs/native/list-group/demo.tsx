import { useState } from 'react'
import { ListGroup, Text } from '@lego/ui-native'

export default function Demo() {
  const [section, setSection] = useState('')
  const items = [
    { key: 'profile', label: '个人资料', description: '姓名、邮箱与联系电话' },
    { key: 'display', label: '显示设置', description: '字号、配色与外观' }
  ]
  return (
    <>
      <ListGroup items={items} onAction={setSection} />
      {section ? <Text>当前设置 · {items.find(item => item.key === section)?.label}</Text> : null}
    </>
  )
}
