import { useState } from 'react'
import { FieldError, Input, Label, TextField } from '@lego/ui-web'

export default function Demo() {
  const [value, setValue] = useState('')
  const [touched, setTouched] = useState(false)
  return (
    <TextField
      value={value}
      onChange={setValue}
      onBlur={() => setTouched(true)}
      isInvalid={touched && value.trim().length < 2}
    >
      <Label>用户名</Label>
      <Input placeholder="输入用户名" />
      <FieldError>请输入至少两个字符</FieldError>
    </TextField>
  )
}
