import { Button, Tooltip } from '@lego/ui-web'

export default function Demo() {
  return (
    <Tooltip placement="right" delay={0} content="添加一条记录">
      <Button icon="＋" aria-label="添加记录" />
    </Tooltip>
  )
}
