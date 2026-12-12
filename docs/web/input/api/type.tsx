import { Input } from '@lego/ui-web'
import { FieldExamples } from '../../../.vitepress/theme/FieldExamples.tsx'

const types = [
  { value: 'text', label: '显示名称', placeholder: '输入名称', note: '接受单行文本。' },
  { value: 'email', label: '邮箱', placeholder: 'name@example.com', note: '使用浏览器的邮箱格式校验。' }
] as const

export default function TypePreview() {
  return (
    <FieldExamples
      field="type"
      wide
      examples={types}
      usage={'<Input type="email" aria-label="邮箱" placeholder="name@example.com" />'}
      renderControl={item => {
        const { value, label, placeholder } = item
        return <Input type={value} aria-label={label} placeholder={placeholder} />
      }}
    />
  )
}
