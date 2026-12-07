import { useState } from 'react'
import { Button, Popover } from '@lego/ui-web'

export default function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <Popover
      isOpen={open}
      onOpenChange={setOpen}
      title="设置"
      content={<Button onClick={() => setOpen(false)}>完成</Button>}
    >
      <Button>打开设置</Button>
    </Popover>
  )
}
