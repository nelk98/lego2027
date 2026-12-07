import { useState } from 'react'
import { TextField } from '@lego/ui-web'

export default function Demo() {
  const [note, setNote] = useState('')
  return (
    <TextField
      label="备注"
      multiline
      rows={3}
      value={note}
      onChange={setNote}
      error={note.trim().length < 2 ? '请填写至少两个字符' : undefined}
    />
  )
}
