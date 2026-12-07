import { Accordion } from '@lego/ui-native'

export default function Demo() {
  return (
    <Accordion
      defaultExpandedKeys={['sync']}
      items={[
        { key: 'sync', label: '何时同步笔记？', children: '连接网络后自动同步。' },
        { key: 'offline', label: '可以离线编辑吗？', children: '可以。更改会暂存到设备上。' }
      ]}
    />
  )
}
