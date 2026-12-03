import { Checkbox } from '@lego/ui-web'

export default function Demo() {
  return (
    <>
      <Checkbox label="接收提醒" defaultChecked />
      <Checkbox label="固定设置" defaultChecked disabled />
    </>
  )
}
