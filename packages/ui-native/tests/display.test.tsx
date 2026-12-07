import { act, create, type ReactTestInstance, type ReactTestRenderer } from 'react-test-renderer'
import { createElement, useState, type ReactElement, type ReactNode } from 'react'
import { afterEach, expect, it, vi } from 'vitest'
import { Alert } from '../src/components/alert/Alert.tsx'
import { Avatar } from '../src/components/avatar/Avatar.tsx'
import { Button } from '../src/components/button/Button.tsx'
import { Card } from '../src/components/card/Card.tsx'
import { Chip } from '../src/components/chip/Chip.tsx'
import { CloseButton } from '../src/components/close-button/CloseButton.tsx'
import { GlassView } from '../src/components/glass-view/GlassView.tsx'
import { LinkButton } from '../src/components/link-button/LinkButton.tsx'
import { PressableFeedback } from '../src/components/pressable-feedback/PressableFeedback.tsx'
import { ScrollShadow } from '../src/components/scroll-shadow/ScrollShadow.tsx'
import { Separator } from '../src/components/separator/Separator.tsx'
import { Skeleton } from '../src/components/skeleton/Skeleton.tsx'
import { SkeletonGroup } from '../src/components/skeleton-group/SkeletonGroup.tsx'
import { Spinner } from '../src/components/spinner/Spinner.tsx'
import { Surface } from '../src/components/surface/Surface.tsx'
import { Text } from '../src/components/text/Text.tsx'
import { ThemeBackground } from '../src/components/theme-background/ThemeBackground.tsx'

function boundary(name: string, ...parts: string[]) {
  const component = (props: { children?: ReactNode }) => createElement(name, props, props.children)
  return Object.assign(component, Object.fromEntries(parts.map(part => [part, boundary(name + '.' + part)])))
}
vi.mock('react-native', () => ({
  View: 'View',
  ScrollView: 'ScrollView',
  StyleSheet: {
    absoluteFill: { position: 'absolute' },
    create: (styles: unknown) => styles,
    flatten: (style: unknown) => style
  },
  Platform: { OS: 'ios' }
}))
vi.mock('expo-linear-gradient', () => ({ LinearGradient: boundary('Gradient') }))
vi.mock('heroui-native/alert', () => ({ Alert: boundary('Alert', 'Title', 'Indicator', 'Content', 'Description') }))
vi.mock('heroui-native/avatar', () => ({
  Avatar: boundary('Avatar', 'Image', 'Fallback'),
  useAvatar: () => ({ status: 'error' })
}))
vi.mock('heroui-native/button', () => ({ Button: boundary('Button', 'Label') }))
vi.mock('heroui-native/card', () => ({ Card: boundary('Card', 'Header', 'Title', 'Body', 'Description', 'Footer') }))
vi.mock('heroui-native/chip', () => ({ Chip: boundary('Chip', 'Label') }))
vi.mock('heroui-native/close-button', () => ({ CloseButton: boundary('CloseButton') }))
vi.mock('heroui-native/link-button', () => ({ LinkButton: boundary('LinkButton') }))
vi.mock('heroui-native/pressable-feedback', () => ({
  PressableFeedback: boundary('PressableFeedback', 'Highlight', 'Ripple')
}))
vi.mock('heroui-native/scroll-shadow', () => ({ ScrollShadow: boundary('ScrollShadow') }))
vi.mock('heroui-native/separator', () => ({ Separator: boundary('Separator') }))
vi.mock('heroui-native/skeleton', () => ({ Skeleton: boundary('Skeleton') }))
vi.mock('heroui-native/skeleton-group', () => ({ SkeletonGroup: boundary('SkeletonGroup', 'Item') }))
vi.mock('heroui-native/spinner', () => ({ Spinner: boundary('Spinner') }))
vi.mock('heroui-native/surface', () => ({ Surface: boundary('Surface') }))
vi.mock('heroui-native/text', () => ({ Typography: boundary('Typography') }))
vi.mock('heroui-native/glass-view', () => ({ GlassView: boundary('GlassView') }))
vi.mock('heroui-native/theme-background', () => ({ ThemeBackground: boundary('ThemeBackground') }))
vi.mock('heroui-native/hooks', () => ({ useThemeColor: (token: string) => 'theme:' + token }))
Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
let tree: ReactTestRenderer
function render(element: ReactElement) {
  act(() => {
    tree = create(element)
  })
}
function nodes(name: string) {
  return tree.root.findAll((node: ReactTestInstance) => String(node.type) === name)
}
function node(name: string) {
  const result = nodes(name)
  expect(result).toHaveLength(1)
  return result[0]
}
afterEach(() => {
  act(() => tree?.unmount())
})

