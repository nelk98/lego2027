import { Button, Tooltip } from '@lego/ui-web'

export default function Demo() {
  return (
    <Tooltip delay={200} content="按 Esc 关闭">
      <Button>查看提示</Button>
    </Tooltip>
  )
}
