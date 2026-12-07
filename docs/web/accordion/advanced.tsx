import { Accordion } from '@lego/ui-web'

export default function Demo() {
  return (
    <Accordion
      allowsMultipleExpanded
      defaultExpandedKeys={['a', 'b']}
      items={[
        { key: 'a', label: '语言', children: '简体中文' },
        { key: 'b', label: '地区', children: '中国' }
      ]}
    />
  )
}
