// @vitest-environment jsdom
import { Surface } from '@heroui/react/surface'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { Button, Checkbox, ConfigProvider } from '@lego/ui-web'

afterEach(cleanup)
describe('React 组件公共契约', () => {
  it('控件继承父级设置，显式传入 false 可覆盖禁用状态', () => {
    const onPress = vi.fn()
    function tree(disabled: boolean) {
      return (
        <ConfigProvider disabled={disabled} size="small">
          <Button onPress={onPress}>继承设置</Button>
          <Button disabled={false} size="large">
            覆盖设置
          </Button>
        </ConfigProvider>
      )
    }
    const view = render(tree(true))
    const inherited = screen.getByRole<HTMLButtonElement>('button', { name: '继承设置' })
    const overridden = screen.getByRole<HTMLButtonElement>('button', { name: '覆盖设置' })
    expect(inherited.disabled).toBe(true)
    expect(inherited.dataset.size).toBe('small')
    expect(overridden.disabled).toBe(false)
    expect(overridden.dataset.size).toBe('large')
    fireEvent.click(inherited)
    expect(onPress).not.toHaveBeenCalled()
    view.rerender(tree(false))
    fireEvent.click(inherited)
    expect(onPress).toHaveBeenCalledOnce()
  })

  it('受控 Checkbox 报告下一次选择，由父组件确认界面状态', () => {
    const onChange = vi.fn()
    const view = render(<Checkbox label="显示说明" checked={false} onChange={onChange} />)
    const check = screen.getByRole<HTMLInputElement>('checkbox', { name: '显示说明' })
    fireEvent.click(check)
    expect(onChange).toHaveBeenCalledWith(true)
    expect(check.checked).toBe(false)
    view.rerender(<Checkbox label="显示说明" checked disabled onChange={onChange} />)
    expect(check.checked).toBe(true)
    expect(check.disabled).toBe(true)
  })
})

it('默认 Surface 内使用 secondary，页面上的复选框保持原样', () => {
  const { container } = render(
    <>
      <Checkbox label="页面" />
      <Surface>
        <Checkbox label="卡片" />
      </Surface>
    </>
  )
  expect(container.querySelector('.surface .checkbox--secondary')).not.toBeNull()
  expect(container.querySelectorAll('.checkbox--secondary')).toHaveLength(1)
})
