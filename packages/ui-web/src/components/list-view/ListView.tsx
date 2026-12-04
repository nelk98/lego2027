import { GridList, GridListItem, type GridListProps } from 'react-aria-components/GridList'
import { ListLayout, Virtualizer } from 'react-aria-components/Virtualizer'
import { Checkbox } from '@heroui/react/checkbox'
import type { ReactNode } from 'react'

export interface ListViewItem {
  /** 在列表中唯一且稳定，数字和字符串保留原类型。 */
  key: string | number
  /** 也用于键盘输入定位，自定义行内容时仍需提供。 */
  title: string
  description?: ReactNode
  icon?: ReactNode
  disabled?: boolean
}

export interface ListViewProps<T extends ListViewItem = ListViewItem>
  extends Pick<GridListProps<T>, 'selectionMode' | 'className' | 'aria-label'> {
  variant?: 'primary' | 'secondary'
  virtualized?: boolean
  /** 虚拟滚动的预估行高，单位为像素。 */
  rowHeight?: number
  items: readonly T[]
  selectedKeys?: readonly T['key'][]
  defaultSelectedKeys?: readonly T['key'][]
  /** 按列表顺序返回可选项的键和原始数据，全选也返回数组。 */
  onSelectionChange?: (keys: T['key'][], items: T[]) => void
  onAction?: (key: T['key'], item: T) => void
  /** 替换图标、标题和说明，保留选择控件和键盘行为。 */
  renderItem?: (item: T) => ReactNode
  emptyText?: ReactNode
}

export function ListView<T extends ListViewItem>({
  items,
  onSelectionChange,
  onAction,
  renderItem,
  emptyText = '暂无数据',
  selectionMode = 'none',
  variant = 'primary',
  virtualized = false,
  rowHeight = 48,
  'aria-label': label = '列表',
  ...props
}: ListViewProps<T>) {
  const list = (
    <GridList
      data-lego-list={variant}
      {...props}
      aria-label={label}
      selectionMode={selectionMode}
      items={items}
      dependencies={[renderItem, variant, selectionMode]}
      disabledKeys={items.filter(item => item.disabled).map(item => item.key)}
      renderEmptyState={() => emptyText}
      onSelectionChange={keys => {
        const selected = items.filter(item => !item.disabled && (keys === 'all' || keys.has(item.key)))
        onSelectionChange?.(
          selected.map(item => item.key),
          selected
        )
      }}
      onAction={
        onAction &&
        (key => {
          const item = items.find(item => item.key === key)
          if (item && !item.disabled) onAction(item.key, item)
        })
      }
    >
      {item => (
        <GridListItem className="lego-list-row" id={item.key} textValue={item.title}>
          {selectionMode !== 'none' && (
            <Checkbox
              slot="selection"
              aria-label={'选择' + item.title}
              variant={variant === 'primary' ? 'secondary' : 'primary'}
            >
              <Checkbox.Control>
                <Checkbox.Indicator />
              </Checkbox.Control>
            </Checkbox>
          )}
          <div className="lego-list-content">
            {renderItem ? (
              renderItem(item)
            ) : (
              <>
                {item.icon}
                <div className="lego-list-view-text">
                  <span>{item.title}</span>
                  {item.description != null && <span className="lego-list-description">{item.description}</span>}
                </div>
              </>
            )}
          </div>
        </GridListItem>
      )}
    </GridList>
  )
  return virtualized ? (
    <Virtualizer layout={ListLayout} layoutOptions={{ estimatedRowHeight: rowHeight }}>
      {list}
    </Virtualizer>
  ) : (
    list
  )
}
