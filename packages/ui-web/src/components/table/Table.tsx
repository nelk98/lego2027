import { Table as Hero, type TableProps as NativeProps } from '@heroui/react/table'
import type { ReactNode } from 'react'

/** render 优先于 dataIndex，接收整行与从零开始的行号。 */
export type TableColumn<T> = { key: string; title: string } & (
  | { dataIndex: keyof T; render?: never }
  | { dataIndex?: keyof T; render: (row: T, index: number) => ReactNode }
)
export type TableProps<T extends object> = {
  columns: readonly TableColumn<T>[]
  dataSource: readonly T[]
  /** 使用唯一且稳定的字符串或数字，排序后仍指向同一条记录。 */
  rowKey: { [K in keyof T]-?: T[K] extends string | number ? K : never }[keyof T] | ((row: T) => string | number)
  emptyText?: ReactNode
  loading?: boolean
  'aria-label'?: string
}

function Root<T extends object>(props: TableProps<T> | NativeProps) {
  if (!('columns' in props)) return <Hero {...props} />
  const { columns, dataSource, rowKey, emptyText = '暂无数据', loading } = props
  return (
    <Hero style={{ width: '100%' }} aria-busy={loading}>
      <Hero.ScrollContainer>
        <Hero.Content aria-label={props['aria-label'] ?? '数据表格'}>
          <Hero.Header>
            {columns.map((col, i) => (
              <Hero.Column key={col.key} id={col.key} isRowHeader={i === 0}>
                {col.title}
              </Hero.Column>
            ))}
          </Hero.Header>
          <Hero.Body renderEmptyState={() => (loading ? '加载中…' : emptyText)}>
            {(!loading ? dataSource : []).map((row, index) => {
              const key = typeof rowKey === 'function' ? rowKey(row) : (row[rowKey] as string | number)
              return (
                <Hero.Row key={key} id={key}>
                  {columns.map(col => (
                    <Hero.Cell key={col.key}>
                      {col.render ? col.render(row, index) : String(row[col.dataIndex] ?? '')}
                    </Hero.Cell>
                  ))}
                </Hero.Row>
              )
            })}
          </Hero.Body>
        </Hero.Content>
      </Hero.ScrollContainer>
    </Hero>
  )
}

export const Table: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero)
