import { useState } from 'react'
import { Disclosure, Switch } from '@lego/ui-web'

export default function Demo() {
  const [open, setOpen] = useState(true)
  return (
    <>
      <Switch label="展开" checked={open} onChange={setOpen} />
      <Disclosure title="说明" isExpanded={open} onExpandedChange={setOpen}>
        可从两个入口切换
      </Disclosure>
    </>
  )
}
