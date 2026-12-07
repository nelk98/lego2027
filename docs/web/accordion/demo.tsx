import { Accordion } from '@lego/ui-web'

export default function Demo() {
  return (
    <Accordion
      items={[
        { key: 'format', label: '格式', children: '支持 PDF' },
        { key: 'size', label: '大小', children: '小于 10 MB' }
      ]}
    />
  )
}
