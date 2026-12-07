import { useState } from 'react'
import { TextField } from '@lego/ui-web'

export default function Demo() {
  const [value, setValue] = useState('')
  return (
    <TextField
      label="标题"
      placeholder="输入标题"
      value={value}
      onChange={setValue}
      description={`已输入 ${value.length} 个字符`}
    />
  )
}
