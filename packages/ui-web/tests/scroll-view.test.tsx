// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { createRef, StrictMode } from 'react'
import { afterEach, expect, it, vi } from 'vitest'
import { ScrollView } from '@lego/ui-web'
import { OverlayScrollbars } from 'overlayscrollbars'

afterEach(cleanup)

it('滚动区具名、可聚焦，未启用分页时不读高度，卸载清理实例', () => {
  const ref = createRef<HTMLDivElement>(),
    scroll = vi.fn()
  const { container, unmount } = render(
    <StrictMode>
      <ScrollView ref={ref} aria-label="正文" onScroll={scroll}>
        文本
      </ScrollView>
    </StrictMode>
  )
  const el = screen.getByRole('region', { name: '正文' })
  expect(ref.current).toBe(el)
  expect(el.tabIndex).toBe(0)
  const host = container.firstElementChild as HTMLElement
  expect(OverlayScrollbars(host)?.elements().viewport).toBe(el)
  const read = vi.fn(() => 800)
  Object.defineProperty(el, 'scrollHeight', { get: read })
  fireEvent.scroll(el)
  expect(scroll).toHaveBeenCalledOnce()
  expect(read).not.toHaveBeenCalled()
  unmount()
  expect(OverlayScrollbars(host)).toBeUndefined()
})

it('追加后一步跳到底仍触发，配置撤回、向上或横向滚动不重复触发', () => {
  const lower = vi.fn()
  const { container, rerender } = render(<ScrollView overflow={{ x: 'hidden' }} onScrollToLower={lower} />)
  const el = screen.getByRole('region')
  let height = 200
  Object.defineProperties(el, { scrollHeight: { get: () => height }, clientHeight: { value: 200 } })
  const go = (top: number) => fireEvent.scroll(el, { target: { scrollTop: top } })
  go(0)
  height = 800
  go(449)
  expect(lower).not.toHaveBeenCalled()
  go(450)
  go(600)
  expect(lower).toHaveBeenCalledOnce()
  height = 1200
  go(1000)
  expect(lower).toHaveBeenCalledTimes(2)
  rerender(<ScrollView className="changed" trigger="hover" onScrollToLower={() => lower()} />)
  const host = container.firstElementChild as HTMLElement
  expect(OverlayScrollbars(host)?.options().overflow.x).toBe('scroll')
  expect(host.classList.contains('changed')).toBe(true)
  go(990)
  go(990)
  expect(lower).toHaveBeenCalledTimes(2)
  go(800)
  go(850)
  expect(lower).toHaveBeenCalledTimes(3)
})

it('关闭纵向滚动时停用分页，负阈值仅在底部触发，更新阈值本身不触发', () => {
  const lower = vi.fn()
  const view = (hidden: boolean, threshold: number) => (
    <ScrollView overflow={{ y: hidden ? 'hidden' : 'scroll' }} lowerThreshold={threshold} onScrollToLower={lower} />
  )
  const { rerender } = render(view(true, 150))
  const el = screen.getByRole('region')
  Object.defineProperties(el, { scrollHeight: { value: 500 }, clientHeight: { value: 200 } })
  const go = (scrollTop: number) => fireEvent.scroll(el, { target: { scrollTop } })
  go(200)
  rerender(view(false, -1))
  go(299)
  expect(lower).not.toHaveBeenCalled()
  go(300)
  rerender(view(false, NaN))
  go(299)
  go(300)
  expect(lower).toHaveBeenCalledOnce()
  go(149)
  go(150)
  expect(lower).toHaveBeenCalledTimes(2)
})

it('挂载到已有容器时使用组件主题，切换目标后释放原容器', () => {
  const first = document.createElement('section')
  const second = document.createElement('section')
  document.body.append(first, second)
  try {
    const { rerender, unmount } = render(<ScrollView target={first} />)
    expect(OverlayScrollbars(first)?.elements().scrollbarVertical.scrollbar.classList.contains('lego-scrollbar')).toBe(
      true
    )
    rerender(<ScrollView target={second} overflow={{ x: 'hidden' }} />)
    expect(OverlayScrollbars(first)).toBeUndefined()
    expect(OverlayScrollbars(second)?.options().overflow.x).toBe('hidden')
    unmount()
    expect(OverlayScrollbars(second)).toBeUndefined()
  } finally {
    first.remove()
    second.remove()
  }
})
