import { createElement, type ReactElement, type ReactNode } from 'react'
import { act, create, type ReactTestRenderer } from 'react-test-renderer'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { Accordion } from '../src/components/accordion/Accordion.tsx'
import { BottomSheet } from '../src/components/bottom-sheet/BottomSheet.tsx'
import { Dialog } from '../src/components/dialog/Dialog.tsx'
import { ListGroup } from '../src/components/list-group/ListGroup.tsx'
import { Menu } from '../src/components/menu/Menu.tsx'
import { Popover } from '../src/components/popover/Popover.tsx'
import { Select } from '../src/components/select/Select.tsx'
import { SubMenu } from '../src/components/sub-menu/SubMenu.tsx'
import { Tabs } from '../src/components/tabs/Tabs.tsx'
import { TagGroup } from '../src/components/tag-group/TagGroup.tsx'
import { Toast } from '../src/components/toast/Toast.tsx'
import { ToastHost } from '../src/components/toast/ToastHost.ts'

function upstream(name: string, parts: string[] = []) {
  const Root = (props: { children?: ReactNode }) => createElement(name, props)
  return Object.assign(Root, Object.fromEntries(parts.map(part => [part, name + '.' + part])))
}

vi.mock('heroui-native/text', () => ({ Typography: 'Typography' }))
vi.mock('heroui-native/button', () => ({ Button: 'Button' }))
vi.mock('heroui-native/separator', () => ({ Separator: 'Separator' }))
vi.mock('heroui-native/accordion', () => ({
  Accordion: upstream('Accordion', ['Item', 'Trigger', 'Indicator', 'Content'])
}))
vi.mock('heroui-native/tabs', () => ({
  Tabs: upstream('Tabs', ['List', 'ScrollView', 'Indicator', 'Trigger', 'Label', 'Content'])
}))
vi.mock('heroui-native/tag-group', () => ({
  TagGroup: upstream('TagGroup', ['List', 'Item', 'ItemLabel', 'ItemRemoveButton'])
}))
vi.mock('heroui-native/dialog', () => ({
  Dialog: upstream('Dialog', ['Portal', 'Overlay', 'Content', 'Title', 'Description', 'Close'])
}))
vi.mock('heroui-native/bottom-sheet', () => ({
  BottomSheet: upstream('BottomSheet', ['Portal', 'Overlay', 'Content', 'Title', 'Description', 'Close'])
}))
vi.mock('heroui-native/popover', () => ({
  usePopover: () => ({}),
  Popover: upstream('Popover', ['Trigger', 'Portal', 'Overlay', 'Content'])
}))
vi.mock('heroui-native/list-group', () => ({
  ListGroup: upstream('ListGroup', ['Item', 'ItemPrefix', 'ItemContent', 'ItemTitle', 'ItemDescription', 'ItemSuffix'])
}))
vi.mock('heroui-native/menu', () => ({
  useMenu: () => ({}),
  Menu: upstream('Menu', ['Trigger', 'Portal', 'Overlay', 'Content', 'Label', 'Item', 'ItemDescription', 'ItemTitle'])
}))
vi.mock('heroui-native/sub-menu', () => ({ SubMenu: upstream('SubMenu', ['Trigger', 'TriggerIndicator', 'Content']) }))
vi.mock('heroui-native/select', () => ({
  useSelect: () => ({}),
  Select: upstream('Select', [
    'Trigger',
    'TriggerIndicator',
    'Value',
    'Portal',
    'Overlay',
    'Content',
    'Item',
    'ItemDescription',
    'ItemLabel',
    'ItemIndicator'
  ])
}))
const manager = vi.hoisted(() => ({ show: vi.fn(() => 'toast-1'), hide: vi.fn() }))
vi.mock('heroui-native/toast', () => ({
  Toast: upstream('Toast', ['Title', 'Description', 'Action', 'Close']),
  useToast: () => ({ toast: manager })
}))
vi.mock('react-native', () => ({
  Platform: { OS: 'ios' },
  View: 'View',
  ScrollView: 'ScrollView',
  useWindowDimensions: () => ({ height: 800, width: 390 })
}))
vi.mock('react-native-reanimated', () => ({
  default: { View: 'AnimatedView' },
  useSharedValue: (value: unknown) => ({ value }),
  useAnimatedStyle: (f: () => unknown) => f()
}))

