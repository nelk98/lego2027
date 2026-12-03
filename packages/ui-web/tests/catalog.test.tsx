// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest'
import { cleanup, render } from '@testing-library/react'
import { ConfigProvider, Card, TextField, Input, Tabs, Tooltip, ProgressBar } from '@lego/ui-web'

afterEach(cleanup)

it('组合字段继承卡片和禁用配置，显式属性优先', () => {
  const view = render(
    <ConfigProvider disabled>
      <Card>
        <TextField aria-label="继承">
          <Input />
        </TextField>
        <TextField aria-label="覆盖" variant="primary" isDisabled={false}>
          <Input />
        </TextField>
      </Card>
    </ConfigProvider>
  )
  const inputs = view.container.querySelectorAll('input')
  expect(inputs[0].disabled).toBe(true)
  expect(inputs[0].classList.contains('input--secondary')).toBe(true)
  expect(inputs[1].disabled).toBe(false)
  expect(inputs[1].classList.contains('input--secondary')).toBe(false)
})

it('保留官方组合组件的子组件', () => {
  expect(Tabs.Panel).toBeDefined()
  expect(Tooltip.Content).toBeDefined()
  expect(ProgressBar.Fill).toBeDefined()
})
