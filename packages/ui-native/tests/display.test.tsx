import { act, create, type ReactTestRenderer } from 'react-test-renderer'
import { useState, type ReactElement } from 'react'
import { afterEach, expect, it, vi } from 'vitest'
import { Image, StyleSheet, Pressable, ScrollView, Text, View } from 'react-native'
import { GlassView } from '../src/components/glass-view/GlassView.tsx'
import { CloseButton } from '../src/components/close-button/CloseButton.tsx'
import { LinkButton } from '../src/components/link-button/LinkButton.tsx'
import { Button } from '../src/components/button/Button.tsx'
import { Avatar } from '../src/components/avatar/Avatar.tsx'
import { Skeleton } from '../src/components/skeleton/Skeleton.tsx'
import { SkeletonGroup } from '../src/components/skeleton-group/SkeletonGroup.tsx'
import { ScrollShadow } from '../src/components/scroll-shadow/ScrollShadow.tsx'
vi.mock('react-native', async () => ({
  ...(await import('./motion-mock.ts')).motionMock,
  View: 'View',
  Text: 'Text',
  Image: 'Image',
  ScrollView: 'ScrollView',
  ActivityIndicator: 'ActivityIndicator',
  Pressable: 'Pressable',
  StyleSheet: {
    create: (styles: unknown) => styles,
    flatten: (styles: unknown) =>
      Array.isArray(styles) ? Object.assign({}, ...styles.flat(Infinity).filter(Boolean)) : styles,
    absoluteFill: {},
    absoluteFillObject: {}
  },
  Platform: { OS: 'ios' },
  I18nManager: { isRTL: false }
}))
Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
let tree: ReactTestRenderer
function render(element: ReactElement) {
  act(() => {
    tree = create(element)
  })
}
afterEach(() => {
  act(() => tree?.unmount())
})
it('加载中的按钮禁止触按并报告忙碌状态', () => {
  render(<Button isLoading>保存</Button>)
  const target = tree.root.findByType(Pressable)
  expect(target.props.disabled).toBe(true)
  expect(target.props.accessibilityState).toMatchObject({ busy: true, disabled: true })
  act(() => tree.update(<Button>保存</Button>))
  expect(target.props.disabled).toBe(false)
})
it('多个文本片段共用原生标签，图标与文字可并排放置', () => {
  render(<Button>排序 · {'最近更新'}</Button>)
  expect(tree.root.findByType(Text).children).toEqual(['排序 · 最近更新'])
  act(() =>
    tree.update(
      <Button>
        <View testID="icon" />
        继续
      </Button>
    )
  )
  expect(tree.root.findByType(Text).children).toEqual(['继续'])
  expect(tree.root.findByProps({ testID: 'icon' })).toBeDefined()
})
it('头像错误显示姓名缩写，更换图片后可重新加载', () => {
  const error = vi.fn()
  render(<Avatar source={{ uri: 'a' }} name="Alex Lee" onError={error} />)
  act(() => tree.root.findByType(Image).props.onError({ nativeEvent: { error: 'unavailable' } }))
  expect(error).toHaveBeenCalledOnce()
  expect(tree.root.findAllByType(Image)).toHaveLength(0)
  expect(tree.root.findByType(Text).children).toEqual(['AL'])
  act(() => tree.update(<Avatar source={{ uri: 'b' }} name="Alex Lee" />))
  expect(tree.root.findByType(Image).props.source).toEqual({ uri: 'b' })
  act(() => tree.root.findByType(Image).props.onLoad())
  expect(tree.root.findAllByType(Text)).toHaveLength(0)
})
it('骨架屏分组传递加载状态，并保留内容组件状态', () => {
  let instances = 0
  function Counter() {
    useState(() => ++instances)
    return null
  }
  function sample(loading: boolean) {
    return (
      <SkeletonGroup isLoading={loading} variant="none">
        <Skeleton testID="item">
          <Counter />
        </Skeleton>
      </SkeletonGroup>
    )
  }
  render(sample(true))
  expect(tree.root.findByType(Skeleton).findByType(View).props.accessibilityState.busy).toBe(true)
  act(() => tree.update(sample(false)))
  expect(tree.root.findByType(Skeleton).findByType(View).props.accessibilityState.busy).toBe(false)
  expect(instances).toBe(1)
})
it('视口大小、内容长度和滚动位置共同决定边缘阴影，并保留滚动回调', () => {
  const onScroll = vi.fn()
  render(<ScrollShadow onScroll={onScroll} />)
  const scroll = tree.root.findByType(ScrollView)
  const edges = () => tree.root.findAllByType(View).filter(view => view.props.pointerEvents === 'none')
  act(() => {
    scroll.props.onLayout({ nativeEvent: { layout: { height: 100, width: 40 } } })
    scroll.props.onContentSizeChange(40, 250)
  })
  expect(edges()).toHaveLength(1)
  act(() => scroll.props.onScroll({ nativeEvent: { contentOffset: { x: 0, y: 40 } } }))
  expect(edges()).toHaveLength(2)
  expect(onScroll).toHaveBeenCalledOnce()
  act(() => scroll.props.onScroll({ nativeEvent: { contentOffset: { x: 0, y: 150 } } }))
  expect(edges()).toHaveLength(1)
  act(() => scroll.props.onContentSizeChange(40, 80))
  act(() => scroll.props.onScroll({ nativeEvent: { contentOffset: { x: 0, y: 0 } } }))
  expect(edges()).toHaveLength(0)
})

