import { Input } from '@lego/ui-web'

export default function Demo() {
  return (
    <>
      <Input aria-label="只读" defaultValue="只读内容" readOnly />
      <Input aria-label="禁用" defaultValue="暂不可编辑" disabled />
    </>
  )
}
