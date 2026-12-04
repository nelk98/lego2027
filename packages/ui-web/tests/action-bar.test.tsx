// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, render, screen, fireEvent } from '@testing-library/react'
import { ActionBar } from '@lego/ui-web'

afterEach(cleanup)

it('显式关闭优先于计数，操作返回 key，关闭只通知调用方', () => {
  const onAction = vi.fn()
  const onClose = vi.fn()
  const props = {
    count: 2,
    onAction,
    onClose,
    actions: [
      { key: 'edit', label: '编辑' },
      { key: 'delete', label: '删除', disabled: true },
      { key: 'save', label: '保存', loading: true }
    ]
  }
  const view = render(<ActionBar {...props} open={false} />)
  expect(screen.queryByRole('toolbar')).toBeNull()
  view.rerender(<ActionBar {...props} />)
  for (const name of ['编辑', '删除', '保存', '关闭']) fireEvent.click(screen.getByRole('button', { name }))
  expect(onAction.mock.calls).toEqual([['edit']])
  expect(onClose).toHaveBeenCalledOnce()
  expect(screen.getByRole('toolbar')).toBeTruthy()
})

it('关闭时立即禁用交互，快速重开后保持可用', async () => {
  const view = render(<ActionBar open count={2} />)
  view.rerender(<ActionBar open={false} />)
  expect(view.container.querySelector('[inert]')).toBeTruthy()
  view.rerender(<ActionBar open count={1} />)
  await new Promise(resolve => setTimeout(resolve, 200))
  expect(screen.getByRole('toolbar').textContent).toContain('1')
  expect(view.container.querySelector('[inert]')).toBeNull()
})
