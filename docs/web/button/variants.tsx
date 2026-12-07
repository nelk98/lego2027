import { Button } from '@lego/ui-web'

export default function Demo() {
  return (
    <>
      <Button>保存</Button>
      <Button variant="secondary">取消</Button>
      <Button variant="tertiary">编辑</Button>
      <Button variant="outline">导出</Button>
      <Button variant="ghost">更多</Button>
      <Button variant="danger">删除</Button>
      <Button variant="danger-soft">移除</Button>
    </>
  )
}
