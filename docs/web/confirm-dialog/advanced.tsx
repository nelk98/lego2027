import { useState } from 'react'
import { ConfirmDialog } from '@lego/ui-web'

export default function Demo() {
  const [text, setText] = useState('草稿内容')
  return (
    <>
      <ConfirmDialog
        title="清空草稿？"
        triggerLabel="清空草稿"
        confirmLabel="清空"
        cancelLabel="保留"
        onConfirm={() => setText('')}
      />
      <output>{text || '草稿已清空'}</output>
    </>
  )
}
