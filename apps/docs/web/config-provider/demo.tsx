import { useState } from 'react'
import { Button, ConfigProvider, Switch } from '@lego/ui-web'

export default function Demo() {
  const [disabled, setDisabled] = useState(true)
  return (
    <>
      <Switch label="禁用控件" checked={disabled} onChange={setDisabled} />
      <ConfigProvider disabled={disabled} size="small">
        <Button>继承配置</Button>
        <Button disabled={false}>始终可用</Button>
      </ConfigProvider>
    </>
  )
}
