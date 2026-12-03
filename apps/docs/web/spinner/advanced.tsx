import { Spinner } from '@lego/ui-web'

export default function Demo() {
  return (
    <div role="status" aria-label="加载中">
      <Spinner size="sm" /> <Spinner /> <Spinner size="lg" />
    </div>
  )
}
