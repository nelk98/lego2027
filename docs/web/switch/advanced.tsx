import { Switch } from '@lego/ui-web'

export default function Demo() {
  return (
    <>
      <Switch label="接收提醒" defaultChecked />
      <Switch label="固定设置" defaultChecked disabled />
    </>
  )
}
