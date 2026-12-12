import { Dialog } from '@lego/ui-web'
import { FieldExamples } from '../../../.vitepress/theme/FieldExamples.tsx'

const dialogTriggers = [
  { value: '查看详情', title: '条目详情', note: '用操作名称说明点击后将看到的内容。' },
  { value: '预览设置', title: '预览设置', note: '触发按钮和弹窗标题可以使用相同的名称。' }
]

export default function TriggerPreview() {
  return (
    <FieldExamples
      field="triggerLabel"
      wide
      examples={dialogTriggers}
      usage={'<Dialog title="条目详情" triggerLabel="查看详情" />'}
      renderControl={item => {
        const { value, title } = item
        return <Dialog title={title} triggerLabel={value} />
      }}
    />
  )
}
