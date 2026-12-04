import { Fragment, useEffect, useState, type ReactNode } from 'react'
import { Chip, Separator, Toolbar, Tooltip, type ToolbarProps } from '@heroui/react'
import { Button, type ButtonProps } from '../button/Button.tsx'

export interface ActionBarItem extends Pick<ButtonProps, 'icon' | 'disabled' | 'loading' | 'variant'> {
  /** 同一栏内唯一，触发 onAction 时原样返回。 */
  key: string
  label: string
  danger?: boolean
  /** 在此操作前添加分隔线。 */
  divider?: boolean
}

export interface ActionBarProps extends Omit<ToolbarProps, 'children' | 'prefix' | 'onAction' | 'onClose'> {
  /** 受控显隐。省略时根据 count 是否大于零决定。 */
  open?: boolean
  count?: number
  actions?: readonly ActionBarItem[]
  onAction?: (key: string) => void
  /** 提供后显示关闭按钮，由调用方重置选择或更新 open。 */
  onClose?: () => void
  closeLabel?: string
  /** 替代计数，传 null 隐藏计数。 */
  prefix?: ReactNode
  suffix?: ReactNode
  /** 追加在配置操作之后。 */
  children?: ReactNode
}

export function ActionBar({
  count,
  open = (count ?? 0) > 0,
  actions = [],
  onAction,
  onClose,
  closeLabel = '关闭',
  prefix = count == null ? null : <Chip size="sm">{count}</Chip>,
  children,
  suffix,
  'aria-label': label = '操作',
  isAttached = true,
  ...props
}: ActionBarProps) {
  const [present, setPresent] = useState(open)
  useEffect(() => {
    if (open) {
      setPresent(true)
      return
    }
    if (!present) return
    // 退出期间禁止交互。重新打开时取消卸载，避免快速切换丢失工具栏。
    const delay = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 0 : 180
    const timer = window.setTimeout(() => setPresent(false), delay)
    return () => window.clearTimeout(timer)
  }, [open, present])
  if (!open && !present) return null
  return (
    <div className="lego-action-bar" inert={!open} aria-hidden={!open || undefined}>
      <Toolbar {...props} isAttached={isAttached} aria-label={label}>
        {prefix != null && (
          <>
            <div className="lego-action-bar-group">{prefix}</div>
            <Separator />
          </>
        )}
        <div className="lego-action-bar-group">
          {actions.map(({ key, label, danger, divider, ...button }) => (
            <Fragment key={key}>
              {divider && <Separator orientation="vertical" />}
              <Button
                size="small"
                variant="ghost"
                {...button}
                aria-label={label}
                className={danger ? 'lego-action-bar-danger' : undefined}
                onPress={() => onAction?.(key)}
              >
                <span className={button.icon ? 'lego-action-bar-label' : undefined}>{label}</span>
              </Button>
            </Fragment>
          ))}
          {children}
        </div>
        {(suffix != null || onClose) && (
          <>
            <Separator />
            <div className="lego-action-bar-group">
              {suffix}
              {onClose && (
                <Tooltip>
                  <Button size="small" variant="ghost" aria-label={closeLabel} icon="×" onPress={onClose} />
                  <Tooltip.Content>{closeLabel}</Tooltip.Content>
                </Tooltip>
              )}
            </div>
          </>
        )}
      </Toolbar>
    </div>
  )
}
