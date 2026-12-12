import type { ReactNode } from 'react'

interface FieldExamplesProps<T extends { value: string; note: string }> {
  field: string
  /** 字段的固定 TSX 用法，显示在所有变体上方。 */
  usage: string
  examples: readonly T[]
  /** 输入框、表单等需要更多横向空间时启用宽卡。 */
  wide?: boolean
  renderControl: (example: T) => ReactNode
  status?: string
}

export function FieldExamples<T extends { value: string; note: string }>({
  field,
  usage,
  examples,
  wide,
  renderControl,
  status
}: FieldExamplesProps<T>) {
  return (
    <div className="api-stage" role="group" aria-label={field + ' 试用'}>
      <div className="api-example">
        <strong>用法示例</strong>
        <pre>
          <code>{usage}</code>
        </pre>
      </div>
      <div className="api-cards" data-wide={wide || undefined}>
        {examples.map(item => (
          <div key={item.value} className="api-card">
            <code>{item.value}</code>
            <p>{item.note}</p>
            <div className="api-card-control">{renderControl(item)}</div>
          </div>
        ))}
      </div>
      {status && <output>{status}</output>}
    </div>
  )
}