it('关闭按钮提供默认名称，链接按钮保留链接角色和事件', () => {
  render(<CloseButton />)
  expect(tree.root.findByType(Pressable).props.accessibilityLabel).toBe('关闭')
  const onPress = vi.fn()
  act(() => tree.update(<LinkButton onPress={onPress}>详情</LinkButton>))
  const target = tree.root.findByType(Pressable)
  expect(target.props.accessibilityRole).toBe('link')
  act(() => target.props.onPress({}))
  expect(onPress).toHaveBeenCalledOnce()
})
it('iOS 可提供模糊层，强制回退时恢复主题背景', () => {
  const layer = <View testID="blur-layer" />
  render(<GlassView blurLayer={layer} />)
  expect(tree.root.findByProps({ testID: 'blur-layer' })).toBeDefined()
  act(() => tree.update(<GlassView forceFallbackColor blurLayer={layer} />))
  expect(tree.root.findAllByProps({ testID: 'blur-layer' })).toHaveLength(0)
})

it('按压动画保留宿主变换、状态样式及原始事件', () => {
  const onPressIn = vi.fn(),
    onPressOut = vi.fn(),
    onLayout = vi.fn()
  render(
    <Button
      onLayout={onLayout}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      style={({ pressed }) => ({ paddingLeft: pressed ? 8 : 12, transform: [{ translateX: 4 }] })}
    >
      保存
    </Button>
  )
  const target = tree.root.findByType(Pressable)
  const layout = { nativeEvent: { layout: { width: 300, height: 48 } } }
  const event = { nativeEvent: { locationX: 12, locationY: 18 } }
  act(() => target.props.onLayout(layout))
  act(() => target.props.onPressIn(event))
  const pressed = StyleSheet.flatten(target.props.style)
  expect(pressed.paddingLeft).toBe(8)
  expect(pressed.transform[0]).toEqual({ translateX: 4 })
  expect(pressed.transform[1]).toHaveProperty('scale')
  act(() => target.props.onPressOut(event))
  expect(StyleSheet.flatten(target.props.style).paddingLeft).toBe(12)
  expect(onPressIn).toHaveBeenCalledWith(event)
  expect(onPressOut).toHaveBeenCalledWith(event)
  expect(onLayout).toHaveBeenCalledWith(layout)
})
