import { Avatar, Badge } from '@lego/ui-web'

export default function Demo() {
  return (
    <Badge count={3} color="danger">
      <Avatar fallback="林" aria-label="林，3 条消息" />
    </Badge>
  )
}
