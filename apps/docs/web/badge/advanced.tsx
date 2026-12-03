import { Avatar, Badge } from '@lego/ui-web'

export default function Demo() {
  return (
    <>
      <Badge count={120} overflowCount={99}>
        <Avatar fallback="甲" />
      </Badge>
      <Badge count={0} showZero>
        <Avatar fallback="乙" />
      </Badge>
    </>
  )
}
