import { Pagination as Hero, type PaginationProps as NativeProps } from '@heroui/react/pagination'
import { Fragment, useState } from 'react'
import { useControlConfig } from '../config-provider/context.ts'

export type PaginationProps = {
  /** 记录总数，零条记录时仍显示第 1 页。 */
  total: number
  pageSize?: number
  current?: number
  defaultCurrent?: number
  /** 页码从 1 开始。总数变化导致的显示校正不会触发事件。 */
  onChange?: (page: number) => void
  disabled?: boolean
  'aria-label'?: string
}

function Root(props: PaginationProps | NativeProps) {
  const [local, setLocal] = useState('total' in props ? (props.defaultCurrent ?? 1) : 1)
  const config = useControlConfig({ disabled: 'disabled' in props ? props.disabled : undefined })
  if (!('total' in props)) return <Hero {...props} />
  const { total, current, pageSize = 10, onChange } = props
  const last = Math.max(
    1,
    Math.ceil((Number.isFinite(total) ? total : 0) / (Number.isInteger(pageSize) && pageSize > 0 ? pageSize : 10))
  )
  const requested = current ?? local
  const page = Math.min(last, Math.max(1, Number.isFinite(requested) ? Math.floor(requested) : 1))
  if (current === undefined && local !== page) setLocal(page)
  function change(n: number) {
    if (n === page || n < 1 || n > last || config.disabled) return
    if (current === undefined) setLocal(n)
    onChange?.(n)
  }
  const pages =
    last <= 5
      ? Array.from({ length: last }, (_, i) => i + 1)
      : [...new Set([1, page - 1, page, page + 1, last].filter(n => n >= 1 && n <= last))]
  return (
    <Hero aria-label={props['aria-label'] ?? '分页'}>
      <Hero.Content style={{ flexWrap: 'wrap' }}>
        <Hero.Item>
          <Hero.Previous
            aria-label="上一页"
            isDisabled={config.disabled || page === 1}
            onPress={() => change(page - 1)}
          >
            <Hero.PreviousIcon />
          </Hero.Previous>
        </Hero.Item>
        {pages.map((n, i) => (
          <Fragment key={n}>
            {i > 0 && n - pages[i - 1] > 1 && (
              <Hero.Item>
                <Hero.Ellipsis />
              </Hero.Item>
            )}
            <Hero.Item>
              <Hero.Link isActive={page === n} isDisabled={config.disabled} onPress={() => change(n)}>
                {n}
              </Hero.Link>
            </Hero.Item>
          </Fragment>
        ))}
        <Hero.Item>
          <Hero.Next aria-label="下一页" isDisabled={config.disabled || page === last} onPress={() => change(page + 1)}>
            <Hero.NextIcon />
          </Hero.Next>
        </Hero.Item>
      </Hero.Content>
      <Hero.Summary>第 {page} 页</Hero.Summary>
    </Hero>
  )
}

export const Pagination: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero)
