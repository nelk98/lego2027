import { Tabs } from '@lego/ui-web'

export default function Demo() {
  return (
    <Tabs
      items={[
        { key: 'overview', label: '概览', children: '概览内容' },
        { key: 'details', label: '详情', children: '详细内容' }
      ]}
    />
  )
}
