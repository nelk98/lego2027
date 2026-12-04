// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { ListView } from '@lego/ui-web'

afterEach(cleanup)

const items = [
  { key: 1, title: '第一项' },
  { key: 2, title: '第二项', disabled: true },
  { key: 3, title: '第三项' }
]

it('受控全选保留键类型和原始数据，跳过禁用行', () => {
  const change = vi.fn()
  render(<ListView items={items} selectionMode="multiple" selectedKeys={[]} onSelectionChange={change} />)
  fireEvent.keyDown(screen.getAllByRole('row')[0], { key: 'a', ctrlKey: true })
  expect(change).toHaveBeenLastCalledWith([1, 3], [items[0], items[2]])
  expect(screen.queryAllByRole('row', { selected: true })).toHaveLength(0)
})

it('支持默认选择、自定义行内容和空状态', () => {
  const view = render(
    <ListView items={items} selectionMode="single" defaultSelectedKeys={[3]} renderItem={row => row.title + '详情'} />
  )
  expect(screen.getByRole('row', { selected: true }).textContent).toContain('第三项详情')
  view.rerender(<ListView items={[]} emptyText="没有结果" />)
  expect(screen.getByText('没有结果')).toBeTruthy()
})