let root: ReactTestRenderer
beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.clearAllMocks()
})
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
const nodes = (name: string) => root.root.findAll(n => String(n.type) === name)
const props = (name: string, index = 0) => nodes(name)[index].props
const items = [
  { key: 'a', label: '甲', children: '第一项' },
  { key: 'b', label: '乙', children: '第二项', disabled: true }
]

it('Accordion 向官方组件映射单项、多项和受控空数组', () => {
  const change = vi.fn()
  render(<Accordion items={items} expandedKeys={[]} onExpandedChange={change} />)
  expect(props('Accordion')).toMatchObject({ selectionMode: 'single', value: [] })
  expect(props('Accordion.Item', 1)).toMatchObject({ value: 'b', isDisabled: true })
  act(() => props('Accordion').onValueChange('a'))
  act(() => props('Accordion').onValueChange(undefined))
  expect(change.mock.calls).toEqual([[['a']], [[]]])
  act(() => root.update(<Accordion items={items} multiple expandedKeys={['a']} onExpandedChange={change} />))
  act(() => props('Accordion').onValueChange(['b']))
  expect(props('Accordion').value).toEqual(['a'])
  expect(change).toHaveBeenLastCalledWith(['b'])
})
it('Tabs 保留受控选择，TagGroup 将官方的集合事件转换为 Lego 标识', () => {
  const change = vi.fn(),
    remove = vi.fn()
  render(
    <>
      <Tabs items={items} selectedKey="a" onSelectionChange={change} />
      <TagGroup items={items} selectionMode="multiple" onSelectionChange={change} onRemove={remove} />
    </>
  )
  act(() => props('Tabs').onValueChange('b'))
  expect(props('Tabs').value).toBe('a')
  expect(change).toHaveBeenCalledWith('b')
  expect(nodes('Tabs.Indicator')).toHaveLength(1)
  act(() => props('TagGroup').onSelectionChange(new Set(['a'])))
  act(() => props('TagGroup').onRemove(new Set(['b'])))
  expect(change).toHaveBeenCalledWith(['a'])
  expect(remove).toHaveBeenCalledWith('b')
})
it('菜单使用官方 Portal 和关闭策略，根菜单收到子菜单项事件', () => {
  const action = vi.fn(),
    nested = vi.fn()
  render(
    <Menu label="操作" width={250} onAction={action}>
      <SubMenu label="更多" items={items} onAction={nested} />
    </Menu>
  )
  expect(props('Menu.Content')).toMatchObject({ width: 250, presentation: 'popover', align: 'center' })
  expect(props('SubMenu.Trigger').textValue).toBe('更多')
  expect(props('Menu.Item')).toMatchObject({ id: 'a', shouldCloseOnSelect: true })
  act(() => props('Menu.Item').onPress())
  expect(action).toHaveBeenCalledWith('a')
  expect(nested).toHaveBeenCalledWith('a')
})
it('Select 映射受控标识与官方选项记录，保留多选顺序', () => {
  const options = items.map(i => ({ value: i.key, label: i.label, disabled: i.disabled })),
    change = vi.fn()
  render(<Select label="选择" value="a" options={options} onValueChange={change} />)
  expect(props('Select').value).toMatchObject({ label: '甲', value: 'a' })
  expect(props('Select.Item', 1)).toMatchObject({ disabled: true, closeOnPress: true })
  act(() => props('Select').onValueChange(options[1]))
  expect(change).toHaveBeenCalledWith('b')
  expect(props('Select').value.value).toBe('a')
  act(() => root.update(<Select multiple options={options} label="多选" defaultValue={['a']} onValueChange={change} />))
  act(() => props('Select').onValueChange([options[1], options[0]]))
  expect(props('Select').value.map((i: { value: string }) => i.value)).toEqual(['b', 'a'])
  expect(change).toHaveBeenCalledWith(['b', 'a'])
  expect(props('Select.Item').closeOnPress).toBe(false)
})
it('Dialog 和 BottomSheet 的关闭事件由官方根组件转发，显式隐藏关闭按钮', () => {
  const close = vi.fn()
  render(
    <>
      <Dialog open title="详情" onOpenChange={close} />
      <BottomSheet open title="操作" hideCloseButton onOpenChange={close} />
    </>
  )
  expect(nodes('Dialog.Portal')).toHaveLength(1)
  expect(nodes('Dialog.Close')).toHaveLength(1)
  expect(nodes('BottomSheet.Close')).toHaveLength(0)
  act(() => props('Dialog').onOpenChange(false))
  act(() => props('BottomSheet').onOpenChange(false))
  expect(close.mock.calls).toEqual([[false], [false]])
})
it('Popover 把展示位置交给官方内容组件，ListGroup 保留可操作项与禁用项', () => {
  const action = vi.fn()
  render(
    <>
      <Popover label="说明" placement="top" width={220}>
        内容
      </Popover>
      <ListGroup items={items} onAction={action} />
    </>
  )
  expect(props('Popover.Content')).toMatchObject({ placement: 'top', width: 220 })
  act(() => props('ListGroup.Item').onPress())
  expect(props('ListGroup.Item', 1)).toMatchObject({ disabled: true, onPress: undefined })
  expect(action).toHaveBeenCalledWith('a')
})
it('Toast 在官方管理器中显示并清理，受控回显不重置计时', async () => {
  vi.useFakeTimers()
  const change = vi.fn(),
    action = vi.fn()
  const screen = (open: boolean) => (
    <ToastHost.Provider value={true}>
      <Toast
        open={open}
        title="已保存"
        onOpenChange={value => change(value)}
        action={{ label: '撤销', onPress: action }}
      />
    </ToastHost.Provider>
  )
  render(screen(true))
  await act(async () => {
    await Promise.resolve()
  })
  const options = vi.mocked(manager.show).mock.calls[0] as unknown as [
    { onActionPress: () => void; onHide: () => void }
  ]
  expect(options[0]).toMatchObject({ label: '已保存', actionLabel: '撤销', duration: 'persistent' })
  act(() => vi.advanceTimersByTime(2000))
  act(() => root.update(screen(true)))
  act(() => vi.advanceTimersByTime(2000))
  expect(change.mock.calls).toEqual([[false]])
  act(() => options[0].onActionPress())
  expect(action).toHaveBeenCalledOnce()
  expect(manager.show).toHaveBeenCalledOnce()
  act(() => root.update(screen(false)))
  expect(manager.hide).toHaveBeenCalledWith('toast-1')
  const count = change.mock.calls.length
  act(() => options[0].onHide())
  expect(change).toHaveBeenCalledTimes(count)
})
it('模态内部和 inline 使用官方 Toast 组合就地展示，duration 为零保持可见', () => {
  vi.useFakeTimers()
  const close = vi.fn()
  render(
    <ToastHost.Provider value={true}>
      <Dialog open title="详情" onOpenChange={() => {}}>
        <Toast open title="已保存" onOpenChange={close} duration={0} />
      </Dialog>
      <Toast open placement="inline" title="行内通知" onOpenChange={close} duration={0} />
    </ToastHost.Provider>
  )
  expect(nodes('Toast')).toHaveLength(2)
  expect(manager.show).not.toHaveBeenCalled()
  act(() => vi.advanceTimersByTime(10000))
  expect(close).not.toHaveBeenCalled()
  act(() => props('Toast').hide())
  expect(close).toHaveBeenCalledWith(false)
})
