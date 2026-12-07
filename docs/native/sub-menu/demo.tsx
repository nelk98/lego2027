import { useState } from 'react'
import { Menu, SubMenu, Text } from '@lego/ui-native'

export default function Demo() {
  const [format, setFormat] = useState('')
  return (
    <>
      <Menu label="文档操作" onAction={setFormat}>
        <SubMenu
          label="导出格式"
          items={[
            { key: 'PDF', label: 'PDF 文档' },
            { key: 'TXT', label: '纯文本' }
          ]}
        />
      </Menu>
      {format ? <Text>导出格式 · {format}</Text> : null}
    </>
  )
}
