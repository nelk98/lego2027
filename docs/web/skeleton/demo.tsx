import { Skeleton } from '@lego/ui-web'

export default function Demo() {
  return (
    <div role="status" aria-label="正在加载摘要" style={{ width: '100%' }}>
      <Skeleton style={{ height: 18, width: '40%' }} />
      <Skeleton style={{ height: 14, marginTop: 12 }} />
    </div>
  )
}
