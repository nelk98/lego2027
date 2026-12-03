import { useState } from 'react'
import { Button } from '@lego/ui-web'

export default function Demo() {
  const [count, setCount] = useState(0)
  return (
    <>
      <Button onPress={() => setCount(n => n + 1)}>点击次数 {count}</Button>
      <Button loading variant="secondary">
        处理中
      </Button>
    </>
  )
}
