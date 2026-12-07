import { useState } from 'react'
import { TextArea } from '@lego/ui-web'

export default function Demo() {
  const [text, setText] = useState('')
  return (
    <>
      <TextArea aria-label="内容" placeholder="输入内容" value={text} onValueChange={setText} />
      <output>{text.length} 字</output>
    </>
  )
}
