import { useState } from 'react'
import { Dialog } from '@lego/ui-web'

export default function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <Dialog
      title="预览设置"
      description="按 Esc 或点击关闭返回。"
      open={open}
      onOpenChange={setOpen}
      triggerLabel="打开预览"
    />
  )
}
