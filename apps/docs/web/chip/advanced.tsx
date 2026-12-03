import { Chip } from '@lego/ui-web'

export default function Demo() {
  return (
    <>
      <Chip color="warning" size="sm">
        待处理
      </Chip>
      <Chip color="danger" size="sm">
        失败
      </Chip>
    </>
  )
}
