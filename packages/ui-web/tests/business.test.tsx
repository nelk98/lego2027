// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, render, screen, fireEvent } from '@testing-library/react'
import { Input, Button, Table, TextField, Pagination } from '@lego/ui-web'
afterEach(cleanup)
it('提交期间不重复操作，加载指示替换图标', () => {
  const click = vi.fn()
  const view = render(
    <Button icon="+" onClick={click}>
      保存
    </Button>
  )
  fireEvent.click(screen.getByRole('button'))
  expect(click).toHaveBeenCalledOnce()
  view.rerender(
    <Button loading icon="+" onClick={click}>
      保存
    </Button>
  )
  fireEvent.click(screen.getByRole('button'))
  expect(click).toHaveBeenCalledOnce()
  expect(screen.getByRole('button').textContent).toBe('保存')
})
it('字段提供标签和错误，无需组装子组件', () => {
  render(<TextField label="标题" error="必填" />)
  expect(screen.getByRole('textbox', { name: '标题' }).getAttribute('aria-invalid')).toBe('true')
  expect(screen.getByText('必填')).toBeTruthy()
})
it('表格用记录渲染列', () => {
  render(
    <Table
      aria-label="记录"
      rowKey="id"
      dataSource={[{ id: 1, title: '草稿' }]}
      columns={[{ key: 'title', title: '名称', render: row => row.title }]}
    />
  )
  expect(screen.getByText('草稿')).toBeTruthy()
})
it('分页限制可见页数并支持受控更新', () => {
  const change = vi.fn()
  render(<Pagination total={10000} current={4} onChange={change} />)
  fireEvent.click(screen.getByText('5'))
  expect(change).toHaveBeenCalledWith(5)
  expect(screen.getByText('第 4 页')).toBeTruthy()
  expect(screen.getAllByRole('button').length).toBeLessThan(12)
})

it('非受控分页在总数缩小后校正页码，不额外触发请求', () => {
  const change = vi.fn()
  const view = render(<Pagination total={90} defaultCurrent={8} onChange={change} />)
  view.rerender(<Pagination total={0} onChange={change} />)
  expect(screen.getByText('第 1 页')).toBeTruthy()
  view.rerender(<Pagination total={40} onChange={change} />)
  expect(screen.getByText('第 1 页')).toBeTruthy()
  expect(screen.getByText('3')).toBeTruthy()
  expect(change).not.toHaveBeenCalled()
})

it('单行输入同时保留事件回调和字符串回调', () => {
  const text = vi.fn()
  const event = vi.fn()
  render(<Input aria-label="筛选" onValueChange={text} onChange={event} />)
  fireEvent.change(screen.getByRole('textbox'), { target: { value: '草稿' } })
  expect(text).toHaveBeenCalledWith('草稿')
  expect(event).toHaveBeenCalledOnce()
})
