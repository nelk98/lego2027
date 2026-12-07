import { act, type ReactElement } from 'react'
import { create, type ReactTestRenderer } from 'react-test-renderer'
import { afterEach, expect, it, vi } from 'vitest'
import { InputOTP as NativeInputOTP } from 'heroui-native/input-otp'
import { InputGroup as NativeInputGroup } from 'heroui-native/input-group'
import { SearchField as NativeSearchField } from 'heroui-native/search-field'
import { RadioGroup as NativeRadioGroup } from 'heroui-native/radio-group'
import { Separator as NativeSeparator } from 'heroui-native/separator'
import { Checkbox as NativeCheckbox } from 'heroui-native/checkbox'
import { ControlField as NativeControlField } from 'heroui-native/control-field'
import { Radio as NativeRadio } from 'heroui-native/radio'
import { Switch as NativeSwitch } from 'heroui-native/switch'
import { Input as NativeInput } from 'heroui-native/input'
import { Label as NativeLabel } from 'heroui-native/label'
import { Description as NativeDescription } from 'heroui-native/description'
import { FieldError as NativeFieldError } from 'heroui-native/field-error'
import { Slider as NativeSlider } from 'heroui-native/slider'
import { InputOTP } from '../src/components/input-otp/InputOTP.tsx'
import { InputGroup } from '../src/components/input-group/InputGroup.tsx'
import { RadioGroup } from '../src/components/radio-group/RadioGroup.tsx'
import { SearchField } from '../src/components/search-field/SearchField.tsx'
import { Slider } from '../src/components/slider/Slider.tsx'
import { TextField } from '../src/components/text-field/TextField.tsx'
import { Checkbox } from '../src/components/checkbox/Checkbox.tsx'
import { Radio } from '../src/components/radio/Radio.tsx'
import { Switch } from '../src/components/switch/Switch.tsx'

vi.mock('react-native', () => ({
  Platform: { OS: 'web' },
  Text: 'Text',
  View: 'View',
  StyleSheet: { create: (s: unknown) => s, absoluteFillObject: { position: 'absolute' } }
}))
// 替身只标记官方组件及其子插槽；不模拟 HeroUI 自身的手势、状态或动画。
const mockComponent = vi.hoisted(() => async (name: string, slots: string[] = []) => {
  const { createElement } = await import('react')
  const node = (tag: string) => (props: Record<string, unknown>) => createElement(tag, props)
  return { [name]: Object.assign(node(name), Object.fromEntries(slots.map(slot => [slot, node(name + '.' + slot)]))) }
})
vi.mock('heroui-native/text', () => mockComponent('Typography'))
vi.mock('heroui-native/input', () => mockComponent('Input'))
vi.mock('heroui-native/input-otp', () =>
  mockComponent('InputOTP', ['Group', 'Slot', 'SlotValue', 'SlotPlaceholder', 'SlotCaret', 'Separator'])
)
vi.mock('heroui-native/input-group', () => mockComponent('InputGroup', ['Input', 'Prefix', 'Suffix']))
vi.mock('heroui-native/text-field', () => mockComponent('TextField'))
vi.mock('heroui-native/radio-group', () => mockComponent('RadioGroup', ['Item']))
vi.mock('heroui-native/radio', () => mockComponent('Radio'))
vi.mock('heroui-native/checkbox', () => mockComponent('Checkbox'))
vi.mock('heroui-native/switch', () => mockComponent('Switch'))
vi.mock('heroui-native/label', () => mockComponent('Label', ['Text']))
vi.mock('heroui-native/description', () => mockComponent('Description'))
vi.mock('heroui-native/field-error', () => mockComponent('FieldError'))
vi.mock('heroui-native/control-field', () => mockComponent('ControlField', ['Indicator']))
vi.mock('heroui-native/search-field', () =>
  mockComponent('SearchField', ['Group', 'SearchIcon', 'Input', 'ClearButton'])
)
vi.mock('heroui-native/slider', () => mockComponent('Slider', ['Thumb', 'Track', 'Fill']))
vi.mock('heroui-native/separator', () => mockComponent('Separator'))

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

