import { TextArea } from '@lego/ui-web'

export default function Demo() {
  return (
    <>
      <TextArea aria-label="只读" defaultValue="只读内容" readOnly />
      <TextArea aria-label="禁用" defaultValue="暂不可编辑" disabled />
    </>
  )
}
