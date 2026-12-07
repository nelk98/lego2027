import { Avatar } from '@lego/ui-web'

export default function Demo() {
  return (
    <>
      <Avatar size="sm" fallback="小" />
      <Avatar
        size="lg"
        alt="示例头像"
        fallback="示"
        src={
          'data:image/svg+xml,' +
          encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><text x="4" y="30" font-size="28">🌿</text></svg>'
          )
        }
      />
    </>
  )
}
