import { act, type ReactElement } from 'react'
import { create, type ReactTestRenderer } from 'react-test-renderer'
import { afterEach, expect, it, vi } from 'vitest'
import { TextInput, Pressable, View, Text } from 'react-native'
import { InputOTP } from '../src/components/input-otp/InputOTP.tsx'
import { RadioGroup } from '../src/components/radio-group/RadioGroup.tsx'
import { SearchField } from '../src/components/search-field/SearchField.tsx'
import { Slider } from '../src/components/slider/Slider.tsx'
import { TextField } from '../src/components/text-field/TextField.tsx'
import { Checkbox } from '../src/components/checkbox/Checkbox.tsx'

vi.mock('react-native', async () => ({
  ...(await import('./motion-mock.ts')).motionMock,
  Platform: { OS: 'ios' },
  Text: 'Text',
  View: 'View',
  Pressable: 'Pressable',
  Switch: 'Switch',
  TextInput: 'TextInput',
  StyleSheet: {
    flatten: (styles: unknown) => Object.assign({}, ...[styles].flat(Infinity).filter(Boolean)),
    create: (styles: unknown) => styles,
    absoluteFillObject: { position: 'absolute' }
  },
  I18nManager: { isRTL: false }
}))

let renderer: ReactTestRenderer
function render(element: ReactElement) {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  act(() => {
    renderer = create(element)
  })
  return renderer.root
}
afterEach(() => {
  act(() => renderer?.unmount())
  vi.unstubAllGlobals()
})

it('粘贴短信提取验证码，拒绝无效输入并仅在填满时通知', () => {
  const complete = vi.fn()
  const change = vi.fn()
  const root = render(<InputOTP maxLength={4} pattern={/^\d+$/} onComplete={complete} onChangeText={change} />)
  const input = root.findByType(TextInput)
  act(() => input.props.onChangeText('x'))
  expect(change).not.toHaveBeenCalled()
  act(() => input.props.onChangeText('本次验证码为 0725，有效期 3 分钟。'))
  expect(input.props.value).toBe('0725')
  expect(complete).toHaveBeenCalledExactlyOnceWith('0725')
  act(() => input.props.onChangeText('072'))
  expect(complete).toHaveBeenCalledTimes(1)
})
it('受控搜索清空时通知调用方，等待新值', () => {
  const change = vi.fn()
  const clear = vi.fn()
  const root = render(<SearchField value="周末" onChangeText={change} onClear={clear} />)
  act(() => root.findByType(Pressable).props.onPress())
  expect(change).toHaveBeenCalledExactlyOnceWith('')
  expect(clear).toHaveBeenCalledTimes(1)
  expect(root.findByType(TextInput).props.value).toBe('周末')
  act(() => renderer.update(<SearchField value="" />))
  expect(root.findAllByType(Pressable)).toHaveLength(0)
})
it('整行选择同步无障碍状态，禁用项忽略选择事件', () => {
  const root = render(
    <RadioGroup
      options={[
        { value: 'a', label: '甲' },
        { value: 'b', label: '乙' },
        { value: 'c', label: '丙', disabled: true }
      ]}
      defaultValue="a"
    />
  )
  const [first, second, disabled] = root.findAllByType(Pressable)
  act(() => second.props.onPress())
  expect(first.props.accessibilityState.checked).toBe(false)
  expect(second.props.accessibilityState.checked).toBe(true)
  act(() => disabled.props.onPress())
  expect(disabled.props.accessibilityState).toEqual({ checked: false, disabled: true })
})
it('受控复选框等待父组件更新', () => {
  const change = vi.fn()
  const root = render(<Checkbox label="包含草稿" selected={false} onSelectedChange={change} />)
  const button = root.findByType(Pressable)
  act(() => button.props.onPress())
  expect(change).toHaveBeenCalledExactlyOnceWith(true)
  expect(button.props.accessibilityState.checked).toBe(false)
})
it('错误替换说明并传递输入框的提示及禁用状态', () => {
  const root = render(<TextField label="标题" description="简短标题" disabled error="请补充标题" />)
  const input = root.findByType(TextInput)
  expect(input.props.accessibilityHint).toBe('请补充标题')
  expect(input.props.editable).toBe(false)
  expect(root.findAllByType(Text).some(t => t.props.children === '简短标题')).toBe(false)
  expect(root.findByProps({ accessibilityRole: 'alert' }).props.children).toBe('请补充标题')
})
it('滑块吸附步长，拖动结束仅触发一次提交', () => {
  const end = vi.fn()
  const root = render(<Slider defaultValue={10} step={5} onChangeEnd={end} />)
  const track = root.findAllByType(View)[0]
  act(() => track.props.onLayout({ nativeEvent: { layout: { width: 128, height: 44 } } }))
  act(() => track.props.onResponderGrant({ nativeEvent: { locationX: 44 } }))
  act(() => track.props.onResponderMove({ nativeEvent: { locationX: 94 } }))
  act(() => track.props.onResponderRelease())
  expect(end).toHaveBeenCalledExactlyOnceWith(80)
  expect(root.findByProps({ accessibilityRole: 'adjustable' }).props.accessibilityValue.now).toBe(80)
})
it('区间滑块的辅助功能调节不能越过相邻值', () => {
  const end = vi.fn()
  const root = render(<Slider defaultValue={[25, 30]} step={10} onChangeEnd={end} />)
  const thumb = root.findAllByProps({ accessibilityRole: 'adjustable' })[0]
  act(() => thumb.props.onAccessibilityAction({ nativeEvent: { actionName: 'increment' } }))
  expect(end).toHaveBeenCalledExactlyOnceWith([30, 30])
})
it('重合的区间滑块可向两侧重新拉开', () => {
  const end = vi.fn()
  const root = render(<Slider defaultValue={[40, 40]} onChangeEnd={end} />)
  const track = root.findAllByType(View)[0]
  act(() => track.props.onLayout({ nativeEvent: { layout: { width: 128, height: 44 } } }))
  act(() => track.props.onResponderGrant({ nativeEvent: { locationX: 54 } }))
  act(() => track.props.onResponderMove({ nativeEvent: { locationX: 74 } }))
  act(() => track.props.onResponderRelease())
  expect(end).toHaveBeenCalledExactlyOnceWith([40, 60])
})
