import { RadioGroup } from '@lego/ui-web'

export default function Demo() {
  return (
    <RadioGroup
      label="导出格式"
      defaultValue="pdf"
      options={[
        { label: 'PDF', value: 'pdf' },
        { label: '文本', value: 'txt' },
        { label: '图片', value: 'png', disabled: true }
      ]}
    />
  )
}
