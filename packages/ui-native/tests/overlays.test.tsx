import type { ReactElement } from 'react'
import { act, create, type ReactTestRenderer } from 'react-test-renderer'
import { Animated } from 'react-native'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { defaultTheme } from '@lego/core/theme'
import { NativeThemeProvider } from '../src/components/native-theme-provider/NativeThemeProvider.tsx'
import { Accordion } from '../src/components/accordion/Accordion.tsx'
import { BottomSheet } from '../src/components/bottom-sheet/BottomSheet.tsx'
import { Dialog } from '../src/components/dialog/Dialog.tsx'
import { ListGroup } from '../src/components/list-group/ListGroup.tsx'
import { Menu } from '../src/components/menu/Menu.tsx'
import { Select } from '../src/components/select/Select.tsx'
import { SubMenu } from '../src/components/sub-menu/SubMenu.tsx'
import { Tabs } from '../src/components/tabs/Tabs.tsx'
import { TagGroup } from '../src/components/tag-group/TagGroup.tsx'
import { Toast } from '../src/components/toast/Toast.tsx'

vi.mock('react-native', async () => ({
  ...(await import('./motion-mock.ts')).motionMock,
  View: 'View',
  Text: 'Text',
  ScrollView: 'ScrollView',
  Modal: 'Modal',
  Pressable: 'Pressable',
  Platform: { OS: 'android' },
  StyleSheet: { create: (styles: unknown) => styles, absoluteFill: {}, hairlineWidth: 1 }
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
    root = create(element, {
      createNodeMock: node => ({
        measureInWindow: (measure: (x: number, y: number, w: number, h: number) => void) => {
          if (node.type === 'Pressable') measure(30, 70, 270, 44)
          else measure(0, 0, 390, 820)
        }
      })
    })
  })
}
function button(label: string) {
  return root.root.findByProps({ accessibilityLabel: label })
}
function press(label: string) {
  act(() => button(label).props.onPress())
}
function layoutPopover() {
  act(() => root.root.findByProps({ animationType: 'none' }).props.onShow())
}
const items = [
  { key: 'a', label: '第一项', children: '甲' },
  { key: 'b', label: '第二项', children: '乙' }
]
const options = items.map(item => ({ label: item.label, value: item.key }))

it('折叠面板的受控值由父组件提交，多开保留之前的面板', () => {
  const change = vi.fn()
  render(<Accordion items={items} expandedKeys={['a']} multiple onExpandedChange={change} />)
  press('第二项')
  expect(change).toHaveBeenCalledWith(['a', 'b'])
  expect(button('第二项').props.accessibilityState.expanded).toBe(false)
  act(() => root.update(<Accordion items={items} expandedKeys={['a', 'b']} multiple onExpandedChange={change} />))
  press('第一项')
  expect(change).toHaveBeenLastCalledWith(['b'])
})
it('切换标签页并请求移除标签', () => {
  const remove = vi.fn()
  render(
    <>
      <Tabs items={items} />
      <TagGroup items={[{ key: 'draft', label: '草稿' }]} selectionMode="multiple" onRemove={remove} />
    </>
  )
  press('第二项')
  expect(button('第二项').props.accessibilityState.selected).toBe(true)
  expect(root.root.findAll(node => node.children.includes('乙'))).toHaveLength(1)
  press('草稿')
  expect(button('草稿').props.accessibilityState.checked).toBe(true)
  press('移除草稿')
  expect(remove).toHaveBeenCalledWith('draft')
})
it('弹出菜单可展开子菜单，执行子项后关闭', () => {
  const action = vi.fn()
  render(
    <Menu label="菜单" onAction={action}>
      <SubMenu label="更多" items={items} />
    </Menu>
  )
  press('菜单')
  layoutPopover()
  press('更多')
  press('第二项')
  expect(action).toHaveBeenCalledWith('b')
  expect(button('菜单').props.accessibilityState.expanded).toBe(false)
})
it('单选更新触发器并关闭，多选保持展开并通知新值', () => {
  const change = vi.fn()
  render(<Select label="选择" options={options} onValueChange={change} />)
  press('选择')
  layoutPopover()
  press('第一项')
  expect(change).toHaveBeenCalledWith('a')
  expect(button('选择 · 第一项').props.accessibilityState.expanded).toBe(false)
  act(() =>
    root.update(
      <Select
        key="multiple"
        label="选择"
        multiple
        options={options}
        defaultOpen
        defaultValue={['a']}
        onValueChange={change}
      />
    )
  )
  layoutPopover()
  press('第二项')
  expect(change).toHaveBeenLastCalledWith(['a', 'b'])
  expect(button('第二项').props.accessibilityState.checked).toBe(true)
})
it('系统返回和下滑手柄都能请求关闭面板', () => {
  const close = vi.fn()
  render(<Dialog open title="保存" onOpenChange={close} />)
  act(() => root.root.findByProps({ animationType: 'fade' }).props.onRequestClose())
  act(() => root.update(<BottomSheet open title="可用操作" onOpenChange={close} />))
  const handle = root.root.find(node => typeof node.props.onResponderRelease === 'function')
  act(() => {
    handle.props.onResponderGrant({ nativeEvent: { pageY: 120 } })
    handle.props.onResponderRelease({ nativeEvent: { pageY: 190 } })
  })
  expect(close.mock.calls).toEqual([[false], [false]])
})
it('列表项可区分只读、可点击与禁用状态', () => {
  const action = vi.fn()
  render(<ListGroup items={items} />)
  expect(root.root.findAll(node => typeof node.props.onPress === 'function')).toHaveLength(0)
  act(() => root.update(<ListGroup items={[items[0], { ...items[1], disabled: true }]} onAction={action} />))
  press('第一项')
  expect(action).toHaveBeenCalledWith('a')
  expect(button('第二项').props.disabled).toBe(true)
})
it('相同通知在父级重新渲染后继续原来的计时，0 保持打开', () => {
  vi.useFakeTimers()
  const change = vi.fn()
  render(<Toast open title="已保存" duration={3000} onOpenChange={change} />)
  act(() => vi.advanceTimersByTime(2000))
  act(() => root.update(<Toast open title="已保存" duration={3000} onOpenChange={open => change(open)} />))
  act(() => vi.advanceTimersByTime(1000))
  expect(change.mock.calls).toEqual([[false]])
  act(() => root.update(<Toast open title="已保存" duration={0} onOpenChange={change} />))
  act(() => vi.advanceTimersByTime(10000))
  expect(change).toHaveBeenCalledTimes(1)
  press('关闭通知')
  expect(change).toHaveBeenCalledTimes(2)
})