it('验证码保留整段粘贴转换，仅从未填满变为填满时回调，隐藏已填的字符', () => {
  const complete = vi.fn(),
    change = vi.fn()
  const root = render(
    <InputOTP
      maxLength={4}
      groupSize={2}
      pattern={/^\d+$/}
      secureTextEntry
      onComplete={complete}
      onChangeText={change}
    />
  )
  const input = root.findByType(NativeInputOTP)
  expect(input.props.textInputProps.maxLength).toBeUndefined()
  expect(root.findAllByType(NativeInputOTP.Separator)).toHaveLength(1)
  act(() => input.props.onChange('x'))
  expect(change).not.toHaveBeenCalled()
  act(() => input.props.onChange(input.props.pasteTransformer('本次验证码为 0725，有效期 3 分钟。')))
  expect(input.props.value).toBe('0725')
  expect(root.findAllByType(NativeInputOTP.SlotValue).map(n => n.props.children)).toEqual(['•', '•', '•', '•'])
  act(() => input.props.onChange('0735'))
  expect(complete).toHaveBeenCalledExactlyOnceWith('0725')
})
it('前后缀交给官方 InputGroup 测宽，单一输入控件接收事件和错误状态', () => {
  const focus = vi.fn()
  const root = render(<InputGroup invalid prefix="约" suffix="分钟" onFocus={focus} />)
  expect(root.findAllByType(NativeInputGroup.Prefix)).toHaveLength(1)
  expect(root.findAllByType(NativeInputGroup.Suffix)).toHaveLength(1)
  expect(root.findByType(NativeInputGroup.Input).props).toMatchObject({ isInvalid: true, onFocus: focus })
})
it('搜索由调用方控制查询词，禁用时移除清除操作', () => {
  const change = vi.fn(),
    clear = vi.fn()
  const root = render(<SearchField value="周末" onChangeText={change} onClear={clear} />)
  const search = root.findByType(NativeSearchField)
  act(() => {
    search.props.onChange('')
    root.findByType(NativeSearchField.ClearButton).props.onPress()
  })
  expect(change).toHaveBeenCalledExactlyOnceWith('')
  expect(clear).toHaveBeenCalledOnce()
  expect(search.props.value).toBe('周末')
  act(() => renderer.update(<SearchField disabled value="周末" />))
  expect(root.findAllByType(NativeSearchField.ClearButton)).toHaveLength(0)
  expect(root.findByType(NativeSearchField.Input).props.editable).toBe(false)
})
it('单选组适配选项的禁用和说明，重复选择不发出事件', () => {
  const change = vi.fn()
  const root = render(
    <RadioGroup
      options={[
        { value: 'a', label: '甲' },
        { value: 'b', label: '乙' },
        { value: 'c', label: '丙', disabled: true, description: '暂不可用' }
      ]}
      defaultValue="a"
      showDividers
      onValueChange={change}
    />
  )
  const group = root.findByType(NativeRadioGroup)
  act(() => group.props.onValueChange('b'))
  act(() => group.props.onValueChange('b'))
  expect(group.props.value).toBe('b')
  expect(change).toHaveBeenCalledExactlyOnceWith('b')
  expect(root.findAllByType(NativeRadioGroup.Item)[2].props).toMatchObject({
    isDisabled: true,
    accessibilityHint: '暂不可用'
  })
  expect(root.findAllByType(NativeSeparator)).toHaveLength(2)
})
it('整行复选、单选及开关使用对应的官方指示器并保持只读状态', () => {
  const change = vi.fn()
  const root = render(
    <Checkbox label="包含草稿" indicatorVariant="secondary" selected={false} onSelectedChange={change} />
  )
  expect(root.findByType(NativeCheckbox).props.variant).toBe('secondary')
  const field = () => renderer.root.findByType(NativeControlField)
  act(() => field().props.onSelectedChange(true))
  expect(field().props.accessibilityState.checked).toBe(false)
  expect(change).toHaveBeenCalledExactlyOnceWith(true)
  act(() => renderer.update(<Radio label="默认" selected onSelectedChange={change} />))
  act(() => field().props.onSelectedChange(false))
  expect(change).toHaveBeenCalledTimes(1)
  expect(renderer.root.findAllByType(NativeRadio)).toHaveLength(1)
  act(() => renderer.update(<Switch label="自动保存" defaultSelected />))
  expect(renderer.root.findAllByType(NativeSwitch)).toHaveLength(1)
  act(() => field().props.onSelectedChange(false))
  expect(field().props.accessibilityState.checked).toBe(false)
})
it.each([
  [Checkbox, NativeCheckbox],
  [Radio, NativeRadio],
  [Switch, NativeSwitch]
] as const)('选择字段只在整行暴露焦点和名称', (Field, indicator) => {
  const root = render(<Field label="通知" />)
  const row = root.findByType(NativeControlField)
  expect(row.props).toMatchObject({ accessible: true, accessibilityLabel: '通知', 'aria-checked': false })
  const preventDefault = vi.fn()
  act(() => row.props.onKeyDown({ key: ' ', preventDefault }))
  expect(row.props['aria-checked']).toBe(true)
  expect(preventDefault).toHaveBeenCalledOnce()
  for (const child of [root.findByType(indicator), root.findByType(NativeLabel)]) {
    expect(child.props).toMatchObject({ focusable: false, tabIndex: -1, 'aria-hidden': true })
  }
})

