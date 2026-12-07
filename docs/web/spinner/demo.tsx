import { Spinner } from '@lego/ui-web'

export default function Demo() {
  return (
    <div role="status">
      <Spinner size="sm" aria-hidden="true" /> 正在加载
    </div>
  )
}
