import { useState } from 'react'
import { Button, Dialog, TextField } from '@lego/ui-web'

export default function Demo() {
  const [name, setName] = useState('草稿')
  return (
    <Dialog title="修改名称" triggerLabel="编辑名称" footer={<Button slot="close">完成</Button>}>
      <TextField label="名称" value={name} onChange={setName} />
    </Dialog>
  )
}
