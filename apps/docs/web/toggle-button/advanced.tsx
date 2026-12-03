import { useState } from 'react'
import { ToggleButton } from '@lego/ui-web'

export default function Demo() {
  const [bold, setBold] = useState(false)
  return (
    <>
      <ToggleButton isSelected={bold} onChange={setBold}>
        粗体
      </ToggleButton>
      <span style={{ fontWeight: bold ? 700 : 400 }}>预览文字</span>
    </>
  )
}
