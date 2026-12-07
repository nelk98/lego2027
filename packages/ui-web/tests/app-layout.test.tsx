// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { AppLayout, type AppLayoutItem } from '@lego/ui-web'

afterEach(cleanup)

const items: AppLayoutItem[] = [
  { key: 'list', label: '事项', href: '/items' },
  { key: 'projects', label: '项目', href: '/projects' }
]

it('保留链接地址，菜单选中态跟随外部路由，切换时重置正文滚动', () => {
  const view = (activeKey: string) => (
    <AppLayout brand="工作区" items={items} activeKey={activeKey}>
      页面内容
    </AppLayout>
  )
  const { rerender } = render(view('list'))
  const link = screen.getByRole('link', { name: '事项' })
  expect(link.getAttribute('href')).toBe('/items')
  expect(link.getAttribute('aria-current')).toBe('page')
  screen.getByRole('region', { name: '正文' }).scrollTop = 120
  rerender(view('projects'))
  expect(link.hasAttribute('aria-current')).toBe(false)
  expect(screen.getByRole('link', { name: '项目' }).getAttribute('aria-current')).toBe('page')
  expect(screen.getByRole('region', { name: '正文' }).scrollTop).toBe(0)
})

it('路由链接适配器接收当前项和无障碍属性', () => {
  const navigate = vi.fn()
  render(
    <AppLayout
      brand="工作区"
      items={items}
      activeKey="list"
      renderLink={(item, props) => (
        <a
          {...props}
          href={'#' + item.href}
          onClick={event => {
            event.preventDefault()
            props.onClick(event)
            navigate(item.key)
          }}
        />
      )}
    >
      正文
    </AppLayout>
  )
  const link = screen.getByRole('link', { name: '项目' })
  expect(link.getAttribute('href')).toBe('#/projects')
  fireEvent.click(link)
  expect(navigate).toHaveBeenCalledWith('projects')
})
