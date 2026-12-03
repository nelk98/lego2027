import { Button, ConfigProvider } from '@lego/ui-web'

export default function Demo() {
  return (
    <ConfigProvider size="small">
      <Button>小尺寸</Button>
      <ConfigProvider size="large">
        <Button>大尺寸</Button>
      </ConfigProvider>
    </ConfigProvider>
  )
}