it('通知跨过内容容器定位到安全边距，可与模态内的就地通知并存', () => {
  const close = vi.fn()
  const screen = (open: boolean) => (
    <NativeThemeProvider theme={defaultTheme} toastInsets={{ top: 30 }}>
      <Toast title="浮动通知" open={open} duration={0} onOpenChange={close} />
      <Dialog open title="详情" onOpenChange={() => {}}>
        <Toast title="模态通知" open duration={0} onOpenChange={close} />
      </Dialog>
    </NativeThemeProvider>
  )
  render(screen(true))
  const stack = () => root.root.findAll(n => n.props.pointerEvents === 'box-none' && Array.isArray(n.props.style))
  expect(stack()).toHaveLength(1)
  expect(stack()[0].props.style[1].top).toBe(42)
  expect(stack()[0].findAll(n => n.children.includes('浮动通知'))).toHaveLength(1)
  expect(root.root.findByProps({ animationType: 'fade' }).findAll(n => n.children.includes('模态通知'))).toHaveLength(1)
  act(() => root.update(screen(false)))
  expect(stack()).toHaveLength(0)
})

it('通知关闭期间禁止点击，重新打开时不会被旧退出回调卸载', () => {
  let complete: ((result: { finished: boolean }) => void) | undefined
  const stop = vi.fn()
  vi.spyOn(Animated, 'timing').mockImplementation(() => ({
    start(done) {
      complete = done
    },
    stop,
    reset() {}
  }))
  const change = vi.fn()
  const screen = (open: boolean) => <Toast open={open} title="更新完成" duration={0} onOpenChange={change} />
  render(screen(true))
  act(() => root.update(screen(false)))
  expect(root.root.findByProps({ accessibilityElementsHidden: true }).props.pointerEvents).toBe('none')
  const firstExit = complete
  act(() => root.update(screen(true)))
  expect(stop).toHaveBeenCalled()
  act(() => firstExit?.({ finished: true }))
  expect(button('关闭通知')).toBeDefined()
  act(() => root.update(screen(false)))
  expect(root.root.findAll(n => n.children.includes('更新完成'))).toHaveLength(1)
  act(() => complete?.({ finished: true }))
  expect(root.toJSON()).toBeNull()
  expect(change).not.toHaveBeenCalled()
})