it('错误字段保留标签、说明显隐和无障碍提示', () => {
  const root = render(<TextField required label="标题" description="简短标题" disabled error="请补充标题" />)
  expect(root.findByType(NativeInput).props).toMatchObject({
    editable: false,
    accessibilityLabel: '标题（必填）',
    accessibilityHint: '请补充标题'
  })
  expect(root.findByType(NativeDescription).props).toMatchObject({ hideOnInvalid: true, isInvalid: true })
  expect(root.findByType(NativeFieldError).props).toMatchObject({
    accessibilityRole: 'alert',
    isInvalid: true,
    children: '请补充标题'
  })
})
it('区间输出按数值排序，官方点击和结束事件仍返回调用方的值类型', () => {
  const end = vi.fn()
  const root = render(<Slider defaultValue={[40, 40]} onChangeEnd={end} />)
  const slider = root.findByType(NativeSlider)
  act(() => slider.props.onChange([60, 40]))
  act(() => slider.props.onChangeEnd([60, 40]))
  expect(slider.props.value).toEqual([40, 60])
  expect(end).toHaveBeenCalledExactlyOnceWith([40, 60])
  expect(root.findAllByType(NativeSlider.Thumb)).toHaveLength(2)
})
it('辅助功能步进遵守相邻滑块边界并提交最终值', () => {
  const end = vi.fn()
  const root = render(<Slider defaultValue={[25, 30]} step={10} onChangeEnd={end} />)
  act(() =>
    root.findAllByType(NativeSlider.Thumb)[0].props.onAccessibilityAction({ nativeEvent: { actionName: 'increment' } })
  )
  expect(end).toHaveBeenCalledExactlyOnceWith([30, 30])
})

it('受控滑块延迟回写时仍提交本次拖动的末值', () => {
  const change = vi.fn(),
    end = vi.fn()
  const root = render(<Slider value={20} onChange={change} onChangeEnd={end} />)
  const slider = root.findByType(NativeSlider)
  act(() => slider.props.onChange(45))
  act(() => slider.props.onChangeEnd(20))
  expect(slider.props.value).toBe(20)
  expect(change).toHaveBeenCalledExactlyOnceWith(45)
  expect(end).toHaveBeenCalledExactlyOnceWith(45)
})
