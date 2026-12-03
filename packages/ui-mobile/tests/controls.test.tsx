// @vitest-environment jsdom
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { MobileChoice, MobilePanel } from '../src/index.ts'

// 保留 H5 自定义元素的属性语义，包括 React 18 对 disabled={false} 的字符串化处理。
vi.mock('@tarojs/components', () => ({ Button: 'taro-button-core', View: 'section', Text: 'span' }))

beforeEach(() => vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true))
afterEach(() => vi.unstubAllGlobals())

it('选择事件由父组件处理，禁用后保留受控值且忽略点击', () => {
  const host = document.createElement('div')
  const root = createRoot(host)
  const onChoose = vi.fn()
  const render = (selected: boolean, disabled = false) =>
    act(() => root.render(<MobileChoice label="青色" selected={selected} disabled={disabled} onChoose={onChoose} />))

  try {
    render(false)
    const button = host.querySelector<HTMLElement>('taro-button-core')!
    expect(button.hasAttribute('disabled')).toBe(false)
    act(() => button.click())
    expect(onChoose).toHaveBeenCalledTimes(1)
    expect(button.getAttribute('aria-pressed')).toBe('false')

    render(true, true)
    expect(button.hasAttribute('disabled')).toBe(true)
    act(() => button.click())
    expect(button.getAttribute('aria-pressed')).toBe('true')
    expect(onChoose).toHaveBeenCalledTimes(1)

    render(true)
    expect(button.hasAttribute('disabled')).toBe(false)
    act(() => button.click())
    expect(onChoose).toHaveBeenCalledTimes(2)
  } finally {
    act(() => root.unmount())
  }
})

it('面板显示标题、可选标签和 children', () => {
  const host = document.createElement('div')
  const root = createRoot(host)
  try {
    act(() =>
      root.render(
        <MobilePanel title="外观" label="主题">
          选项
        </MobilePanel>
      )
    )
    expect(host.querySelector('.lego-panel-title')?.textContent).toBe('外观')
    expect(host.querySelector('.lego-panel-label')?.textContent).toBe('主题')
    expect(host.querySelector('.lego-panel')?.lastChild?.textContent).toBe('选项')
  } finally {
    act(() => root.unmount())
  }
})