it('提示与卡片按顺序组装官方子组件，容许隐藏状态图标', () => {
  render(
    <Card header={<Chip>笔记</Chip>} title="标题" description="摘要" footer={<CloseButton />}>
      <Alert indicator={null} title="已保存" description="刚刚同步" />
    </Card>
  )
  expect(node('Card.Title').children).toEqual(['标题'])
  expect(node('Card.Description').children).toEqual(['摘要'])
  expect(node('Card.Header').findByType(Chip).props.children).toBe('笔记')
  expect(node('Card.Footer').findByType(CloseButton)).toBeDefined()
  expect(node('Alert.Title').children).toEqual(['已保存'])
  expect(node('Alert.Description').children).toEqual(['刚刚同步'])
  expect(nodes('Alert.Indicator')).toHaveLength(0)
})
it('头像将图片源与错误回调交给官方图片并生成备用缩写', () => {
  const onError = vi.fn()
  render(<Avatar name="Alex Lee" source={{ uri: 'picture' }} onError={onError} />)
  expect(node('Avatar').props.alt).toBe('Alex Lee')
  expect(node('Avatar.Image').props).toMatchObject({ source: { uri: 'picture' }, onError })
  expect(node('Avatar.Fallback').children).toEqual(['AL'])
})
it('按钮加载期间保留多段标签、禁用重复操作，并转发触按', () => {
  const onPress = vi.fn()
  render(
    <Button isLoading onPress={onPress}>
      第 {2} 项
    </Button>
  )
  expect(node('Button').props).toMatchObject({
    isDisabled: true,
    accessibilityState: { busy: true, disabled: true },
    onPress
  })
  expect(node('Button.Label').children).toEqual(['第 2 项'])
  expect(node('Spinner').props.accessibilityRole).toBe('progressbar')
  act(() => tree.update(<Button onPress={onPress}>完成</Button>))
  expect(node('Button').props.isDisabled).toBe(false)
  expect(nodes('Spinner')).toHaveLength(0)
})
it('按压缩放与涟漪由官方实现，状态渲染函数和原始事件仍生效', () => {
  const onPressIn = vi.fn()
  render(
    <PressableFeedback
      feedbackVariant="scale-ripple"
      pressedScale={0.9}
      onPressIn={onPressIn}
      style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
    >
      {({ pressed }) => <Text>{pressed ? '松开' : '按住'}</Text>}
    </PressableFeedback>
  )
  expect(node('PressableFeedback').props.animation).toMatchObject({
    scale: { value: 0.9, ignoreScaleCoefficient: true }
  })
  expect(node('PressableFeedback.Ripple')).toBeDefined()
  const e = { nativeEvent: { locationX: 3, locationY: 7 } }
  act(() => node('PressableFeedback').props.onPressIn(e))
  expect(onPressIn).toHaveBeenCalledWith(e)
  expect(node('PressableFeedback').props.style.opacity).toBe(0.8)
  expect(node('Typography').children).toEqual(['松开'])
})
it('滚动阴影向官方根传递方向和渐变组件，回调接收原始滚动事件', () => {
  const onScroll = vi.fn(),
    onLayout = vi.fn()
  render(
    <ScrollShadow
      orientation="horizontal"
      size={28}
      onScroll={onScroll}
      onLayout={onLayout}
      containerStyle={{ width: 100 }}
    />
  )
  expect(node('ScrollShadow').props).toMatchObject({ orientation: 'horizontal', size: 28, style: { width: 100 } })
  expect(node('ScrollShadow').props.LinearGradientComponent).toBeTypeOf('function')
  const e = { nativeEvent: { contentOffset: { x: 16, y: 0 } } }
  node('ScrollView').props.onScroll(e)
  expect(onScroll).toHaveBeenCalledWith(e)
  expect(node('ScrollView').props.onLayout).toBe(onLayout)
})
it('分组骨架向官方 Item 传递加载状态，切换时保留真实内容', () => {
  let mounts = 0
  function Counter() {
    useState(() => ++mounts)
    return null
  }
  const group = (loading: boolean) => (
    <SkeletonGroup isLoading={loading} variant="pulse">
      <Skeleton>
        <Counter />
      </Skeleton>
    </SkeletonGroup>
  )
  render(group(true))
  expect(node('SkeletonGroup').props.isLoading).toBe(true)
  expect(node('SkeletonGroup.Item').props.variant).toBe('pulse')
  act(() => tree.update(group(false)))
  expect(nodes('SkeletonGroup.Item')).toHaveLength(0)
  expect(mounts).toBe(1)
})
it('主题色映射、玻璃层回退及标题语义沿用 Lego 契约', () => {
  render(
    <Surface variant="secondary">
      <ThemeBackground fallbackColor="accentInk" />
      <GlassView fallbackColor="surfaceSecondary" forceFallbackColor />
      <Text type="h3">章节</Text>
      <Separator thickness={-1} />
      <LinkButton>详情</LinkButton>
    </Surface>
  )
  expect(node('Surface').props.variant).toBe('secondary')
  expect(node('ThemeBackground').props.fallbackColor).toBe('accent-soft-foreground')
  expect(node('GlassView').props).toMatchObject({ forceFallbackColor: true, fallbackColor: 'surface-secondary' })
  expect(node('Typography').props.accessibilityRole).toBe('header')
  expect(node('Separator').props.thickness).toBe(0)
  expect(node('LinkButton').props.accessibilityRole).toBe('link')
})
