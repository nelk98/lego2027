import { act, create, type ReactTestRenderer } from 'react-test-renderer'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { Badge } from '../src/components/badge/Badge.tsx'
import { NumberStepper, type NumberStepperProps } from '../src/components/number-stepper/NumberStepper.tsx'
import { ProgressBar } from '../src/components/progress-bar/ProgressBar.tsx'
import type { ReactElement } from 'react'

vi.mock('../src/components/native-theme-provider/NativeThemeProvider.tsx', async () => {
  const { getNativeComponentTheme } = await import('@lego/styles/native')
  const { defaultTheme } = await import('@lego/core/theme')
  return { useNativeColors: () => getNativeComponentTheme(defaultTheme) }
})
vi.mock('../src/components/pressable-feedback/PressableFeedback.tsx', () => ({ PressableFeedback: 'Pressable' }))

vi.mock('react-native', async () => ({
  ...(await import('./motion-mock.ts')).motionMock,
  Platform: { OS: 'ios' },
  View: 'View',
  Pressable: 'Pressable',
  Text: 'Text',
  StyleSheet: {
    create: (styles: unknown) => styles,
    flatten: (styles: unknown) =>
      Array.isArray(styles) ? Object.assign({}, ...styles.flat(Infinity).filter(Boolean)) : styles
  }
}))

let root: ReactTestRenderer
beforeEach(() => vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true))
afterEach(() => {
  act(() => root?.unmount())
  vi.useRealTimers()
  vi.unstubAllGlobals()
})
function render(element: ReactElement) {
  act(() => {
    root = create(element)
  })
}
function stepper(props: NumberStepperProps = {}) {
  return <NumberStepper minValue={0} maxValue={1} step={0.1} {...props} />
}
function increment() {
  return root.root.findByProps({ accessibilityLabel: '增加数量', accessibilityRole: 'button' })
}

it('徽标保留零计数和锚点，无内容时展示圆点', () => {
  render(<Badge anchor={<Badge>锚点</Badge>}>{0}</Badge>)
  expect(root.root.findAll(node => node.children.includes('0'))).toHaveLength(1)
  expect(root.root.findAll(node => node.children.includes('锚点'))).toHaveLength(1)
  act(() => root.update(<Badge />))
  expect(
    root.root
      .findByProps({ pointerEvents: 'none' })
      .props.style.flat()
      .some((style: { width?: number } | undefined) => style?.width === 10)
  ).toBe(true)
})

it('百分比按区间归一化，超界、空区间和无效输入得到可读结果', () => {
  render(<ProgressBar value={15} minValue={10} maxValue={30} />)
  const value = () => root.root.findByProps({ accessibilityRole: 'progressbar' }).props.accessibilityValue
  expect(value().text).toBe('25%')
  act(() => root.update(<ProgressBar value={120} />))
  expect(value().now).toBe(100)
  act(() => root.update(<ProgressBar value={4} minValue={10} maxValue={1} />))
  expect(value().now).toBe(0)
  act(() => root.update(<ProgressBar value={NaN} />))
  expect(value().now).toBe(0)
})

it('受控步进由父级更新，小数不会产生尾差，达到上界后禁用', () => {
  const onValueChange = vi.fn()
  render(stepper({ value: 0.2, onValueChange }))
  act(() => increment().props.onPress())
  act(() => increment().props.onPress())
  expect(onValueChange.mock.calls).toEqual([[0.3], [0.3]])
  act(() => root.update(stepper({ value: 1, onValueChange })))
  expect(increment().props.disabled).toBe(true)
  act(() => increment().props.onPress())
  expect(onValueChange).toHaveBeenCalledTimes(2)
})

it('非受控长按支持连续步进，松开停止', () => {
  vi.useFakeTimers()
  const onValueChange = vi.fn()
  render(stepper({ defaultValue: 0.4, onValueChange }))
  act(() => increment().props.onLongPress())
  act(() => vi.advanceTimersByTime(120))
  expect(onValueChange.mock.calls).toEqual([[0.5], [0.6]])
  act(() => increment().props.onPressOut())
  act(() => vi.advanceTimersByTime(480))
  expect(onValueChange).toHaveBeenCalledTimes(2)
})
